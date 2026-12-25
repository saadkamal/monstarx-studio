/**
 * File operations that cannot be led out of the folder while they run.
 *
 * A path is checked before it is used. In between, a program one of the
 * agent's commands left running could put a link in the place of a folder on
 * the way, and the operation would end up wherever that leads. So each one
 * here first goes into the folder the file is in, looks where it has arrived,
 * and from there uses only the file's own name, without following it when it
 * is a link. Nothing else in this process runs until it is back.
 *
 * On Windows commands are not kept to the folder in the first place, and the
 * working folder of a process cannot have a long path, so there the path is
 * used as it is.
 */

import {
  accessSync,
  chmodSync,
  closeSync,
  constants,
  copyFileSync,
  createReadStream,
  fchmodSync,
  fstatSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFile,
  readlinkSync,
  renameSync,
  rmdirSync,
  type Stats,
  statSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { basename, dirname, isAbsolute, join } from 'node:path'
import { promisify } from 'node:util'
import { cloneNow } from './clone'

const windows = process.platform === 'win32'
/** A smaller file is copied before the program that clones has started. */
const WORTH_CLONING = 4 * 1024 * 1024
/** Not defined on Windows. Without waiting, as opening a pipe would. */
const CAREFULLY = (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0)

/** Uses a file from within its own folder. `full` must have its links resolved, apart from the last part. */
function from<T>(full: string, use: (path: string) => T): T {
  if (windows) return use(full)
  const folder = dirname(full)
  const before = workingFolder()
  process.chdir(folder)
  try {
    // Some disks give names back with their accents taken apart.
    if (workingFolder().normalize() !== folder.normalize()) {
      throw new Error(`The folder ${folder} was replaced by another one.`)
    }
    return use(basename(full))
  } finally {
    process.chdir(before)
  }
}

function workingFolder(): string {
  try {
    return process.cwd()
  } catch {
    return '/' // it was deleted
  }
}

/**
 * What is at a path, a link as the link it is. Nothing is there either when
 * something on the way to it is no folder any more, or a link in a circle.
 */
export function infoOf(full: string): Stats | undefined {
  try {
    return lstatSync(full, { throwIfNoEntry: false })
  } catch (error) {
    const { code } = error as NodeJS.ErrnoException
    if (code === 'ENOTDIR' || code === 'ELOOP') return undefined
    throw error
  }
}

/** Opens a file for reading. Refuses anything else, such as a folder, a link or a pipe. */
export function openInside(full: string): { fd: number; size: number } {
  const fd = from(full, (path) => openSync(path, constants.O_RDONLY | CAREFULLY))
  const info = fstatSync(fd)
  if (info.isFile()) return { fd, size: info.size }
  closeSync(fd)
  throw new Error('This is not a file.')
}

export async function readInside(full: string): Promise<Buffer> {
  const { fd } = openInside(full)
  try {
    return await promisify(readFile)(fd)
  } finally {
    closeSync(fd)
  }
}

/** The file in parts, up to the size it has now. */
export function streamInside(full: string): NodeJS.ReadableStream {
  const { fd, size } = openInside(full)
  return createReadStream('', { fd, start: 0, ...(size > 0 ? { end: size - 1 } : {}) })
}

/** Writes a file, in place when it is there already. With a mode, it must not be. */
export function writeInside(full: string, data: string | Uint8Array, mode?: number): void {
  const how = mode === undefined ? constants.O_TRUNC : constants.O_EXCL
  from(full, (path) => {
    const there = mode === undefined ? lstatSync(path, { throwIfNoEntry: false }) : undefined
    if (there?.isFile() && there.nlink > 1) {
      replace(path, data, there.mode)
      return
    }
    const flags = constants.O_WRONLY | constants.O_CREAT | how | CAREFULLY
    const fd = openSync(path, flags, mode ?? 0o666)
    try {
      writeFileSync(fd, data)
    } finally {
      closeSync(fd)
    }
  })
}

/**
 * Writes a file anew under its name. One with a second name elsewhere on the
 * disk is the same file there, which writing in place would change too.
 */
function replace(path: string, data: string | Uint8Array, mode: number): void {
  accessSync(path, constants.W_OK)
  const beside = join(dirname(path), `.writing-${process.pid}-${Date.now()}`)
  const flags = constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | CAREFULLY
  const fd = openSync(beside, flags, 0o600)
  try {
    writeFileSync(fd, data)
    fchmodSync(fd, mode & 0o7777)
    closeSync(fd)
    renameSync(beside, path)
  } catch (error) {
    unlinkSync(beside)
    throw error
  }
}

/** Copies a file to a place outside the folder that nothing can swap. */
export async function copyOut(full: string, target: string): Promise<void> {
  writeFileSync(target, await readInside(full))
}

/** Copies a file kept outside the folder into it, under a name nothing has yet. */
export function copyIn(source: string, full: string): void {
  from(full, (path) => {
    if (statSync(source).size >= WORTH_CLONING && cloneNow(source, path) === 'done') return
    copyFileSync(source, path, constants.COPYFILE_EXCL)
  })
}

export const deleteInside = (full: string): void => from(full, unlinkSync)
/** Only when it is empty. */
export const deleteFolderInside = (full: string): void => from(full, rmdirSync)
export const readLinkInside = (full: string): string => from(full, (path) => readlinkSync(path))
export const linkInside = (full: string, target: string): void =>
  from(full, (path) => symlinkSync(target, path, junctionFor(target)))

/** On Windows only administrators may make other links, but anyone this kind to a folder. */
function junctionFor(target: string): 'junction' | undefined {
  if (!windows || !isAbsolute(target)) return undefined
  return statSync(target, { throwIfNoEntry: false })?.isDirectory() ? 'junction' : undefined
}

/** Gives a file or folder these permissions. */
export const chmodInside = (full: string, mode: number): void =>
  from(full, (path) => {
    if (lstatSync(path).isSymbolicLink()) throw new Error('This is a link.')
    chmodSync(path, mode & 0o777)
  })

/** Makes a folder with those around it, and gives the ones that were not there, outermost first. */
export function makeFolderInside(root: string, full: string): string[] {
  const missing: string[] = []
  for (let at = full; at !== root && at !== dirname(at); at = dirname(at)) {
    if (infoOf(at)) break
    missing.unshift(at)
  }
  for (const folder of missing) from(folder, (path) => mkdirSync(path))
  return missing
}

/**
 * Moves a file, link or folder within `root`, never in the place of another.
 * Looked at right before: someone may have saved a file there since the last time.
 */
export function moveInside(root: string, source: string, to: string): void {
  from(to, (path) => {
    if (isOther(source, path)) throw new Error(`"${basename(to)}" already exists.`)
  })
  if (dirname(source) === dirname(to)) {
    from(source, (path) => renameSync(path, windows ? to : basename(to)))
    return
  }
  if (windows) {
    renameSync(source, to)
    return
  }
  // By way of the chosen folder itself, as only one folder can be held at a time.
  const between = join(root, `.moving-${process.pid}-${Date.now()}`)
  from(source, (path) => renameSync(path, between))
  try {
    from(to, (path) => renameSync(between, path))
  } catch (error) {
    from(source, (path) => renameSync(between, path))
    throw error
  }
}

/** Whether something else than `source` is at `path`: a name may change in its capitals only. */
function isOther(source: string, path: string): boolean {
  const there = lstatSync(path, { bigint: true, throwIfNoEntry: false })
  if (!there) return false
  const plain = (name: string) => name.normalize().toLowerCase()
  if (plain(basename(source)) !== plain(basename(path))) return true
  const own = lstatSync(source, { bigint: true, throwIfNoEntry: false })
  return own?.ino !== there.ino || own.dev !== there.dev
}
