/**
 * Undoes what an agent's reply changed, from its record and copies.
 *
 * A file goes back only where it is still as the agent left it, so work the
 * user did since is never lost. What was there until then goes to the Trash:
 * a file the user saved while a command ran cannot be told from one the
 * command changed.
 */

import { existsSync } from 'node:fs'
import { rm } from 'node:fs/promises'
import { basename, dirname, join } from 'node:path'
import type { AgentUndoResult } from '@shared/types'
import { ReplyChanges } from './changes'
import { isWithin } from './guard'
import {
  chmodInside,
  copyIn,
  deleteFolderInside,
  deleteInside,
  infoOf,
  linkInside,
  makeFolderInside,
  moveInside,
} from './inside'
import { contentOf, isExactly, permissions, windows } from './look'
import {
  type ChangeRecord,
  contentBefore,
  copyBack,
  dropCopies,
  type Entry,
  readFolder,
  readRecord,
  summaryOf,
  writeRecord,
} from './record'

/** Those being finished now, by their stores. */
const finishing = new Map<string, Promise<void>>()

/**
 * Finds out what a reply changed whose process ended in the middle of it. Not
 * for one still at work, and best soon: what others change until then counts
 * as the reply's.
 */
function finishRecord(store: string): Promise<void> {
  const running = finishing.get(store) ?? finish(store).finally(() => finishing.delete(store))
  finishing.set(store, running)
  return running
}

async function finish(store: string): Promise<void> {
  const [record, folder] = await Promise.all([readRecord(store), readFolder(store)])
  const root = record?.root ?? folder?.root
  if (root === undefined || !(folder || record?.open.length)) return
  // On a disk that is not connected now, everything would seem to be gone.
  if (!infoOf(root)?.isDirectory()) return
  const empty: ChangeRecord = {
    root,
    files: [],
    made: [],
    gone: [],
    modes: [],
    others: [],
    open: [],
    partial: false,
    aside: null,
  }
  await ReplyChanges.resume(store, record ?? empty, folder)
}

/** What the record of a reply says it changed, for one whose process ended early. */
export async function savedChanges(
  store: string,
): Promise<{ changedFiles: number; partial: boolean }> {
  await finishRecord(store)
  const record = await readRecord(store)
  return record ? summaryOf(store, record) : { changedFiles: 0, partial: false }
}

export interface UndoOptions {
  /** What the folder is called that takes what is there now to the Trash. */
  name: string
  trash: (folder: string) => Promise<void>
}

/** A file to be undone, with how it is now. */
interface Item {
  path: string
  full: string
  entry: Entry
  /** `kept` stays as it is, and in the record. `done` needs nothing any more. */
  state: 'undo' | 'kept' | 'done'
  now: string | null
  /** Something is there that has to make room. */
  inTheWay: boolean
  /** Where that was put. */
  aside: string | null
}

/**
 * Puts back every file a reply changed that is still as the reply left it.
 * `folder` is the one the reply worked in; the record must be about that same
 * one. What could not be put back stays in the record, to be tried again.
 *
 * What is there now goes first, all of it, into one folder. Then nothing is in
 * the way of anything, a file can go back from where it was moved to, and
 * there is a single thing in the Trash. When a step fails, the files that
 * belong together go back to how they were. After a crash, the next try goes
 * on from what is in that folder.
 */
export async function undoChanges(
  store: string,
  folder: string,
  { name, trash }: UndoOptions,
): Promise<AgentUndoResult> {
  await finishRecord(store)
  const record = await readRecord(store)
  if (!record) return { restored: 0, skipped: [], gone: true }
  if (record.root !== folder) throw new Error('This reply worked in another folder.')

  const fullOf = (path: string): string | null => {
    const full = join(folder, ...path.split('/'))
    return isWithin(folder, full) && full !== folder ? full : null
  }
  const aside = record.aside ? join(folder, record.aside) : unused(join(folder, name))
  const asideOf = (path: string) => join(aside, ...path.split('/'))
  const move = (from: string, to: string) => {
    makeFolderInside(folder, dirname(to))
    moveInside(folder, from, to)
  }
  for (const [path, mode] of record.modes) attempt(() => chmodInside(fullOf(path) ?? '', mode))
  if (record.aside) {
    for (const [path] of record.files) {
      const full = fullOf(path)
      if (full && isThere(asideOf(path)) && !isThere(full)) attempt(() => move(asideOf(path), full))
    }
  }

  const items = new Map<string, Item>()
  const others: Item[] = []
  for (const [path, entry] of record.files) {
    const full = fullOf(path)
    const stays: Item = {
      path,
      full: '',
      entry,
      state: 'kept',
      now: null,
      inTheWay: false,
      aside: null,
    }
    // One in a folder that nobody may look into any more must not keep the rest from being undone.
    const item = full ? await itemOf(store, path, full, entry).catch(() => stays) : stays
    if (item.full) items.set(path, item)
    else others.push(item)
  }
  const groups = together(items)
  await writeRecord(store, { ...record, aside: basename(aside) })

  /** Runs a step for each group, and gives up on those where it fails. */
  const forEach = (run: (group: Item[], back: (() => void)[]) => void) => {
    for (const group of groups) {
      /** The ways back, in the order they were taken. */
      const back: (() => void)[] = []
      try {
        run(group, back)
      } catch (error) {
        console.error('A change could not be undone:', error)
        for (const undo of back.reverse()) attempt(undo)
        for (const item of group) {
          const place = item.aside
          if (place && isThere(place)) attempt(() => move(place, item.full))
          item.state = 'kept'
        }
        groups.delete(group)
      }
    }
  }
  forEach((group) => {
    for (const item of group) {
      if (!item.inTheWay) continue
      const place = unused(asideOf(item.path))
      move(item.full, place)
      item.aside = place
    }
  })
  // Folders it made go too, the innermost first, unless something else is in them.
  const made = record.made.toSorted((a, b) => b.length - a.length)
  const left = made.filter((path) => {
    const full = fullOf(path)
    if (full) attempt(() => deleteFolderInside(full), true)
    return full !== null && existsSync(full)
  })
  forEach((group, back) => {
    for (const { full, entry } of group) {
      const { before } = entry
      if (typeof before === 'string') continue
      if ('movedTo' in before) {
        const from = items.get(before.movedTo)?.aside
        if (!from) throw new Error(`${before.movedTo} is not there.`)
        move(from, full)
        back.push(() => move(full, from))
        continue
      }
      makeFolderInside(folder, dirname(full))
      if ('link' in before) linkInside(full, before.link)
      else copyBack(store, full, before)
      back.push(() => deleteInside(full))
    }
  })
  let restored = [...groups].flat().filter(({ entry }) => typeof entry.before === 'object').length
  // Those it made count as well, unless one of the others came from there.
  const sources = new Set(
    [...groups]
      .flat()
      .map(({ entry: { before } }) =>
        typeof before === 'object' && 'movedTo' in before ? before.movedTo : null,
      ),
  )
  for (const { path, entry } of [...groups].flat()) {
    if (entry.before === 'nothing' && !sources.has(path)) restored += 1
  }

  for (const [path, mode] of record.gone.toSorted(([a], [b]) => a.length - b.length)) {
    const full = fullOf(path)
    if (!full) continue
    if (!isThere(full)) attempt(() => makeFolderInside(folder, full))
    if (infoOf(full)?.isDirectory() && !windows) {
      attempt(() => chmodInside(full, mode))
    }
  }
  for (const { full, entry, state, now } of items.values()) {
    const { before, after, mode } = entry
    if (windows || state !== 'done' || typeof before !== 'object' || !('copy' in before)) continue
    const info = infoOf(full)
    // Its content was not changed, or changed back, but others may read it now.
    if (!info || now !== after || mode === before.mode || permissions(info) !== mode) continue
    attempt(() => chmodInside(full, before.mode))
    restored += 1
  }

  const kept = [...items.values(), ...others].filter(({ state }) => state === 'kept')
  const lost = [...groups].flat().filter(({ entry }) => entry.before === 'unknown')
  const skipped: [string, Entry][] = [
    ...kept.map(({ path, entry }): [string, Entry] => [path, entry]),
    ...lost.map(({ path }): [string, Entry] => [path, { before: 'unknown', after: null }]),
  ]
  // What the user saved in between was never the agent's, so it is handed over in any case.
  const waiting = record.others.filter(([path, copy]) => {
    // Where its folder was, there may be a file now.
    const places = [asideOf(path), join(aside, basename(path))]
    return !places.some((place) =>
      attempt(() => {
        const free = unused(place)
        makeFolderInside(folder, dirname(free))
        copyIn(join(store, copy), free)
      }),
    )
  })

  let replaced: AgentUndoResult['replaced']
  if (existsSync(aside)) {
    // Some disks have no Trash, such as those of other computers. Then it stays where it is.
    const trashed = await trash(aside).then(
      () => true,
      () => false,
    )
    replaced = { name: basename(aside), trashed }
  }
  if (skipped.length === 0 && waiting.length === 0)
    await rm(store, { recursive: true, force: true })
  else {
    const rest = { ...record, files: skipped, made: left, others: waiting }
    await writeRecord(store, { ...rest, gone: [], modes: [], aside: null })
    await dropCopies(store, rest)
  }
  return {
    restored,
    skipped: [...new Set([...skipped, ...waiting].map(([path]) => path))],
    ...(replaced ? { replaced } : {}),
  }
}

/** Looks at a file that is to be undone. */
async function itemOf(store: string, path: string, full: string, entry: Entry): Promise<Item> {
  const { before, after } = entry
  const info = infoOf(full)
  const there = info !== undefined && isExactly(full, info.isSymbolicLink())
  const now = there ? await contentOf(full) : null
  const was = typeof before === 'object' ? await contentBefore(store, before) : null
  const state = (): Item['state'] => {
    if (before !== 'unknown' && now === was) return 'done' // it is as it was
    // Where there is nothing now, nothing is lost by putting it back.
    return now === after || (!there && before !== 'nothing') ? 'undo' : 'kept'
  }
  return {
    path,
    full,
    entry,
    state: state(),
    now,
    inTheWay: there && (now !== null || !info.isDirectory()),
    aside: null,
  }
}

/**
 * Puts the files into groups that can only be undone together: one that was
 * moved, and what was at its new place. What the user has changed since, or
 * has no copy, keeps the rest of its group as it is.
 */
function together(items: Map<string, Item>): Set<Item[]> {
  const moves = [...items.values()].flatMap((item) => {
    const { before } = item.entry
    if (item.state === 'done' || typeof before !== 'object' || !('movedTo' in before)) return []
    const source = items.get(before.movedTo)
    return [{ item, source: source?.now === before.content ? source : null }]
  })
  const needed = new Set(moves.map(({ source }) => source))
  for (const item of items.values()) {
    if (item.entry.before === 'unknown' && !needed.has(item)) item.state = 'kept'
  }
  for (let again = true; again; ) {
    again = false
    for (const { item, source } of moves) {
      const stuck = source?.state !== 'undo' || item.state === 'kept'
      for (const each of stuck ? [item, source] : []) {
        if (each?.state !== 'undo') continue
        each.state = 'kept'
        again = true
      }
    }
  }
  const groupOf = new Map<Item, Item[]>()
  for (const item of items.values()) if (item.state === 'undo') groupOf.set(item, [item])
  for (const { item, source } of moves) {
    const [own, its] = [groupOf.get(item), source ? groupOf.get(source) : undefined]
    if (!own || !its || own === its) continue
    const [large, small] = own.length > its.length ? [own, its] : [its, own]
    large.push(...small)
    for (const each of small) groupOf.set(each, large)
  }
  return new Set(groupOf.values())
}

/** Does something that is not worth giving up for when it fails, and says whether it went well. */
function attempt(run: () => unknown, quietly = false): boolean {
  try {
    run()
    return true
  } catch (error) {
    if (!quietly) console.error('A part of a change could not be undone:', error)
    return false
  }
}

const isThere = (full: string): boolean => infoOf(full) !== undefined

/** The path, or one like it, where nothing is yet. */
function unused(full: string): string {
  let free = full
  for (let count = 2; isThere(free); count += 1) free = `${full} ${count}`
  return free
}
