/**
 * What an agent's reply did to the files in its folder, and how to undo it.
 *
 * Before a file changes for the first time in a reply, a copy of it is put
 * away; once the reply is done, what the file became is noted too. Undoing
 * puts the copies back, but only where the file is still as the agent left
 * it, so work the user did since is never lost. What was there until then
 * goes to the Trash: a file the user saved while a command ran cannot be told
 * from one the command changed.
 *
 * Commands change files without saying which. So before the first command of
 * a reply the whole folder is noted, with a copy of every file, and after
 * each command it is compared. On a Mac's disk such copies take no space or
 * time worth mentioning; elsewhere they are kept to a sensible size.
 */

import { createHash } from 'node:crypto'
import { chmodSync, createReadStream, existsSync, readdirSync, realpathSync } from 'node:fs'
import { lstat, mkdir, readdir, readFile, rm } from 'node:fs/promises'
import { basename, dirname, join, sep } from 'node:path'
import type { AgentUndoResult, FileChange } from '@shared/types'
import { asNumber, asRecord, pathExists, readJsonFile, writeJsonFile } from '../files'
import { isWithin } from './guard'
import {
  copyIn,
  copyOut,
  deleteFolderInside,
  linkInside,
  makeFolderInside,
  moveInside,
  readInside,
  readLinkInside,
  streamInside,
} from './inside'

/** Folders of generated files, or Git's own. Commands' changes in them are not tracked. */
const SKIPPED_FOLDERS = new Set([
  '.git',
  'node_modules',
  '.venv',
  'venv',
  '__pycache__',
  '.next',
  '.cache',
  '.gradle',
  '.tox',
  '.mypy_cache',
  '.pytest_cache',
  '.turbo',
  'Pods',
  'DerivedData',
])
/** Build tools that make a folder called `target`, by the file that comes with them. */
const MAKES_TARGET = ['Cargo.toml', 'pom.xml', 'build.sbt']

/** Whether a folder is left out, given the names beside it. */
export function isSkipped(name: string, beside: { name: string }[]): boolean {
  if (SKIPPED_FOLDERS.has(name)) return true
  return name === 'target' && beside.some((each) => MAKES_TARGET.includes(each.name))
}

/** More files than this in the folder, and changes by commands are not tracked. */
const MAX_FILES = 20_000
/** Where copies take real space: the largest file copied, and the most in all. */
const MAX_COPY_BYTES = 20 * 1024 * 1024
const MAX_COPIES_BYTES = 500 * 1024 * 1024
/** Larger files, and longer diffs, are named but not shown. */
const MAX_DIFF_FILE_BYTES = 512 * 1024
const MAX_DIFF_CHARS = 24_000

/** Makes a unified diff of two versions of a file. */
export type MakePatch = (path: string, before: string, after: string) => string

/** A version of a file: its text, or null for that where it cannot be shown. Null when there is no file. */
export type Version = { text: string | null } | null

/** What was there before the reply. */
type Before =
  | { copy: string; mode: number }
  /** A link, and what it leads to. */
  | { link: string }
  /** No copy was kept, but it is only somewhere else now. */
  | { movedTo: string; content: string }
  | 'nothing'
  /** Something no copy was kept of. */
  | 'unknown'

interface Entry {
  before: Before
  /** The content the agent left, or null when it left nothing. */
  after: string | null
}

interface Seen {
  /** `folder` is one whose content is not tracked. */
  kind: 'file' | 'link' | 'folder'
  ino: number
  size: number
  mtimeMs: number
  ctimeMs: number
  mode: number
  /** What a link leads to. */
  link?: string
  /** Where a file's copy is, or null when none was kept. */
  copy?: string | null
}

export class ReplyChanges {
  private readonly entries = new Map<string, Entry>()
  private readonly folders: string[] = []
  private copies = 0
  private copiedBytes = 0
  /** The folder as it was before the last command, or null before the first. */
  private seen: Map<string, Seen> | null = null
  private seenFolders = new Set<string>()
  /** The disk copies files without taking space. Found out with the first copy. */
  private clones: boolean | null = null
  private partial = false

  constructor(
    /** The chosen folder, with links resolved. */
    private readonly root: string,
    /** Where this reply's copies and record go. */
    private readonly store: string,
    private readonly makePatch: MakePatch,
  ) {}

  /** Files whose change is still there, and whether some could not be kept a copy of. */
  async summary(): Promise<{ changedFiles: number; partial: boolean }> {
    const changedFiles = await countChanges(this.store, [...this.entries])
    const lost = [...this.entries.values()].some(({ before }) => before === 'unknown')
    return { changedFiles, partial: this.partial || lost }
  }

  /** Puts a copy of a file away before a tool changes it. */
  async before(full: string): Promise<void> {
    const path = this.key(full)
    if (this.entries.has(path)) return
    const info = await look(full)
    if (!info || !isExactly(full, info)) {
      this.entries.set(path, { before: 'nothing', after: null })
      // Folders made along the way are undone with it.
      for (let folder = dirname(full); folder !== this.root; folder = dirname(folder)) {
        if (await lstat(folder).catch(() => null)) break
        this.folders.push(this.key(folder))
      }
      return
    }
    this.entries.set(path, { before: beforeOf(await this.keep(full, info)), after: null })
  }

  /** Notes what a tool left of a file it changed, and describes the change since `earlier`. */
  async after(full: string, earlier: Version): Promise<FileChange> {
    await this.settle(full)
    await this.save()
    return this.describe(this.key(full), earlier, await versionOf(full))
  }

  /** Notes that a tool moved a file, link or folder. */
  async moved(from: string, to: string): Promise<FileChange> {
    await this.settle(from)
    await this.settle(to)
    this.noteMove(this.key(from), this.key(to))
    await this.save()
    return movedTo(this.key(from), this.key(to))
  }

  /** Describes a change that has not been made, for the user to look at first. */
  preview(full: string, earlier: Version, later: Version): FileChange {
    return this.describe(this.key(full), earlier, later)
  }

  async folderCreated(full: string): Promise<void> {
    this.folders.push(this.key(full))
    await this.save()
  }

  /** Looks over the folder before a command, copying what it has no copy of yet. */
  async beforeCommand(): Promise<void> {
    const found = await this.scan()
    if (!found) {
      this.partial = true
      this.seen = null
      return
    }
    this.seenFolders = found.folders
    const known = this.seen
    const seen = new Map<string, Seen>()
    for (const [path, info] of found.files) {
      const before = known?.get(path)
      const same = before !== undefined && sameFile(before, info)
      seen.set(path, same ? before : await this.keep(this.full(path), info))
    }
    this.seen = seen
  }

  /** Finds what a command changed, and notes it for undoing. */
  async afterCommand(): Promise<FileChange[]> {
    const before = this.seen
    if (!before) return []
    const found = await this.scan()
    if (!found) {
      this.partial = true
      this.seen = null
      return []
    }
    const { files, folders } = found
    const made = [...folders].filter((path) => !this.seenFolders.has(path))
    this.folders.push(...made)
    const changes: FileChange[] = []
    const next = new Map<string, Seen>()
    const appeared = new Map<string, Seen>()
    for (const [path, info] of files) {
      const old = before.get(path)
      if (old && (sameFile(old, info) || (old.kind === 'folder' && info.kind === 'folder'))) {
        next.set(path, old)
        continue
      }
      const full = this.full(path)
      if (old?.copy && info.kind === 'file' && (await this.stillAs(old.copy, full))) {
        next.set(path, { ...info, copy: old.copy }) // touched, with the same content
        continue
      }
      if (!old) appeared.set(path, info)
      if (!old && info.kind === 'folder') {
        next.set(path, info)
        continue
      }
      await this.note(path, old)
      changes.push(this.describe(path, await this.version(old), await versionOf(full)))
      next.set(path, await this.keep(full, info))
    }
    for (const [path, old] of before) {
      if (files.has(path)) continue
      const place = placeOf(basename(path), old, appeared)
      // Installed packages, caches and the like can be made again. A repository cannot.
      if (place === undefined && old.kind === 'folder' && basename(path) !== '.git') continue
      await this.note(path, old)
      if (place === undefined) {
        changes.push(this.describe(path, await this.version(old), null))
        continue
      }
      appeared.delete(place)
      if (!this.entries.has(place)) this.entries.set(place, { before: 'nothing', after: null })
      await this.settle(this.full(place))
      this.noteMove(path, place)
      const created = changes.findIndex((change) => change.path === place)
      if (created !== -1) changes.splice(created, 1)
      // A folder that is not tracked moves along with the one it is in.
      if (old.kind !== 'folder') changes.push(movedTo(path, place))
    }
    this.seen = next
    if (changes.length > 0 || made.length > 0) await this.save()
    return withMoves(changes)
  }

  /** Has an entry for a path a command changed, with what was there before. */
  private async note(path: string, old: Seen | undefined): Promise<void> {
    if (!this.entries.has(path)) {
      this.entries.set(path, { before: old ? beforeOf(old) : 'nothing', after: null })
    }
    await this.settle(this.full(path))
  }

  /** Remembers where something went that there is no copy of. */
  private noteMove(from: string, to: string): void {
    for (const { before } of this.entries.values()) {
      if (typeof before === 'object' && 'movedTo' in before && before.movedTo === from) {
        before.movedTo = to
      }
    }
    const entry = this.entries.get(from)
    const content = this.entries.get(to)?.after
    if (entry?.before === 'unknown' && content) entry.before = { movedTo: to, content }
  }

  private describe(path: string, before: Version, after: Version): FileChange {
    const kind = after === null ? 'deleted' : before === null ? 'created' : 'changed'
    // Without one of them there is no telling what is different.
    if ((before && before.text === null) || (after && after.text === null)) {
      return { path, kind, added: 0, removed: 0, diff: null }
    }
    const patch = this.makePatch(path, before?.text ?? '', after?.text ?? '')
    const lines = patch.split('\n').filter((line) => !/^(---|\+\+\+) /.test(line))
    return {
      path,
      kind,
      added: lines.filter((line) => line.startsWith('+')).length,
      removed: lines.filter((line) => line.startsWith('-')).length,
      diff: hunks(patch),
    }
  }

  /** A file as it was before the last command. */
  private async version(old: Seen | undefined): Promise<Version> {
    if (!old) return null
    if (!old.copy || old.size > MAX_DIFF_FILE_BYTES) return { text: null }
    return toVersion(await readFile(join(this.store, old.copy)))
  }

  private async stillAs(copy: string, full: string): Promise<boolean> {
    return (await hashOf(join(this.store, copy))) === (await contentOf(full))
  }

  private async settle(full: string): Promise<void> {
    const entry = this.entries.get(this.key(full))
    if (entry) entry.after = await contentOf(full)
  }

  private key(full: string): string {
    return full
      .slice(this.root.length + (this.root.endsWith(sep) ? 0 : 1))
      .split(sep)
      .join('/')
  }

  private full(path: string): string {
    return join(this.root, ...path.split('/'))
  }

  /** What was found, with a copy when it is a file. */
  private async keep(full: string, info: Seen): Promise<Seen> {
    return info.kind === 'file' ? { ...info, copy: await this.copy(full, info.size) } : info
  }

  /** Copies a file into the store; null when it is too large where copies take space. */
  private async copy(full: string, size: number): Promise<string | null> {
    const name = `${this.copies}`
    const target = join(this.store, name)
    await mkdir(this.store, { recursive: true })
    if (this.clones !== false) {
      try {
        await copyOut(full, target, true)
        this.clones = true
        this.copies += 1
        return name
      } catch {
        this.clones ??= false
      }
    }
    if (size > MAX_COPY_BYTES || this.copiedBytes + size > MAX_COPIES_BYTES) return null
    try {
      await copyOut(full, target, false)
    } catch {
      return null // unreadable, or gone in the meantime
    }
    this.copies += 1
    this.copiedBytes += size
    return name
  }

  /** Everything in the folder that is tracked; null when there is too much. */
  private async scan(): Promise<{ files: Map<string, Seen>; folders: Set<string> } | null> {
    const files = new Map<string, Seen>()
    const folders = new Set<string>()
    const pending = ['']
    while (pending.length > 0) {
      const folder = pending.pop() ?? ''
      const entries = await readdir(folder ? this.full(folder) : this.root, {
        withFileTypes: true,
      }).catch(() => [])
      for (const entry of entries) {
        const path = folder ? `${folder}/${entry.name}` : entry.name
        if (entry.isDirectory() && !isSkipped(entry.name, entries)) {
          folders.add(path)
          pending.push(path)
          continue
        }
        const info = await look(this.full(path))
        if (info) files.set(path, info)
        if (files.size > MAX_FILES) return null
      }
    }
    return { files, folders }
  }

  private async save(): Promise<void> {
    await writeRecord(this.store, {
      root: this.root,
      files: [...this.entries],
      folders: this.folders,
    })
  }

  /** Deletes the copies nothing needs to be undone with, once the reply is over. */
  async finish(): Promise<void> {
    this.seen = null
    if (this.entries.size === 0 && this.folders.length === 0) {
      await rm(this.store, { recursive: true, force: true })
    } else {
      await dropCopies(this.store, [...this.entries.values()])
    }
  }
}

function movedTo(from: string, path: string): FileChange {
  return { path, from, kind: 'moved', added: 0, removed: 0, diff: null }
}

function beforeOf({ copy, link, mode }: Seen): Before {
  if (link !== undefined) return { link }
  return copy ? { copy, mode } : 'unknown'
}

function sameFile(a: Seen, b: Seen): boolean {
  return (
    a.kind === b.kind && a.size === b.size && a.mtimeMs === b.mtimeMs && a.ctimeMs === b.ctimeMs
  )
}

/** Where something went that there is no copy of, among what appeared. */
function placeOf(name: string, old: Seen, appeared: Map<string, Seen>): string | undefined {
  return [...appeared].find(([path, now]) =>
    old.kind === 'folder'
      ? now.kind === 'folder' && now.ino === old.ino && basename(path) === name
      : now.kind === old.kind && now.size === old.size && now.mtimeMs === old.mtimeMs,
  )?.[0]
}

/** What is at a path; null when there is nothing. */
async function look(full: string): Promise<Seen | null> {
  try {
    const info = await lstat(full)
    const { ino, size, mtimeMs, ctimeMs, mode } = info
    const seen = { ino, size, mtimeMs, ctimeMs, mode }
    if (info.isSymbolicLink()) return { kind: 'link', ...seen, link: readLinkInside(full) }
    if (info.isDirectory()) return { kind: 'folder', ...seen }
    return info.isFile() ? { kind: 'file', ...seen } : null
  } catch {
    return null
  }
}

/** A file deleted in one place and created with the same lines in another was moved. */
function withMoves(changes: FileChange[]): FileChange[] {
  const body = (change: FileChange) =>
    change.diff
      ?.split('\n')
      .filter((line) => !line.startsWith('@@'))
      .map((line) => line.slice(1))
      .join('\n')
  const result = [...changes]
  for (const deleted of changes.filter((change) => change.kind === 'deleted' && change.diff)) {
    const created = result.find(
      (change) => change.kind === 'created' && change.diff && body(change) === body(deleted),
    )
    if (!created) continue
    result.splice(result.indexOf(deleted), 1)
    result[result.indexOf(created)] = movedTo(deleted.path, created.path)
  }
  return result
}

/** A patch without its file names, which are shown beside it, cut to a readable length. */
function hunks(patch: string): string {
  const start = patch.indexOf('@@')
  const body = start === -1 ? '' : patch.slice(start)
  if (body.length <= MAX_DIFF_CHARS) return body.trimEnd()
  const cut = body.slice(0, MAX_DIFF_CHARS)
  return `${cut.slice(0, cut.lastIndexOf('\n'))}\n…`
}

/** What is in a file now, for showing it. */
export async function versionOf(full: string): Promise<Version> {
  const info = await lstat(full).catch(() => null)
  if (!info) return null
  if (!info.isFile() || info.size > MAX_DIFF_FILE_BYTES) return { text: null }
  return readInside(full).then(toVersion, () => ({ text: null }))
}

function toVersion(bytes: Buffer): Version {
  return { text: bytes.includes(0) ? null : bytes.toString('utf8') }
}

/**
 * What tells one content in the folder from another: of a file, a link or a
 * folder that is not tracked. Null when there is nothing of exactly this
 * name, or something else, such as a pipe.
 */
export async function contentOf(full: string): Promise<string | null> {
  const info = await look(full)
  if (!info || !isExactly(full, info)) return null
  if (info.kind === 'link') return `link:${info.link}`
  if (info.kind === 'folder') return isSkipped(basename(full), [ANY]) ? `folder:${info.ino}` : null
  try {
    return await digest(streamInside(full))
  } catch {
    return null
  }
}

/** Stands for the file that makes a folder called `target` one of a build tool's. */
const ANY = { name: MAKES_TARGET[0] ?? '' }

/** Most disks of Macs and Windows find `a.txt` under `A.txt` too, which is another name. */
function isExactly(full: string, info: Seen): boolean {
  try {
    if (info.kind !== 'link') return realpathSync.native(full).normalize() === full.normalize()
    const [folder, name] = [dirname(full), basename(full).normalize()]
    return (
      realpathSync.native(folder).normalize() === folder.normalize() &&
      readdirSync(folder).some((each) => each.normalize() === name)
    )
  } catch {
    return false
  }
}

/** The same for one of the copies. */
const hashOf = (copy: string): Promise<string | null> =>
  digest(createReadStream(copy)).catch(() => null)

async function digest(stream: NodeJS.ReadableStream): Promise<string> {
  const hash = createHash('sha256')
  for await (const chunk of stream) hash.update(chunk)
  return hash.digest('hex')
}

// --- The record -------------------------------------------------------------------

interface ChangeRecord {
  root: string
  files: [string, Entry][]
  folders: string[]
}

const recordOf = (store: string) => join(store, 'changes.json')

async function writeRecord(store: string, record: ChangeRecord): Promise<void> {
  const files = Object.fromEntries(record.files)
  await writeJsonFile(recordOf(store), { version: 1, ...record, files })
}

async function readRecord(store: string): Promise<ChangeRecord | null> {
  const raw = asRecord(await readJsonFile(recordOf(store)))
  if (raw.version !== 1 || typeof raw.root !== 'string') return null
  return {
    root: raw.root,
    files: Object.entries(asRecord(raw.files)).map(([path, value]) => {
      const { before, after } = asRecord(value)
      return [path, { before: toBefore(before), after: typeof after === 'string' ? after : null }]
    }),
    folders: (Array.isArray(raw.folders) ? raw.folders : []).filter(
      (path): path is string => typeof path === 'string',
    ),
  }
}

function toBefore(raw: unknown): Before {
  if (raw === 'nothing') return raw
  const { copy, mode, link, movedTo: to, content } = asRecord(raw)
  if (typeof copy === 'string' && /^\d+$/.test(copy)) return { copy, mode: asNumber(mode) ?? 0o644 }
  if (typeof link === 'string') return { link }
  if (typeof to === 'string' && typeof content === 'string') return { movedTo: to, content }
  return 'unknown'
}

/** How many files are different, one that was moved counting once. */
async function countChanges(store: string, files: [string, Entry][]): Promise<number> {
  const created = new Set<string>()
  for (const [, { before, after }] of files) if (before === 'nothing' && after) created.add(after)
  let count = 0
  for (const [, { before, after }] of files) {
    if (before === 'nothing') {
      if (after !== null && !after.startsWith('folder:')) count += 1
      continue
    }
    if (before !== 'unknown') {
      const was = await contentBefore(store, before)
      if (was === after) continue // changed, and changed back
      if (after === null && was !== null && created.has(was)) continue // it is counted where it is now
    }
    count += 1
  }
  return count
}

/** Deletes the copies none of these entries needs. */
async function dropCopies(store: string, entries: Entry[]): Promise<void> {
  const needed = new Set(
    entries.flatMap(({ before }) =>
      typeof before === 'object' && 'copy' in before ? [before.copy] : [],
    ),
  )
  const kept = (await readdir(store).catch(() => [])).filter((name) => /^\d+$/.test(name))
  await Promise.all(
    kept
      .filter((name) => !needed.has(name))
      .map((name) => rm(join(store, name), { recursive: true, force: true })),
  )
}

/** Whether there is a record to undo a reply by. */
export function hasChanges(store: string): Promise<boolean> {
  return pathExists(recordOf(store))
}

/** How many files the record of a reply names, for one whose process ended early. */
export async function savedChanges(store: string): Promise<number> {
  const record = await readRecord(store)
  return record ? countChanges(store, record.files) : 0
}

// --- Undoing ----------------------------------------------------------------------

export interface UndoOptions {
  /** What the folder is called that takes what is there now to the Trash. */
  name: string
  trash: (folder: string) => Promise<void>
}

/** An entry that can be undone, with where it is. */
interface Undoing {
  path: string
  entry: Entry
  full: string
  before: Exclude<Before, 'unknown'>
}

/**
 * Puts back every file a reply changed that is still as the reply left it.
 * `folder` is the one the reply worked in; the record must be about that same
 * one. What could not be put back stays in the record, to be tried again.
 */
export async function undoChanges(
  store: string,
  folder: string,
  { name, trash }: UndoOptions,
): Promise<AgentUndoResult> {
  const record = await readRecord(store)
  if (!record || record.root !== folder) throw new Error('There is nothing to undo.')
  const skipped: [string, Entry][] = []
  let restored = 0

  const fullOf = (path: string): string | null => {
    const full = join(folder, ...path.split('/'))
    return isWithin(folder, full) && full !== folder ? full : null
  }
  const todo: Undoing[] = []
  for (const [path, entry] of record.files) {
    const full = fullOf(path)
    const { before, after } = entry
    if (!full || before === 'unknown' || (await contentOf(full)) !== after) {
      skipped.push([path, entry])
    } else if (before === 'nothing') {
      if (after !== null) todo.push({ path, entry, full, before })
    } else if ('movedTo' in before || (await contentBefore(store, before)) !== after) {
      todo.push({ path, entry, full, before })
    }
  }

  // What is there now goes first, all of it into one folder. Then nothing is in
  // the way, a crash loses nothing, and there is a single thing in the Trash.
  let aside = join(folder, name)
  for (let count = 2; existsSync(aside); count += 1) aside = join(folder, `${name} ${count}`)
  /** Moves something aside, and gives the way back. */
  const putAside = (path: string, full: string): (() => void) => {
    const place = join(aside, ...path.split('/'))
    makeFolderInside(folder, dirname(place))
    moveInside(folder, full, place)
    return () => moveInside(folder, place, full)
  }
  /** Tries one, and keeps it in the record when it fails. */
  const attempt = async (one: Undoing, run: () => unknown): Promise<boolean> => {
    try {
      await run()
      return true
    } catch (error) {
      console.error('A change could not be undone:', error)
      skipped.push([one.path, one.entry])
      return false
    }
  }

  const moves = todo.flatMap((one) =>
    typeof one.before === 'object' && 'movedTo' in one.before
      ? [{ one, to: one.before.movedTo, content: one.before.content }]
      : [],
  )
  const goesBack = new Set(moves.map(({ to }) => to))
  const waysBack = new Map<string, () => void>()
  const cleared: Undoing[] = []
  for (const one of todo) {
    if (goesBack.has(one.path) || moves.some((move) => move.one === one)) continue
    const clear = await attempt(one, () => {
      if (one.entry.after !== null) waysBack.set(one.path, putAside(one.path, one.full))
    })
    if (clear) cleared.push(one)
  }
  for (const { one, to, content } of moves) {
    const back = await attempt(one, async () => {
      const now = fullOf(to)
      if (!now || (await contentOf(now)) !== content) throw new Error(`${to} has changed since.`)
      makeFolderInside(folder, dirname(one.full))
      moveInside(folder, now, one.full)
    })
    const place = todo.find(({ path }) => path === to)
    if (back) restored += 1
    else if (place) skipped.push([to, place.entry])
  }
  // Folders it made go too, the innermost first, unless something else is in them.
  const made = [...new Set(record.folders)].sort((a, b) => b.length - a.length)
  const left = made.filter((path) => {
    const full = fullOf(path)
    try {
      if (full) deleteFolderInside(full)
      return false
    } catch {
      return full !== null && existsSync(full)
    }
  })
  for (const one of cleared) {
    const back = await attempt(one, () => {
      try {
        putBack(store, folder, one)
      } catch (error) {
        waysBack.get(one.path)?.()
        throw error
      }
    })
    if (back) restored += 1
  }

  let replaced: AgentUndoResult['replaced']
  if (existsSync(aside)) {
    // Some disks have no Trash, such as those of other computers. Then it stays where it is.
    const trashed = await trash(aside).then(
      () => true,
      () => false,
    )
    replaced = { name: basename(aside), trashed }
  }
  if (skipped.length === 0) await rm(store, { recursive: true, force: true })
  else {
    await writeRecord(store, { root: folder, files: skipped, folders: left })
    await dropCopies(
      store,
      skipped.map(([, entry]) => entry),
    )
  }
  return {
    restored,
    skipped: skipped.map(([path]) => path),
    ...(replaced ? { replaced } : {}),
  }
}

async function contentBefore(
  store: string,
  before: Exclude<Before, string>,
): Promise<string | null> {
  if ('copy' in before) return hashOf(join(store, before.copy))
  return 'link' in before ? `link:${before.link}` : before.content
}

function putBack(store: string, root: string, { full, before }: Undoing): void {
  if (before === 'nothing') return
  makeFolderInside(root, dirname(full))
  if ('link' in before) linkInside(full, before.link)
  else if ('copy' in before) {
    const copy = join(store, before.copy)
    chmodSync(copy, before.mode & 0o777) // it takes its rights along
    copyIn(copy, full)
  }
}
