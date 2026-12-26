/**
 * The tools the agent has.
 *
 * Reading, writing, editing and running commands come from the agent harness,
 * which models know well. Each is wrapped here, so that every path stays in
 * the chosen folder, every change is shown and can be undone, and the user is
 * asked first where the chat's mode says so. The rest are tools of the app's
 * own, for work that has no need of a command: finding, moving, adding up.
 */

import { isUtf8 } from 'node:buffer'
import { constants, lstatSync } from 'node:fs'
import { access, lstat, readdir } from 'node:fs/promises'
import { basename, dirname, extname, join, resolve } from 'node:path'
import { createContext, Script } from 'node:vm'
import type * as Harness from '@earendil-works/pi-coding-agent'
import type { CommandAccess, DocumentRead, FileChange } from '@shared/types'
import type { Kept, ReplyChanges } from './changes'
import { commandRunner, sandboxed, unsandboxed } from './command'
import { isHook } from './git'
import { type FolderGuard, isWithin, PathError } from './guard'
import {
  deleteInside,
  infoOf,
  makeFolderInside,
  moveInside,
  readInside,
  streamInside,
  writeInside,
} from './inside'
import { contentOf, isSkipped, type Version, versionOf } from './look'
import type { Action } from './permissions'
import { SANDBOX_EXEC, type SandboxOptions, sandboxProfile } from './sandbox'
import { addUp, calculate } from './sums'

export type ToolDefinition = Harness.ToolDefinition

export interface ToolHost {
  guard: FolderGuard
  /** The record of the reply being written. */
  changes: () => ReplyChanges
  /**
   * Resolves when the step being run may do this, with whether the user was
   * asked, and rejects with a reason for the model when it may not.
   */
  allow: (action: Action, changes?: FileChange[]) => Promise<boolean>
  /** Shows what the step being run changed. */
  changed: (changes: FileChange[]) => void
  /** Takes the text out of a PDF or Office file. */
  readDocument: (name: string, data: Uint8Array) => Promise<DocumentRead>
  /** For commands: in the sandbox, and with everything the user has. */
  environment: { inside: Record<string, string>; full: Record<string, string> }
  /** Null where the system has no sandbox for commands. */
  sandbox: SandboxOptions | null
}

/** Documents the app takes the text out of; everything else is read as it is. */
const DOCUMENTS = new Set(['.pdf', '.docx', '.pptx', '.xlsx', '.odt', '.odp', '.ods'])
const OLDER_DOCUMENTS = new Set(['.doc', '.ppt', '.xls', '.pages', '.numbers', '.key'])
const MAX_DOCUMENT_BYTES = 64 * 1024 * 1024
/** Why a document has no text to give, in words for the model. */
const DOCUMENT_PROBLEMS: Record<string, string> = {
  noText: 'There is no text in this document. It may be a scan, or hold only pictures.',
  locked: 'This document is protected with a password.',
  tooLong: 'This document is too long to read.',
  closed: 'Documents can be read only while the app’s window is open.',
  timeout: 'Reading this document took too long.',
}

/** Files larger than this are not searched. */
const MAX_SEARCH_BYTES = 2 * 1024 * 1024
const MAX_MATCHES = 200
const MAX_LISTED = 1000
const MAX_LINE = 300
/** How long a search may take over one file. An ordinary one takes a few milliseconds. */
const MAX_MATCH_MS = 1000
const DEFAULT_TIMEOUT_S = 600

type Input = Record<string, unknown>

const text = (content: string) => ({
  content: [{ type: 'text' as const, text: content }],
  details: {},
})
const string = (description: string) => ({ type: 'string', description })
const strings = (description: string) => ({ type: 'array', items: { type: 'string' }, description })

function schema(
  properties: Record<string, unknown>,
  required: string[],
): ToolDefinition['parameters'] {
  return { type: 'object', properties, required } as unknown as ToolDefinition['parameters']
}

/** One of the harness's tools, with this app's rules around it. */
function wrap<Execute>(definition: { execute: Execute }, execute: Execute): ToolDefinition {
  return { ...definition, execute } as unknown as ToolDefinition
}

const READS_DOCUMENTS =
  'Also gives the text of PDF, Word (.docx), Excel (.xlsx), PowerPoint (.pptx) and OpenDocument files.'
/** The chat template of gpt-oss shows a list of objects as `any[]`, without what is in them. */
const EDITS_LOOK_SO = 'Each edit is an object: {"oldText": "…", "newText": "…"}.'

/** The harness's own words for its tool, with what this app adds to them. */
function described<Tool extends { description: string }>(definition: Tool, more: string): Tool {
  return { ...definition, description: `${definition.description} ${more}` }
}

export function createTools(harness: typeof Harness, host: ToolHost): ToolDefinition[] {
  const { guard } = host
  const cwd = guard.root

  /** A tool of the app's own, whose input has been checked against its schema already. */
  const tool = (
    name: string,
    description: string,
    parameters: ToolDefinition['parameters'],
    run: (input: Input, signal?: AbortSignal) => Promise<string>,
  ): ToolDefinition => ({
    name,
    label: name,
    description,
    parameters,
    execute: async (_callId, input, signal) => text(await run(input as Input, signal)),
  })

  /** Asks when needed, then makes a change to one file and describes it. */
  const change = async <T>(kept: Kept, later: Version, make: () => T | Promise<T>): Promise<T> => {
    const { full } = kept
    const changes = host.changes()
    const earlier = await versionOf(full)
    const warning = later !== null && isHook(full) ? 'hook' : kept.covered ? null : 'noUndo'
    await host.allow({ type: 'files', ...(warning ? { warning } : {}) }, [
      changes.preview(full, earlier, later),
    ])
    await stillSame([kept])
    await changes.begin([kept])
    let result: T
    try {
      result = await make()
    } catch (error) {
      await changes.failed()
      throw error
    }
    host.changed([await changes.after(full, earlier)])
    return result
  }

  /** The path of a file to write or edit, which may not be there yet. */
  const fileToChange = (path: string): string => {
    const full = guard.toChange(path)
    const info = infoOf(full)
    if (info?.isDirectory()) throw new PathError(`"${path}" is a folder.`)
    if (info && !info.isFile()) throw new PathError(`"${path}" is not an ordinary file.`)
    guard.checkName(full)
    return full
  }

  // The harness's tools look for a file by rules of their own, which are more
  // forgiving than the guard's. So each call gets a tool that uses the file
  // the guard found, whatever path it is asked for.
  const reader = (full: string) =>
    harness.createReadToolDefinition(cwd, {
      operations: {
        access: () => access(full, constants.R_OK),
        detectImageMimeType: () => harness.detectSupportedImageMimeTypeFromFile(full),
        readFile: () => readInside(full),
        createReadStream: () => streamInside(full) as AsyncIterable<Buffer>,
      },
    })
  /** The same tool, so that a long document is read in parts as any other file. */
  const documentReader = (full: string) =>
    harness.createReadToolDefinition(cwd, {
      operations: {
        access: async () => {},
        detectImageMimeType: async () => null,
        readFile: async () => {
          if ((await lstat(full)).size > MAX_DOCUMENT_BYTES) {
            throw new Error('This document is too large to read.')
          }
          const result = await host.readDocument(basename(full), await readInside(full))
          if ('text' in result) return Buffer.from(result.text)
          throw new Error(DOCUMENT_PROBLEMS[result.problem] ?? 'This document could not be read.')
        },
      },
    })
  const read = harness.createReadToolDefinition(cwd)
  const edit = harness.createEditToolDefinition(cwd)
  const write = harness.createWriteToolDefinition(cwd)

  const tools: ToolDefinition[] = [
    wrap(described(read, READS_DOCUMENTS), async (callId, input, signal, onUpdate, context) => {
      const full = guard.toRead(input.path)
      const info = infoOf(full)
      if (info?.isDirectory()) {
        throw new PathError(`"${input.path}" is a folder. Use list_files to see what is in it.`)
      }
      if (info && !info.isFile()) throw new PathError(`"${input.path}" is not an ordinary file.`)
      const kind = extname(full).toLowerCase()
      if (OLDER_DOCUMENTS.has(kind)) {
        throw new Error(
          `${kind} files cannot be read. The user can save it as a PDF or a newer format first.`,
        )
      }
      const tool = DOCUMENTS.has(kind) ? documentReader(full) : reader(full)
      return tool.execute(callId, input, signal, onUpdate, context)
    }),

    tool(
      'list_files',
      'List the files and folders in a folder, with their sizes. Lists subfolders too unless recursive is false. Folders of installed packages and Git’s own files are left out.',
      schema(
        {
          path: string('Folder to list. Leave out for the whole folder you work in.'),
          recursive: { type: 'boolean', description: 'List subfolders too. True unless given.' },
        },
        [],
      ),
      async ({ path, recursive }) => {
        const start = guard.toRead(typeof path === 'string' && path ? path : '.')
        const lines: string[] = []
        const walk = async (folder: string): Promise<void> => {
          const entries = await readdir(folder, { withFileTypes: true })
          entries.sort((a, b) => a.name.localeCompare(b.name))
          for (const entry of entries) {
            if (lines.length > MAX_LISTED) return
            const full = join(folder, entry.name)
            if (entry.isDirectory()) {
              const skipped = isSkipped(entry.name, entries)
              lines.push(`${guard.show(full)}/${skipped ? ' (not listed)' : ''}`)
              if (!skipped && recursive !== false) await walk(full)
            } else if (entry.name !== '.DS_Store') {
              const size = (await lstat(full).catch(() => null))?.size ?? 0
              lines.push(`${guard.show(full)} (${size.toLocaleString('en-US')} bytes)`)
            }
          }
        }
        await walk(start)
        if (lines.length === 0) return '(empty)'
        if (lines.length <= MAX_LISTED) return lines.join('\n')
        return `${lines.slice(0, MAX_LISTED).join('\n')}\n[More than ${MAX_LISTED} entries. List a subfolder to see the rest.]`
      },
    ),

    tool(
      'search_files',
      'Find text in the files of a folder. Gives each matching line with its file and line number. Leave out pattern to find files by name only.',
      schema(
        {
          pattern: string('A regular expression, or plain text.'),
          path: string('Folder or file to search. Leave out for the whole folder.'),
          name: string('Only files whose name matches this, such as *.ts'),
          ignore_case: { type: 'boolean' },
        },
        [],
      ),
      async ({ pattern, path, name, ignore_case }, signal) => {
        const start = guard.toRead(typeof path === 'string' && path ? path : '.')
        const wanted = typeof name === 'string' && name ? nameMatcher(name) : () => true
        const matches =
          typeof pattern === 'string' && pattern ? lineMatcher(pattern, ignore_case === true) : null
        const found: string[] = []
        for await (const full of filesIn(start)) {
          signal?.throwIfAborted()
          if (!wanted(basename(full))) continue
          const shown = guard.show(full)
          if (!matches) {
            found.push(shown)
          } else {
            const lines = (await searchable(full))?.split('\n') ?? []
            for (const index of matches(lines, shown)) {
              if (found.length > MAX_MATCHES) break
              found.push(`${shown}:${index + 1}: ${lines[index]?.trim().slice(0, MAX_LINE)}`)
            }
          }
          if (found.length > MAX_MATCHES) break
        }
        if (found.length === 0) return 'Nothing found.'
        if (found.length <= MAX_MATCHES) return found.join('\n')
        return `${found.slice(0, MAX_MATCHES).join('\n')}\n[More than ${MAX_MATCHES} matches. Search for something narrower to see the rest.]`
      },
    ),

    wrap(described(edit, EDITS_LOOK_SO), async (callId, input, signal, onUpdate, context) => {
      const full = fileToChange(input.path)
      const kept = await host.changes().keep(full)
      // It writes nowhere: the result is shown first, and then written as it was shown.
      let later = ''
      const trial = harness.createEditToolDefinition(cwd, {
        operations: {
          access: () => access(full, constants.R_OK | constants.W_OK),
          readFile: async () => {
            const bytes = await readInside(full)
            if (isUtf8(bytes)) return bytes
            throw new Error(
              'This file is not in UTF-8, so editing it would damage its special characters. Convert it with a command first, or ask the user.',
            )
          },
          writeFile: async (_path, content) => {
            later = content
          },
        },
      })
      const result = await trial.execute(callId, input, signal, onUpdate, context)
      return change(kept, { text: later }, () => {
        writeInside(full, later)
        return result
      })
    }),

    wrap(write, async (callId, input, signal, onUpdate, context) => {
      const full = fileToChange(input.path)
      const writer = harness.createWriteToolDefinition(cwd, {
        operations: {
          mkdir: async () => {
            makeFolderInside(guard.root, dirname(full))
          },
          writeFile: async (_path, content) => writeInside(full, content),
        },
      })
      return change(await host.changes().keep(full), { text: input.content }, () =>
        writer.execute(callId, input, signal, onUpdate, context),
      )
    }),

    tool(
      'move_file',
      'Move or rename a file or folder. Makes folders as needed. When "to" is a folder that exists, it is moved into it. Never replaces a file.',
      schema({ from: string('What to move'), to: string('Its new path') }, ['from', 'to']),
      async ({ from, to }) => {
        const source = guard.toMove(String(from))
        let target = guard.toMove(String(to))
        const info = lstatSync(source, { bigint: true, throwIfNoEntry: false })
        if (!info) throw new Error(`"${from}" does not exist.`)
        const there = lstatSync(target, { bigint: true, throwIfNoEntry: false })
        // Under a name that differs only in its capitals, most disks find the same file.
        const name = basename(resolve(guard.root, String(to).trim()))
        const plain = (each: string) => each.normalize().toLowerCase()
        const renamed =
          there?.ino === info.ino &&
          there.dev === info.dev &&
          name !== basename(source) &&
          plain(name) === plain(basename(source))
        if (renamed) target = join(dirname(source), name)
        else {
          if (there?.isDirectory()) target = guard.toChange(join(target, basename(source)))
          if (infoOf(target)) {
            throw new Error(`"${guard.show(target)}" already exists.`)
          }
          if (isWithin(source, target)) throw new Error('A folder cannot go into itself.')
        }
        if (!info.isDirectory()) guard.checkName(target)

        const changes = host.changes()
        // A folder of the generated kind goes as a whole, as long as it can be told to be one.
        const beside = (await readdir(dirname(source))).map((each) => ({ name: each }))
        const whole = basename(target) === basename(source) && isSkipped(basename(source), beside)
        const { files, folders } = whole
          ? { files: [source], folders: [] }
          : await contentsOf(source)
        const place = (path: string) => join(target, path.slice(source.length))
        const kept: Kept[] = []
        for (const file of files)
          kept.push(await changes.keep(file), await changes.keep(place(file)))
        const shown: FileChange = {
          path: guard.show(target),
          from: guard.show(source),
          kind: 'moved',
          added: 0,
          removed: 0,
          diff: null,
        }
        const hook = files.some((file) => isHook(place(file)))
        const action: Action = { type: 'files', ...(hook ? { warning: 'hook' } : {}) }
        if (await host.allow(action, [shown])) await stillSame(kept)
        await changes.begin(kept, true)
        try {
          makeFolderInside(guard.root, dirname(target))
          moveInside(guard.root, source, target)
        } catch (error) {
          await changes.failed()
          throw error
        }
        host.changed(
          await changes.moved(
            new Map(files.map((file) => [file, place(file)])),
            folders.map(({ path, mode }) => ({ from: path, to: place(path), mode })),
          ),
        )
        return `Moved to ${guard.show(target)}.`
      },
    ),

    tool(
      'create_folder',
      'Create a folder. Writing or moving a file into a new folder also creates it.',
      schema({ path: string('The new folder') }, ['path']),
      async ({ path }) => {
        const full = guard.toChange(String(path))
        if (await lstat(full).catch(() => null)) return `${guard.show(full)} is already there.`
        // An empty folder loses and hides nothing, so this does not ask.
        for (const folder of makeFolderInside(guard.root, full)) {
          await host.changes().folderCreated(folder)
        }
        return `Created the folder ${guard.show(full)}.`
      },
    ),

    tool(
      'delete_file',
      'Delete a file.',
      schema({ path: string('The file to delete') }, ['path']),
      async ({ path }) => {
        const full = guard.toMove(String(path))
        const info = await lstat(full).catch(() => null)
        if (!info) throw new Error(`"${path}" does not exist.`)
        if (info.isDirectory()) throw new Error('This tool deletes files, not folders.')
        await change(await host.changes().keep(full), null, () => deleteInside(full))
        return `Deleted ${guard.show(full)}.`
      },
    ),

    tool(
      'calculate',
      'Work out sums exactly. Give one or more expressions of numbers, + - * / and brackets, such as "12.50 + 8.05". Use it instead of adding up by yourself.',
      schema({ expressions: strings('The sums to work out') }, ['expressions']),
      async ({ expressions }) =>
        (expressions as unknown[])
          .map((each) => {
            try {
              return `${each} = ${calculate(String(each))}`
            } catch (error) {
              return error instanceof Error ? error.message : String(error)
            }
          })
          .join('\n'),
    ),

    tool(
      'add_up',
      'Add up a column of a CSV file exactly, for each group. To add up many items, first save a CSV file with one row for each, including where it came from, then use this on it. It also gives the number of rows in each group, so you can check that none is missing or repeated.',
      schema(
        {
          path: string('The CSV file'),
          column: string('The column to add up'),
          group_by: strings('Columns to group by, such as ["month", "category"]'),
        },
        ['path', 'column'],
      ),
      async ({ path, column, group_by }) =>
        addUp(
          (await readInside(guard.toRead(String(path)))).toString('utf8'),
          String(column),
          Array.isArray(group_by) ? group_by.map(String) : [],
        ),
    ),

    commandTool(harness, host),
  ]
  return tools
}

/** The tool that runs commands: `bash`, or `powershell` on Windows. */
function commandTool(harness: typeof Harness, host: ToolHost): ToolDefinition {
  const { guard, sandbox } = host
  const cwd = guard.root
  let reach: CommandAccess = 'full'

  const options: Harness.BashToolOptions = {
    exposeSessionEnvironment: false,
    spawnHook: ({ command }) => ({
      command,
      cwd,
      env: reach === 'full' ? host.environment.full : host.environment.inside,
    }),
  }
  const base =
    process.platform === 'win32'
      ? harness.createPowerShellToolDefinition(cwd, options)
      : harness.createBashToolDefinition(cwd, {
          ...options,
          operations: commandRunner((command) => {
            if (!sandbox || reach === 'full') return unsandboxed(command)
            // Given on the command line, not in a file a command left running could change.
            const profile = sandboxProfile(sandbox, reach, host.changes().repositories())
            return sandboxed([SANDBOX_EXEC, '-p', profile], command)
          }),
        })

  const limits = sandbox
    ? ' It can read and change files only in the folder you work in, and has no internet. If a command needs the internet, such as installing packages, set access to "internet". If it needs anything else on the computer, such as git init, git clone, git gc, another app or files elsewhere, set access to "full". Both ask the user first, so use them only when needed, and give the reason.'
    : ' The user is asked before it runs, so give the reason.'
  return {
    ...base,
    description: `${base.description}${limits} Commands stop after ${DEFAULT_TIMEOUT_S / 60} minutes unless you give a longer timeout. Nobody can answer a command that asks for input. What a command starts ends with it: to try out a server, start it, use it and stop it in one command.`,
    parameters: schema(
      {
        command: string('The command to run'),
        timeout: { type: 'number', description: 'Seconds before it is stopped' },
        ...(sandbox
          ? {
              access: {
                type: 'string',
                enum: ['folder', 'internet', 'full'],
                description: 'What it may reach. "folder" unless given.',
              },
            }
          : {}),
        reason: string('What it is for, in a few plain words for the user'),
      },
      ['command'],
    ),
    outputSchema: undefined,
    constrainedSampling: undefined,
    execute: async (callId, input, signal, onUpdate, context) => {
      const { command, timeout, access: asked } = input as Input
      const wanted: CommandAccess =
        !sandbox || asked === 'full' ? 'full' : asked === 'internet' ? 'internet' : 'folder'
      const changes = host.changes()
      const warning = (await changes.lookOver()) ? {} : { warning: 'noUndo' as const }
      const action: Action = {
        type: 'command',
        access: wanted,
        command: String(command),
        ...warning,
      }
      // Someone may have worked in the folder while the question was open.
      if (await host.allow(action)) await changes.lookOver()
      reach = wanted
      await changes.commandStarts()
      try {
        const seconds = typeof timeout === 'number' && timeout > 0 ? timeout : DEFAULT_TIMEOUT_S
        const run = base.execute as ToolDefinition['execute']
        return await run(callId, { command, timeout: seconds }, signal, onUpdate, context)
      } finally {
        host.changed(await changes.afterCommand())
      }
    },
  } as ToolDefinition
}

/** `*.ts` and `report-?.csv`, as a test of a file's name. */
function nameMatcher(glob: string): (name: string) => boolean {
  const last = glob.split('/').at(-1) ?? glob
  const source = last
    .replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*+/g, '.*')
    .replaceAll('?', '.')
  const pattern = new RegExp(`^${source}$`, 'i')
  return (name) => pattern.test(name)
}

/** Finds the lines of a file that match, by their index. */
type LineMatcher = (lines: string[], file: string) => number[]

const indexesOf = (lines: string[], matches: (line: string) => boolean) =>
  lines.flatMap((line, index) => (matches(line) ? [index] : []))

/** A pattern that is not a regular expression is looked for as it is written. */
function lineMatcher(pattern: string, ignoreCase: boolean): LineMatcher {
  let expression: RegExp
  try {
    expression = new RegExp(pattern, ignoreCase ? 'i' : '')
  } catch {
    const fold = (value: string) => (ignoreCase ? value.toLowerCase() : value)
    return (lines) => indexesOf(lines, (line) => fold(line).includes(fold(pattern)))
  }
  // Only one that repeats something can take long.
  if (!/[*+?{]/.test(pattern)) return (lines) => indexesOf(lines, (line) => expression.test(line))
  return timedMatcher(expression)
}

/**
 * Some patterns, such as `(a+)+$`, take hours over a single line, and nothing
 * else in the process runs meanwhile, not even a stop. Only a script run by
 * `vm` can be given a time limit.
 */
function timedMatcher(expression: RegExp): LineMatcher {
  const context = createContext({ expression, lines: [] })
  const script = new Script(
    'lines.flatMap((line, index) => (expression.test(line) ? [index] : []))',
  )
  return (lines, file) => {
    context.lines = lines
    try {
      return script.runInContext(context, { timeout: MAX_MATCH_MS })
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ERR_SCRIPT_EXECUTION_TIMEOUT') throw error
      throw new Error(
        `This pattern takes too long in ${file}. Use a simpler one, without repeats inside repeats, or search a smaller folder.`,
      )
    }
  }
}

async function searchable(full: string): Promise<string | null> {
  const info = await lstat(full).catch(() => null)
  if (!info?.isFile() || info.size > MAX_SEARCH_BYTES) return null
  const bytes = await readInside(full).catch(() => null)
  return bytes && !bytes.includes(0) ? bytes.toString('utf8') : null
}

/** Every file in a folder that is not of the generated kind, or the file itself. Links are not followed. */
async function* filesIn(start: string): AsyncGenerator<string> {
  for await (const { path, folder } of partsOf(start)) {
    if (!folder && (await lstat(path).catch(() => null))?.isFile()) yield path
  }
}

/** Makes sure that nobody changed these while the user was asked. */
async function stillSame(kept: Kept[]): Promise<void> {
  for (const { full, content } of kept) {
    if ((await contentOf(full)) === content) continue
    throw new Error('This file has just been changed by someone else. Read it again first.')
  }
}

/** What moves with something: its files, and its folders with their permissions. */
async function contentsOf(
  start: string,
): Promise<{ files: string[]; folders: { path: string; mode: number }[] }> {
  const files: string[] = []
  const folders: { path: string; mode: number }[] = []
  for await (const { path, folder } of partsOf(start)) {
    if (folder) folders.push({ path, mode: (await lstat(path)).mode })
    else files.push(path)
  }
  return { files, folders }
}

/**
 * Everything in a folder, itself included, or the file itself. A `folder` is
 * followed by what is in it; one of the generated kind counts as a file.
 */
async function* partsOf(start: string): AsyncGenerator<{ path: string; folder: boolean }> {
  const folder = (await lstat(start)).isDirectory()
  yield { path: start, folder }
  if (!folder) return
  const entries = await readdir(start, { withFileTypes: true }).catch(() => [])
  entries.sort((a, b) => a.name.localeCompare(b.name))
  for (const entry of entries) {
    const path = join(start, entry.name)
    if (entry.isDirectory() && !isSkipped(entry.name, entries)) yield* partsOf(path)
    else yield { path, folder: false }
  }
}
