/**
 * What is at a path in the agent's folder: a file, a link, or a folder whose
 * content is not tracked, and what tells one content from another.
 */

import { createHash } from 'node:crypto'
import { createReadStream, readdirSync, realpathSync } from 'node:fs'
import { lstat } from 'node:fs/promises'
import { basename, dirname } from 'node:path'
import { readInside, readLinkInside, streamInside } from './inside'

export const windows = process.platform === 'win32'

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

/** Larger files are named but not shown. */
export const MAX_DIFF_FILE_BYTES = 512 * 1024

/**
 * A change so shortly after another may leave a file with the same times.
 * Windows moves its clock on only every 16 ms, and some disks note times only
 * to the second or two.
 */
const CLOCK_TICK_MS = 100
const DISK_TICK_MS = 3000

/** A version of a file: its text, or null for that where it cannot be shown. Null when there is no file. */
export type Version = { text: string | null } | null

export interface Seen {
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
  /** Its times may be the same after another change. */
  recent?: true
}

/** What tells one file's permissions from another's. Windows keeps them elsewhere. */
export const permissions = ({ mode }: { mode: number }) => (windows ? 0 : mode & 0o777)

/** What is at a path; null when there is nothing. */
export async function look(full: string): Promise<Seen | null> {
  try {
    const asked = Date.now()
    const info = await lstat(full)
    const { ino, size, mtimeMs, ctimeMs, mode } = info
    const seen = { ino, size, mtimeMs, ctimeMs, mode }
    if (info.isSymbolicLink()) return { kind: 'link', ...seen, link: readLinkInside(full) }
    if (info.isDirectory()) return { kind: 'folder', ...seen }
    if (!info.isFile()) return null
    const toTheSecond = mtimeMs % 1000 === 0 && ctimeMs % 1000 === 0
    const recent = asked - Math.max(mtimeMs, ctimeMs) < (toTheSecond ? DISK_TICK_MS : CLOCK_TICK_MS)
    return { kind: 'file', ...seen, ...(recent ? { recent } : {}) }
  } catch {
    return null
  }
}

/** The same, but only under exactly this name. */
export async function present(full: string): Promise<Seen | null> {
  const seen = await look(full)
  return seen && isExactly(full, seen.kind === 'link') ? seen : null
}

/** What is in a file now, for showing it. */
export async function versionOf(full: string): Promise<Version> {
  const info = await lstat(full).catch(() => null)
  if (!info) return null
  if (!info.isFile() || info.size > MAX_DIFF_FILE_BYTES) return { text: null }
  return readInside(full).then(toVersion, () => ({ text: null }))
}

export function toVersion(bytes: Buffer): Version {
  return { text: bytes.includes(0) ? null : bytes.toString('utf8') }
}

/**
 * What tells one content in the folder from another: of a file, a link or a
 * folder that is not tracked. Null when there is nothing of exactly this
 * name, or something else, such as a pipe.
 */
export async function contentOf(full: string): Promise<string | null> {
  const info = await present(full)
  if (!info) return null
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

/**
 * Most disks of Macs and Windows find `a.txt` under `A.txt` too, and a Mac's a
 * name with accents however those are written. That is another name.
 */
export function isExactly(full: string, isLink: boolean): boolean {
  try {
    if (!isLink) return realpathSync.native(full) === full
    const folder = dirname(full)
    return realpathSync.native(folder) === folder && readdirSync(folder).includes(basename(full))
  } catch {
    return false
  }
}

/** The same for one of the copies. */
export const hashOf = (copy: string): Promise<string | null> =>
  digest(createReadStream(copy)).catch(() => null)

async function digest(stream: NodeJS.ReadableStream): Promise<string> {
  const hash = createHash('sha256')
  for await (const chunk of stream) hash.update(chunk)
  return hash.digest('hex')
}
