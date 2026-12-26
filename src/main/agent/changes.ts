/**
 * Notes what an agent's reply does to the files in its folder, so that it can
 * be shown, and undone (see undo.ts).
 *
 * Before a file changes, a copy of it is put away and the change is noted;
 * once it is made, what the file became is noted too.
 *
 * Commands change files without saying which. So before each command the whole
 * folder is noted, with a copy of every file, and compared after it. On a
 * Mac's disk such copies take no space or time worth mentioning; elsewhere
 * they are kept to a sensible size. A larger file has no copy, but when it was
 * only moved, it can be moved back.
 *
 * All of this is on disk before anything changes. When the process ends in
 * the middle, or the computer does, the rest is found out later.
 */

import { existsSync, realpathSync } from 'node:fs'
import { lstat, mkdir, readdir, readFile, rm } from 'node:fs/promises'
import { basename, dirname, join, sep } from 'node:path'
import type { FileChange } from '@shared/types'
import { cloneAll } from './clone'
import { copyOut, deleteInside, infoOf } from './inside'
import {
  contentOf,
  hashOf,
  isSkipped,
  look,
  MAX_DIFF_FILE_BYTES,
  permissions,
  present,
  type Seen,
  toVersion,
  type Version,
  versionOf,
  windows,
} from './look'
import {
  type Before,
  type ChangeRecord,
  copyBack,
  dropCopies,
  type Entry,
  type FolderBefore,
  forgetFolder,
  isEmpty,
  summaryOf,
  writeFolder,
  writeRecord,
} from './record'
import type { Repositories } from './sandbox'

/** With more files than this in the folder, changes by commands are not tracked. */
const MAX_FILES = 20_000
/** Where copies take real space: the largest file copied, and the most in all. */
const MAX_COPY_BYTES = 20 * 1024 * 1024
const MAX_COPIES_BYTES = 500 * 1024 * 1024

/** Longer diffs are cut. */
const MAX_DIFF_CHARS = 24_000

/** Makes a unified diff of two versions of a file. */
export type MakePatch = (path: string, before: string, after: string) => string

/** What is at a path before a tool changes it, with a copy put away. */
export interface Kept {
  full: string
  path: string
  seen: Seen | null
  content: string | null
  /** The reply had not changed it before. */
  first: boolean
  /** Whether it can be put back, whatever happens to it now. */
  covered: boolean
}

/** What is in the folder. */
interface Found {
  files: Map<string, Seen>
  /** With their permissions. */
  folders: Map<string, number>
  /** Folders it could not look into. */
  closed: string[]
  /** False when there was too much to look at everything. */
  complete: boolean
}

/** What a command did at one path. */
interface Change {
  path: string
  old: Seen | undefined
  now: Seen | undefined
}

export class ReplyChanges {
  private readonly entries = new Map<string, Entry>()
  /** Folders the reply made. */
  private readonly made = new Set<string>()
  /** Folders that are gone, with their permissions. */
  private readonly gone = new Map<string, number>()
  /** The permissions folders had before they were given others. */
  private readonly modes = new Map<string, number>()
  /** Copies of what someone else saved between two changes of the agent's. */
  private others: [path: string, copy: string][] = []
  /** What a tool is changing right now. */
  private open: Kept[] = []
  private copies = 0
  private readonly mostFiles = MAX_FILES
  private copiedBytes = 0
  /** The folder as it was before the last command, or null when that is not known. */
  private seen: Map<string, Seen> | null = null
  private seenFolders = new Map<string, number>()
  /** Whether the disk may copy files without taking space. Found out with the first. */
  private clones = true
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
    return summaryOf(this.store, this.record())
  }

  // --- Changes by file tools ------------------------------------------------------

  /** Puts a copy away of what is at a path, before anybody is asked whether it may change. */
  async keep(full: string): Promise<Kept> {
    const path = this.key(full)
    const info = await present(full)
    const seen = info && ((await this.withCopies([[path, info]])).get(path) ?? null)
    const content = await contentOf(full)
    const entry = this.entries.get(path)
    // Without a copy, only what the agent made itself can go, unless something else went there.
    const covered =
      seen?.kind !== 'file' || seen.copy !== null || (entry?.after === content && !this.holds(path))
    return { full, path, seen, content, first: !entry, covered }
  }

  /** Notes that a tool is about to change these. `moving` ones are only taken elsewhere. */
  async begin(kept: Kept[], moving = false): Promise<void> {
    for (const { full, path, seen, content } of kept) {
      const entry = this.entries.get(path)
      if (!entry) {
        const before = seen ? beforeOf(seen) : 'nothing'
        this.entries.set(path, { before, after: content, ...modeOf(seen) })
      } else if (!moving && seen?.copy && content !== entry.after) {
        this.others.push([path, seen.copy])
      }
      if (seen) continue
      // Folders made along the way are undone with it.
      for (let folder = dirname(full); folder !== this.root; folder = dirname(folder)) {
        if (existsSync(folder)) break
        this.made.add(this.key(folder))
      }
    }
    this.open = kept
    await this.save()
  }

  /** Notes what a tool left of a file it changed, and describes the change since `earlier`. */
  async after(full: string, earlier: Version): Promise<FileChange> {
    await this.close()
    await this.save()
    return this.describe(this.key(full), earlier, await versionOf(full))
  }

  /** Puts back what a tool left half done, such as when the disk is full. */
  async failed(): Promise<void> {
    for (const { full, seen, content } of this.open) {
      const now = await contentOf(full)
      if (now === content) continue
      try {
        if (seen && !seen.copy) continue
        if (now !== null) deleteInside(full)
        if (seen?.copy) copyBack(this.store, full, { copy: seen.copy, mode: seen.mode })
      } catch (error) {
        // Its copy is still there to undo with.
        console.error('A file could not be put back:', error)
      }
    }
    await this.close()
    await this.save()
  }

  /**
   * Notes that a tool moved files and links, and the folders they were in,
   * which the files alone do not tell of one with nothing in it.
   */
  async moved(
    moves: Map<string, string>,
    folders: { from: string; to: string; mode: number }[] = [],
  ): Promise<FileChange[]> {
    const first = new Set(this.open.flatMap((kept) => (kept.first ? [kept.path] : [])))
    await this.close()
    const paths = new Map([...moves].map(([from, to]) => [this.key(from), this.key(to)]))
    this.noteMoves(paths, first)
    for (const { from, to, mode } of folders) {
      if (!this.made.has(this.key(from))) this.gone.set(this.key(from), permissions({ mode }))
      this.made.add(this.key(to))
    }
    await this.save()
    return [...paths].map(([from, to]) => movedTo(from, to))
  }

  /** Describes a change that has not been made, whole, for the user to look at first. */
  preview(full: string, earlier: Version, later: Version): FileChange {
    return this.describe(this.key(full), earlier, later, true)
  }

  async folderCreated(full: string): Promise<void> {
    this.made.add(this.key(full))
    await this.save()
  }

  /** Notes what became of the files a tool had begun to change. */
  private async close(): Promise<void> {
    for (const kept of this.open) {
      const path = this.spelled(kept)
      await this.settle(path)
      const entry = this.entries.get(path)
      // Nothing came of it.
      if (kept.first && entry?.after === kept.content && entry.mode === modeOf(kept.seen).mode) {
        this.entries.delete(path)
      }
    }
    this.open = []
  }

  /** The path of a new file as the disk spells it: Mac OS Extended takes accents apart. */
  private spelled({ full, path, seen }: Kept): string {
    if (seen) return path
    let real = full
    try {
      real = realpathSync.native(full)
    } catch {
      return path
    }
    const entry = this.entries.get(path)
    if (!entry || real === full || real.normalize() !== full.normalize()) return path
    this.entries.delete(path)
    this.entries.set(this.key(real), entry)
    return this.key(real)
  }

  // --- Changes by commands --------------------------------------------------------

  /**
   * Looks over the folder before a command, copying what it has no copy of
   * yet. False when something in it could not be put back.
   */
  async lookOver(): Promise<boolean> {
    const found = await this.scan()
    this.seenFolders = found.folders
    if (!found.complete) {
      this.seen = null
      return false
    }
    const seen = new Map<string, Seen>()
    const others: [string, Seen][] = []
    for (const [path, info] of found.files) {
      const before = this.seen?.get(path)
      if (before && (await this.isSame(path, before, info))) {
        seen.set(path, withCopyOf(info, before))
      } else others.push([path, info])
    }
    for (const [path, info] of await this.withCopies(others)) seen.set(path, info)
    this.seen = seen
    return found.closed.length === 0 && [...seen.values()].every(({ copy }) => copy !== null)
  }

  /** The repositories in the folder, as it was looked over. */
  repositories(): Repositories {
    const paths = [...(this.seen?.keys() ?? [])]
    const holding = (name: string) =>
      paths
        .filter((path) => basename(path).toLowerCase() === name)
        .map((path) => dirname(this.full(path)))
    return { worktrees: holding('.git'), bare: holding('head') }
  }

  /** Notes how the folder is right before a command runs. */
  async commandStarts(): Promise<void> {
    if (!this.seen) {
      this.partial = true
      await this.save()
      return
    }
    await writeFolder(this.store, {
      root: this.root,
      files: this.seen,
      folders: this.seenFolders,
    })
  }

  /** Finds what a command changed, and notes it for undoing. The `last` one needs no description. */
  async afterCommand(last = false): Promise<FileChange[]> {
    const before = this.seen
    if (!before) return []
    const found = await this.scan()
    if (!found.complete) await this.lookFor(before, found)
    const { files, complete } = found

    const next = new Map<string, Seen>()
    const changed: Change[] = []
    for (const [path, now] of files) {
      const old = before.get(path)
      if (old && (await this.isSame(path, old, now))) next.set(path, withCopyOf(now, old))
      else changed.push({ path, old, now })
    }
    const isHidden = (path: string) => found.closed.some((folder) => path.startsWith(`${folder}/`))
    for (const [path, old] of before) {
      if (files.has(path)) continue
      if (isHidden(path)) next.set(path, old)
      else changed.push({ path, old, now: undefined })
    }

    const moves = await this.findMoves(changed)
    const targets = new Set(moves.values())
    for (const [path, old] of before) {
      // Without a copy, its permissions are not put back.
      const now = old.copy === null && files.get(moves.get(path) ?? path)
      if (now && permissions(now) !== permissions(old)) this.partial = true
    }
    const first = new Set<string>()
    const noted: Change[] = []
    const there = changed.flatMap(({ path, now }): [string, Seen][] => (now ? [[path, now]] : []))
    const copied = last || !complete ? there : await this.withCopies(there)
    for (const [path, now] of copied) next.set(path, now)
    for (const { path, old: was, now } of changed) {
      const moved = moves.has(path) || targets.has(path)
      // Installed packages, caches and the like can be made again. A repository cannot.
      const old = !moved && was?.kind === 'folder' && basename(path) !== '.git' ? undefined : was
      if (!moved && !old && (!now || now.kind === 'folder' || !complete)) continue
      if (await this.note(path, old)) first.add(path)
      noted.push({ path, old, now })
    }
    for (const { path } of noted) await this.settle(path)
    this.noteMoves(moves, first)
    const folders = this.noteFolders(found, isHidden)

    this.partial ||= !complete
    this.seen = complete ? next : null
    this.seenFolders = found.folders
    if (noted.length > 0 || folders || !complete) await this.save()
    await forgetFolder(this.store)
    return last ? [] : this.describeAll(noted, moves, targets)
  }

  /** Looks for what was there before one by one, when there is too much to look at everything. */
  private async lookFor(before: Map<string, Seen>, found: Found): Promise<void> {
    for (const path of before.keys()) {
      const now = found.files.has(path) ? null : await present(this.full(path))
      if (now) found.files.set(path, now)
    }
    for (const path of this.seenFolders.keys()) {
      const info = infoOf(this.full(path))
      if (info?.isDirectory()) found.folders.set(path, permissions(info))
    }
  }

  /** Where files went that are no longer at their place, by the paths they had. */
  private async findMoves(changed: Change[]): Promise<Map<string, string>> {
    const places = new Map<string, Change[]>()
    const byNumber = ({ kind, ino }: Seen) => `${kind} ${ino}`
    const byTime = ({ kind, size, mtimeMs }: Seen) => `${kind} ${size} ${mtimeMs}`
    for (const change of changed) {
      if (!change.now) continue
      for (const key of [byNumber(change.now), byTime(change.now)]) {
        const known = places.get(key)
        if (known) known.push(change)
        else places.set(key, [change])
      }
    }
    const taken = new Set<string>()
    const moves = new Map<string, string>()
    for (const { path, old, now } of changed) {
      // One that is there, with other content, matters only when that is all that is left of it.
      if (!old || (now && (old.copy || old.kind === 'link'))) continue
      const fits = (place: Change) =>
        place.path !== path &&
        !taken.has(place.path) &&
        (old.kind === 'folder'
          ? basename(place.path) === basename(path)
          : place.now?.size === old.size && place.now.mtimeMs === old.mtimeMs)
      const moved = places.get(byNumber(old))?.find(fits)
      const alike =
        old.kind === 'folder' || moved ? [] : (places.get(byTime(old))?.filter(fits) ?? [])
      const sameName = alike.find((place) => basename(place.path) === basename(path))
      const place = moved ?? sameName ?? alike[0]
      if (!place) continue
      if (!moved && old.copy && !(await this.stillAs(old.copy, this.full(place.path)))) continue
      taken.add(place.path)
      moves.set(path, place.path)
    }
    return moves
  }

  /** Notes folders that came, went or were given other permissions. */
  private noteFolders(found: Found, isHidden: (path: string) => boolean): boolean {
    const { folders, complete } = found
    let any = false
    for (const [path, mode] of this.seenFolders) {
      const now = folders.get(path)
      if (now === mode || (now === undefined && isHidden(path))) continue
      any = true
      if (now !== undefined) {
        if (!this.modes.has(path)) this.modes.set(path, mode)
      } else if (!this.made.has(path) && !this.gone.has(path)) {
        this.gone.set(path, this.modes.get(path) ?? mode)
      }
    }
    for (const path of complete ? folders.keys() : []) {
      if (this.seenFolders.has(path)) continue
      any = true
      this.made.add(path)
    }
    return any
  }

  private async describeAll(
    noted: Change[],
    moves: Map<string, string>,
    targets: Set<string>,
  ): Promise<FileChange[]> {
    const changes: FileChange[] = []
    for (const { path, old, now } of noted) {
      const to = moves.get(path)
      // A folder that is not tracked moves along with the one it is in.
      if (to !== undefined && old?.kind !== 'folder') changes.push(movedTo(path, to))
      if (targets.has(path) && (!old || old.kind === 'folder' || to !== undefined)) continue
      if (to !== undefined && !now) continue
      const was = to === undefined ? await this.version(old) : null
      changes.push(this.describe(path, was, now ? await versionOf(this.full(path)) : null))
    }
    return withMoves(changes)
  }

  /** Has an entry for a path a command changed, with what was there before. False if it had one. */
  private async note(path: string, old: Seen | undefined): Promise<boolean> {
    const entry = this.entries.get(path)
    if (!entry) {
      this.entries.set(path, { before: old ? beforeOf(old) : 'nothing', after: null })
      return true
    }
    // The user saved something there since the agent last changed it.
    if (old?.copy && (await hashOf(join(this.store, old.copy))) !== entry.after) {
      this.others.push([path, old.copy])
    }
    return false
  }

  /** Remembers where things went that there is no copy of. `first` are those not changed before. */
  private noteMoves(moves: Map<string, string>, first: Set<string>): void {
    for (const { before } of this.entries.values()) {
      if (typeof before === 'object' && 'movedTo' in before) {
        before.movedTo = moves.get(before.movedTo) ?? before.movedTo
      }
    }
    for (const [from, to] of moves) {
      const entry = this.entries.get(from)
      const content = this.entries.get(to)?.after
      if (entry?.before === 'unknown' && first.has(from) && content) {
        entry.before = { movedTo: to, content }
      }
    }
  }

  /** Whether the only one there is of some file went to this path. */
  private holds(path: string): boolean {
    return [...this.entries.values()].some(
      ({ before }) => typeof before === 'object' && 'movedTo' in before && before.movedTo === path,
    )
  }

  // --- Both -----------------------------------------------------------------------

  private describe(path: string, before: Version, after: Version, whole = false): FileChange {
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
      diff: hunks(patch, whole ? Number.POSITIVE_INFINITY : MAX_DIFF_CHARS),
    }
  }

  /** A file as it was before the last command. */
  private async version(old: Seen | undefined): Promise<Version> {
    if (!old) return null
    if (!old.copy || old.size > MAX_DIFF_FILE_BYTES) return { text: null }
    return toVersion(await readFile(join(this.store, old.copy)))
  }

  /** Whether nothing happened at a path that matters to its content or permissions. */
  private async isSame(path: string, old: Seen, now: Seen): Promise<boolean> {
    if (old.kind !== now.kind) return false
    if (old.kind === 'folder') return old.ino === now.ino
    if (old.kind === 'link') return old.link === now.link
    if (old.size !== now.size) return false
    const seemsSame = old.ino === now.ino && old.mtimeMs === now.mtimeMs
    if (!old.copy) return seemsSame
    if (permissions(old) !== permissions(now)) return false
    if (seemsSame && old.ctimeMs === now.ctimeMs && !old.recent) return true
    return this.stillAs(old.copy, this.full(path)) // perhaps only touched
  }

  private async stillAs(copy: string, full: string): Promise<boolean> {
    return (await hashOf(join(this.store, copy))) === (await contentOf(full))
  }

  private async settle(path: string): Promise<void> {
    const entry = this.entries.get(path)
    if (!entry) return
    const full = this.full(path)
    entry.after = await contentOf(full)
    const { mode } = modeOf(entry.after === null ? null : await present(full))
    if (mode === undefined) delete entry.mode
    else entry.mode = mode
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

  /** What was found, the files with a copy, or null for that when none could be kept. */
  private async withCopies(found: [path: string, info: Seen][]): Promise<Map<string, Seen>> {
    const files = found.filter(([, { kind }]) => kind === 'file')
    const copies = await this.copyAll(files.map(([path, { size }]) => ({ path, size })))
    return new Map(
      found.map(([path, info]) => [
        path,
        info.kind === 'file' ? { ...info, copy: copies.get(path) ?? null } : info,
      ]),
    )
  }

  /**
   * Copies files into the store, and gives the names of the copies. Those have
   * no place in it that are too large, where copies take space, or unreadable.
   */
  private async copyAll(files: { path: string; size: number }[]): Promise<Map<string, string>> {
    const copies = new Map<string, string>()
    if (files.length === 0) return copies
    await mkdir(this.store, { recursive: true })
    const named = files.map((file) => {
      this.copies += 1
      return { ...file, full: this.full(file.path), name: `${this.copies}` }
    })
    const cloned = this.clones
      ? await cloneAll(named.map(({ full, name }) => [full, join(this.store, name)]))
      : []
    if (cloned.includes('never')) this.clones = false
    for (const [index, { path, size, full, name }] of named.entries()) {
      if (cloned[index] !== 'done') {
        if (size > MAX_COPY_BYTES || this.copiedBytes + size > MAX_COPIES_BYTES) continue
        try {
          await copyOut(full, join(this.store, name))
        } catch {
          continue // unreadable, or gone in the meantime
        }
        this.copiedBytes += size
      }
      copies.set(path, name)
    }
    return copies
  }

  /** Everything in the folder that is tracked, as far as there is not too much. */
  private async scan(): Promise<Found> {
    const found: Found = { files: new Map(), folders: new Map(), closed: [], complete: true }
    const pending = ['']
    while (pending.length > 0) {
      const folder = pending.pop() ?? ''
      const full = folder ? this.full(folder) : this.root
      const entries = await readdir(full, { withFileTypes: true }).catch((error) => {
        if (error.code === 'EACCES' || error.code === 'EPERM') found.closed.push(folder)
        return []
      })
      for (const entry of entries) {
        const path = folder ? `${folder}/${entry.name}` : entry.name
        if (entry.isDirectory() && !isSkipped(entry.name, entries)) {
          const info = windows ? null : await lstat(this.full(path)).catch(() => null)
          found.folders.set(path, info ? permissions(info) : 0)
          pending.push(path)
          continue
        }
        const info = await look(this.full(path))
        if (info) found.files.set(path, info)
        if (found.files.size > this.mostFiles) return { ...found, complete: false }
      }
    }
    return found
  }

  // --- The record -----------------------------------------------------------------

  private record(): ChangeRecord {
    return {
      root: this.root,
      files: [...this.entries],
      made: [...this.made],
      gone: [...this.gone],
      modes: [...this.modes],
      others: this.others,
      open: this.open.map(({ path }) => path),
      partial: this.partial,
      aside: null,
    }
  }

  private save(): Promise<void> {
    return writeRecord(this.store, this.record())
  }

  /** Deletes the copies nothing needs to be undone with, once the reply is over. */
  async finish(): Promise<void> {
    this.seen = null
    const record = this.record()
    if (isEmpty(record)) await rm(this.store, { recursive: true, force: true })
    else await dropCopies(this.store, record)
  }

  /** Takes up the record of a reply whose process ended while something was changing. */
  static async resume(
    store: string,
    record: ChangeRecord,
    folder: FolderBefore | null,
  ): Promise<void> {
    const changes = new ReplyChanges(record.root, store, () => '')
    for (const [path, entry] of record.files) changes.entries.set(path, entry)
    for (const path of record.made) changes.made.add(path)
    for (const [path, mode] of record.gone) changes.gone.set(path, mode)
    for (const [path, mode] of record.modes) changes.modes.set(path, mode)
    changes.others = record.others
    changes.partial = record.partial
    for (const path of record.open) await changes.settle(path)
    if (folder) {
      changes.seen = folder.files
      changes.seenFolders = folder.folders
      await changes.afterCommand(true)
    }
    await changes.save()
    await changes.finish()
  }
}

function movedTo(from: string, path: string): FileChange {
  return { path, from, kind: 'moved', added: 0, removed: 0, diff: null }
}

function beforeOf({ copy, link, mode }: Seen): Before {
  if (link !== undefined) return { link }
  return copy ? { copy, mode: mode & 0o777 } : 'unknown'
}

const modeOf = (seen: Seen | null): { mode?: number } =>
  seen?.kind === 'file' ? { mode: permissions(seen) } : {}

function withCopyOf(now: Seen, { copy }: Seen): Seen {
  return copy === undefined ? now : { ...now, copy }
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

/** A patch without its file names, which are shown beside it, and no longer than `most`. */
function hunks(patch: string, most: number): string {
  const start = patch.indexOf('@@')
  const body = start === -1 ? '' : patch.slice(start)
  if (body.length <= most) return body.trimEnd()
  const cut = body.slice(0, most)
  return `${cut.slice(0, cut.lastIndexOf('\n'))}\n…`
}
