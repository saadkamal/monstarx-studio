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
  closeSync,
  constants,
  copyFileSync,
  createReadStream,
  fstatSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFile,
  readlinkSync,
  renameSync,
  rmdirSync,
  rmSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { promisify } from 'node:util'

const windows = process.platform === 'win32'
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
 * Copies a file to a place outside the folder that nothing can swap. With
 * `clone`, only when the disk can do so without taking space.
 */
export async function copyOut(full: string, target: string, clone: boolean): Promise<void> {
  if (!clone) {
    writeFileSync(target, await readInside(full))
    return
  }
  from(full, (path) => {
    if (!lstatSync(path).isFile()) throw new Error('This is not a file.')
    copyFileSync(path, target, constants.COPYFILE_FICLONE_FORCE)
  })
  // Had it been swapped just now, this would be a link or a folder.
  if (lstatSync(target).isFile()) return
  rmSync(target, { recursive: true, force: true })
  throw new Error('This is not a file.')
}

/** Copies a file kept outside the folder into it, under a name nothing has yet. */
export function copyIn(source: string, full: string): void {
  from(full, (path) => {
    copyFileSync(source, path, constants.COPYFILE_EXCL | constants.COPYFILE_FICLONE)
  })
}

export const deleteInside = (full: string): void => from(full, unlinkSync)
/** Only when it is empty. */
export const deleteFolderInside = (full: string): void => from(full, rmdirSync)
export const readLinkInside = (full: string): string => from(full, (path) => readlinkSync(path))
export const linkInside = (full: string, target: string): void =>
  from(full, (path) => symlinkSync(target, path))

/** Makes a folder with those around it, and gives the ones that were not there, outermost first. */
export function makeFolderInside(root: string, full: string): string[] {
  const missing: string[] = []
  for (let at = full; at !== root && at !== dirname(at); at = dirname(at)) {
    if (lstatSync(at, { throwIfNoEntry: false })) break
    missing.unshift(at)
  }
  for (const folder of missing) from(folder, (path) => mkdirSync(path))
  return missing
}

/** Moves a file, link or folder within `root`. The caller has made sure nothing is at `to`. */
export function moveInside(root: string, source: string, to: string): void {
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
