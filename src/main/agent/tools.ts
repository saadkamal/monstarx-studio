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
import { basename, dirname, extname, join } from 'node:path'
import type * as Harness from '@earendil-works/pi-coding-agent'
import type { CommandAccess, DocumentRead, FileChange } from '@shared/types'
import { contentOf, isSkipped, type ReplyChanges, type Version, versionOf } from './changes'
import { commandRunner } from './command'
import { type FolderGuard, isWithin, PathError } from './guard'
import {
  deleteInside,
  makeFolderInside,
  moveInside,
  readInside,
  streamInside,
  writeInside,
} from './inside'
import type { Action } from './permissions'
import { SANDBOX_EXEC, type SandboxOptions, sandboxProfile } from './sandbox'
import { addUp, calculate } from './sums'

export type ToolDefinition = Harness.ToolDefinition

export interface ToolHost {
  guard: FolderGuard
  /** The record of the reply being written. */
  changes: () => ReplyChanges
  /** Resolves when the action may go ahead, and rejects with a reason for the model when not. */
  allow: (callId: string, action: Action, shown?: { changes: FileChange[] }) => Promise<void>
  /** Shows what a step changed. */
  changed: (callId: string, changes: FileChange[]) => void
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

/** The harness's own words for its tool, with what this app adds to it. */
function described<Tool extends { description: string }>(definition: Tool): Tool {
  return {
    ...definition,
    description: `${definition.description} Also gives the text of PDF, Word (.docx), Excel (.xlsx), PowerPoint (.pptx) and OpenDocument files.`,
  }
}

export function createTools(harness: typeof Harness, host: ToolHost): ToolDefinition[] {
  const { guard } = host
  const cwd = guard.root

  /** A tool of the app's own, whose input has been checked against its schema already. */
  const tool = (
    name: string,
    description: string,
    parameters: ToolDefinition['parameters'],
    run: (input: Input, callId: string, signal?: AbortSignal) => Promise<string>,
  ): ToolDefinition => ({
    name,
    label: name,
    description,
    parameters,
    execute: async (callId, input, signal) => text(await run(input as Input, callId, signal)),
  })

  /** Asks when needed, then makes a change to one file and describes it. */
  const change = async <T>(
    callId: string,
    full: string,
    later: Version,
    make: () => T | Promise<T>,
  ): Promise<T> => {
    const earlier = await versionOf(full)
    const content = await contentOf(full)
    const changes = [host.changes().preview(full, earlier, later)]
    await host.allow(callId, { type: 'files' }, { changes })
    if ((await contentOf(full)) !== content) {
      throw new Error('This file has just been changed by someone else. Read it again first.')
    }
    await host.changes().before(full)
    const result = await make()
    host.changed(callId, [await host.changes().after(full, earlier)])
    return result
  }

  /** The path of a file to write or edit, which may not be there yet. */
  const fileToChange = (path: string): string => {
    const full = guard.toChange(path)
    const info = lstatSync(full, { throwIfNoEntry: false })
    if (info?.isDirectory()) throw new PathError(`"${path}" is a folder.`)
    if (info && !info.isFile()) throw new PathError(`"${path}" is not an ordinary file.`)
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
    wrap(described(read), async (callId, input, signal, onUpdate, context) => {
      const full = guard.toRead(input.path)
      const info = lstatSync(full, { throwIfNoEntry: false })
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
      async ({ pattern, path, name, ignore_case }, _callId, signal) => {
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
            const content = await searchable(full)
            content?.split('\n').forEach((line, index) => {
              if (found.length <= MAX_MATCHES && matches(line)) {
                found.push(`${shown}:${index + 1}: ${line.trim().slice(0, MAX_LINE)}`)
              }
            })
          }
          if (found.length > MAX_MATCHES) break
        }
        if (found.length === 0) return 'Nothing found.'
        if (found.length <= MAX_MATCHES) return found.join('\n')
        return `${found.slice(0, MAX_MATCHES).join('\n')}\n[More than ${MAX_MATCHES} matches. Search for something narrower to see the rest.]`
      },
    ),

    wrap(edit, async (callId, input, signal, onUpdate, context) => {
      const full = fileToChange(input.path)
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
      return change(callId, full, { text: later }, () => {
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
      return change(callId, full, { text: input.content }, () =>
        writer.execute(callId, input, signal, onUpdate, context),
      )
    }),

    tool(
      'move_file',
      'Move or rename a file or folder. Makes folders as needed. When "to" is a folder that exists, it is moved into it. Never replaces a file.',
      schema({ from: string('What to move'), to: string('Its new path') }, ['from', 'to']),
      async ({ from, to }, callId) => {
        const source = guard.toMove(String(from))
        let target = guard.toMove(String(to))
        const info = await lstat(source).catch(() => null)
        if (!info) throw new Error(`"${from}" does not exist.`)
        const there = await lstat(target).catch(() => null)
        // The same thing under a name that differs only in capitals is not in the way.
        const same = there?.ino === info.ino && there.dev === info.dev
        if (there?.isDirectory() && !same) target = guard.toChange(join(target, basename(source)))
        if (!same && (await lstat(target).catch(() => null))) {
          throw new Error(`"${guard.show(target)}" already exists.`)
        }
        if (isWithin(source, target) && !same) throw new Error('A folder cannot go into itself.')
        const shown: FileChange = {
          path: guard.show(target),
          from: guard.show(source),
          kind: 'moved',
          added: 0,
          removed: 0,
          diff: null,
        }
        await host.allow(callId, { type: 'files' }, { changes: [shown] })
        const files: string[] = []
        for await (const file of partsOf(source)) files.push(file)
        const moved = files.map((file) => ({ file, to: join(target, file.slice(source.length)) }))
        const changes = host.changes()
        for (const each of moved) {
          await changes.before(each.file)
          await changes.before(each.to)
        }
        makeFolderInside(guard.root, dirname(target))
        moveInside(guard.root, source, target)
        if (same && info.isDirectory()) await changes.folderCreated(target)
        const done: FileChange[] = []
        for (const each of moved) done.push(await changes.moved(each.file, each.to))
        host.changed(callId, done)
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
      async ({ path }, callId) => {
        const full = guard.toMove(String(path))
        const info = await lstat(full).catch(() => null)
        if (!info) throw new Error(`"${path}" does not exist.`)
        if (info.isDirectory()) throw new Error('This tool deletes files, not folders.')
        await change(callId, full, null, () => deleteInside(full))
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
            const shell = ['/bin/bash', '-c', command]
            if (!sandbox || reach === 'full') return shell
            // Given on the command line, not in a file a command left running could change.
            return [SANDBOX_EXEC, '-p', sandboxProfile(sandbox, reach), ...shell]
          }),
        })

  const limits = sandbox
    ? ' It can read and change files only in the folder you work in, and has no internet. If a command needs the internet, such as installing packages, set access to "internet". If it needs anything else on the computer, such as git init, git clone, another app or files elsewhere, set access to "full". Both ask the user first, so use them only when needed, and give the reason.'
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
      await host.allow(callId, { type: 'command', access: wanted, command: String(command) })
      reach = wanted
      await host.changes().beforeCommand()
      try {
        const seconds = typeof timeout === 'number' && timeout > 0 ? timeout : DEFAULT_TIMEOUT_S
        const run = base.execute as ToolDefinition['execute']
        return await run(callId, { command, timeout: seconds }, signal, onUpdate, context)
      } finally {
        host.changed(callId, await host.changes().afterCommand())
      }
    },
  } as ToolDefinition
}

/** `*.ts` and `report-?.csv`, as a test of a file's name. */
function nameMatcher(glob: string): (name: string) => boolean {
  const last = glob.split('/').at(-1) ?? glob
  const source = last
    .replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replaceAll('*', '.*')
    .replaceAll('?', '.')
  const pattern = new RegExp(`^${source}$`, 'i')
  return (name) => pattern.test(name)
}

/** A pattern that is not a regular expression is looked for as it is written. */
function lineMatcher(pattern: string, ignoreCase: boolean): (line: string) => boolean {
  try {
    const expression = new RegExp(pattern, ignoreCase ? 'i' : '')
    return (line) => expression.test(line)
  } catch {
    const fold = (value: string) => (ignoreCase ? value.toLowerCase() : value)
    return (line) => fold(line).includes(fold(pattern))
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
  for await (const full of partsOf(start)) {
    if ((await lstat(full).catch(() => null))?.isFile()) yield full
  }
}

/** Everything in a folder, or the file itself: files, links, and folders of the generated kind as a whole. */
async function* partsOf(start: string): AsyncGenerator<string> {
  if (!(await lstat(start)).isDirectory()) {
    yield start
    return
  }
  const entries = await readdir(start, { withFileTypes: true }).catch(() => [])
  entries.sort((a, b) => a.name.localeCompare(b.name))
  for (const entry of entries) {
    const full = join(start, entry.name)
    if (entry.isDirectory() && !isSkipped(entry.name, entries)) yield* partsOf(full)
    else yield full
  }
}
