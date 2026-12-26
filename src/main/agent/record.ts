/**
 * The record of what a reply changed, on disk beside its copies.
 *
 * `changes.json` says what was there before and what the reply left of it.
 * While a command runs, `folder.json` says how the folder was before it, from
 * which the rest can be found out when the process ends in the middle.
 */

import { chmodSync } from 'node:fs'
import { mkdir, readdir, rm } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { asNumber, asRecord, readJsonFile, writeJsonFile } from '../files'
import { copyIn } from './inside'
import { hashOf, type Seen, windows } from './look'

/** What was there before the reply. */
export type Before =
  | { copy: string; mode: number }
  /** A link, and what it leads to. */
  | { link: string }
  /** No copy was kept, but it is only somewhere else now. */
  | { movedTo: string; content: string }
  | 'nothing'
  /** Something no copy was kept of. */
  | 'unknown'

export interface Entry {
  before: Before
  /** The content the agent left, or null when it left nothing. */
  after: string | null
  /** The permissions it left a file with. */
  mode?: number
}

export interface ChangeRecord {
  root: string
  files: [path: string, entry: Entry][]
  made: string[]
  gone: [path: string, mode: number][]
  modes: [path: string, mode: number][]
  others: [path: string, copy: string][]
  /** Files that were being changed when this was written. */
  open: string[]
  /** Not all of what commands did could be noted. */
  partial: boolean
  /** The folder an undo has begun to put things into. */
  aside: string | null
}

/** The folder as it was before the command that is running. */
export interface FolderBefore {
  root: string
  files: Map<string, Seen>
  /** With their permissions. */
  folders: Map<string, number>
}

const recordOf = (store: string) => join(store, 'changes.json')
const folderOf = (store: string) => join(store, 'folder.json')

export const forgetFolder = (store: string): Promise<void> => rm(folderOf(store), { force: true })

export const isEmpty = ({ files, made, gone, modes, others, partial }: ChangeRecord): boolean =>
  !partial && [files, made, gone, modes, others].every((list) => list.length === 0)

export async function writeRecord(store: string, record: ChangeRecord): Promise<void> {
  await mkdir(store, { recursive: true })
  await writeJsonFile(recordOf(store), { version: 1, ...record })
}

const listOf = (raw: unknown): unknown[] => (Array.isArray(raw) ? raw : [])
const isText = (value: unknown): value is string => typeof value === 'string'
/** Pairs of a path and something of this kind. */
function pairs<T>(raw: unknown, is: (value: unknown) => value is T): [string, T][] {
  return listOf(raw).filter(
    (pair): pair is [string, T] => Array.isArray(pair) && isText(pair[0]) && is(pair[1]),
  )
}
const isNumber = (value: unknown): value is number => typeof value === 'number'
const isCopy = (value: unknown): value is string => isText(value) && /^\d+$/.test(value)
const isObject = (value: unknown): value is object => typeof value === 'object' && value !== null

export async function readRecord(store: string): Promise<ChangeRecord | null> {
  const raw = asRecord(await readJsonFile(recordOf(store)))
  if (raw.version !== 1 || !isText(raw.root)) return null
  return {
    root: raw.root,
    files: pairs(raw.files, isObject).map(([path, value]) => {
      const { before, after, mode } = asRecord(value)
      const entry: Entry = { before: toBefore(before), after: isText(after) ? after : null }
      return [path, isNumber(mode) ? { ...entry, mode } : entry]
    }),
    made: listOf(raw.made).filter(isText),
    gone: pairs(raw.gone, isNumber),
    modes: pairs(raw.modes, isNumber),
    others: pairs(raw.others, isCopy),
    open: listOf(raw.open).filter(isText),
    partial: raw.partial === true,
    aside: isText(raw.aside) && basename(raw.aside) === raw.aside ? raw.aside : null,
  }
}

function toBefore(raw: unknown): Before {
  if (raw === 'nothing') return raw
  const { copy, mode, link, movedTo: to, content } = asRecord(raw)
  if (isCopy(copy)) return { copy, mode: asNumber(mode) ?? 0o644 }
  if (isText(link)) return { link }
  if (isText(to) && isText(content)) return { movedTo: to, content }
  return 'unknown'
}

export async function writeFolder(store: string, folder: FolderBefore): Promise<void> {
  const { root, files, folders } = folder
  await mkdir(store, { recursive: true })
  await writeJsonFile(folderOf(store), {
    version: 1,
    root,
    files: [...files],
    folders: [...folders],
  })
}

/** Null when no command was running. */
export async function readFolder(store: string): Promise<FolderBefore | null> {
  const raw = asRecord(await readJsonFile(folderOf(store)))
  if (raw.version !== 1 || !isText(raw.root)) return null
  return {
    root: raw.root,
    files: new Map(pairs(raw.files, (value): value is Seen => isObject(value))),
    folders: new Map(pairs(raw.folders, isNumber)),
  }
}

/** How many files are different, one that was moved counting once, and whether some are lost. */
export async function summaryOf(
  store: string,
  { files, partial }: ChangeRecord,
): Promise<{ changedFiles: number; partial: boolean }> {
  const created = new Set<string>()
  for (const [, { before, after }] of files) if (before === 'nothing' && after) created.add(after)
  let changedFiles = 0
  for (const [, { before, after, mode }] of files) {
    if (before === 'nothing') {
      if (after !== null && !after.startsWith('folder:')) changedFiles += 1
      continue
    }
    if (before !== 'unknown') {
      const was = await contentBefore(store, before)
      const sameMode = !('copy' in before) || mode === undefined || mode === before.mode
      if (was === after && (sameMode || windows)) continue // changed, and changed back
      if (after === null && was !== null && created.has(was)) continue // it is counted where it is now
    }
    changedFiles += 1
  }
  return { changedFiles, partial: partial || files.some(([, { before }]) => before === 'unknown') }
}

/** Deletes the copies a record does not need. */
export async function dropCopies(
  store: string,
  { files, others }: Pick<ChangeRecord, 'files' | 'others'>,
): Promise<void> {
  const needed = new Set([
    ...others.map(([, copy]) => copy),
    ...files.flatMap(([, { before }]) =>
      typeof before === 'object' && 'copy' in before ? [before.copy] : [],
    ),
  ])
  const kept = (await readdir(store).catch(() => [])).filter((name) => /^\d+$/.test(name))
  await Promise.all(
    kept
      .filter((name) => !needed.has(name))
      .map((name) => rm(join(store, name), { recursive: true, force: true })),
  )
}

export async function contentBefore(
  store: string,
  before: Exclude<Before, string>,
): Promise<string | null> {
  if ('copy' in before) return hashOf(join(store, before.copy))
  return 'link' in before ? `link:${before.link}` : before.content
}

/** Puts a copy where nothing is. */
export function copyBack(
  store: string,
  full: string,
  { copy, mode }: { copy: string; mode: number },
) {
  const kept = join(store, copy)
  chmodSync(kept, mode & 0o777) // it takes its permissions along
  copyIn(kept, full)
}
