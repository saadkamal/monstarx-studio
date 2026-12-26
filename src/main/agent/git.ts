/**
 * What Git has in and around the agent's folder that starts programs.
 *
 * Git runs what its settings and hooks name, by itself, whenever the user
 * works with the repository. Something the agent put there would run later,
 * outside its sandbox and unseen.
 */

import { existsSync, lstatSync, readFileSync, realpathSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, resolve, sep } from 'node:path'

/**
 * The repository a Git worktree belongs to, which is outside its folder. Git
 * needs it for anything at all.
 *
 * The worktree's own `.git` file says where it is, and a folder from a
 * stranger could name any place there. So it only counts when that place is
 * Git's record of a worktree and names this folder in turn.
 */
export function gitFolderElsewhere(folder: string): string | null {
  try {
    const pointer = /^gitdir: (.+)$/m.exec(readFileSync(join(folder, '.git'), 'utf8'))?.[1]?.trim()
    if (!pointer) return null
    const record = realpathSync.native(resolve(folder, pointer))
    const back = readFileSync(join(record, 'gitdir'), 'utf8').trim()
    const named = isAbsolute(back) ? back : resolve(record, back)
    if (realpathSync.native(named) !== realpathSync.native(join(folder, '.git'))) return null
    const common = resolve(record, readFileSync(join(record, 'commondir'), 'utf8').trim())
    const repository = realpathSync.native(common)
    // The record must be in that repository, or the folder could have brought its own.
    if (dirname(dirname(record)) !== repository) return null
    return existsSync(join(repository, 'HEAD')) && existsSync(join(repository, 'objects'))
      ? repository
      : null
  } catch {
    return null // not a worktree, or a repository of its own
  }
}

/**
 * Where a repository has its hooks when they are not in `.git`, as many
 * projects do to share them. `worktree` is the folder with `.git` in it.
 */
export function hooksFolders(worktree: string, home = homedir()): string[] {
  const git = join(worktree, '.git')
  const own = lstatSync(git, { throwIfNoEntry: false })?.isDirectory()
    ? git
    : gitFolderElsewhere(worktree)
  if (!own) return []
  const settings = [
    join(home, '.config', 'git', 'config'),
    join(home, '.gitconfig'),
    join(own, 'config'),
    join(own, 'config.worktree'),
  ]
  const found = settings.flatMap(hooksPath).map((path) => {
    const full = path.startsWith('~/') ? join(home, path.slice(2)) : resolve(worktree, path)
    // Husky's hooks there only start those of the same name beside this folder.
    return /[\\/]_$/.test(full) ? dirname(full) : full
  })
  return [...new Set(found)]
}

/** The hooks folders a file of settings names. */
function hooksPath(file: string): string[] {
  let text: string
  try {
    text = readFileSync(file, 'utf8')
  } catch {
    return []
  }
  let section = ''
  return text.split('\n').flatMap((line) => {
    const [, name, rest = line] = /^\s*\[\s*([^\]]*?)\s*\](.*)$/.exec(line) ?? []
    if (name !== undefined) section = name.toLowerCase()
    const value = /^\s*hookspath\s*=\s*("[^"]*"|[^#;]*)/i.exec(rest)?.[1]
    const path = value?.replaceAll('"', '').replace(/\\\\/g, '\\').trim()
    return section === 'core' && path ? [path] : []
  })
}

/** The folder with the `.git` that `folder` belongs to, or null when it is in no repository. */
export function worktreeOf(folder: string): string | null {
  for (let at = folder; ; at = dirname(at)) {
    if (existsSync(join(at, '.git'))) return at
    if (at === dirname(at)) return null
  }
}

/** Whether Git would run this file by itself, as one of a repository's hooks. */
export function isHook(full: string, home = homedir()): boolean {
  const worktree = worktreeOf(dirname(full))
  if (!worktree) return false
  const plain = (path: string) => path.normalize().toLowerCase()
  return hooksFolders(worktree, home).some(
    (folder) => folder !== worktree && plain(full).startsWith(plain(join(folder, sep))),
  )
}

/**
 * Whether Git may take this folder for a repository, though it is not called
 * `.git`, as with those on servers. It does so with any that has a file called
 * HEAD and a few others in it.
 */
export function mayBeRepository(folder: string): boolean {
  const head = lstatSync(join(folder, 'HEAD'), { throwIfNoEntry: false })
  return head !== undefined && !head.isDirectory()
}

/** What Git keeps in a repository, by its name in small letters. */
export const GIT_NAMES =
  /^(head|config|config\.worktree|commondir|hooks|index|info|logs|modules|objects|packed-refs|rebase-merge|refs|worktrees)(\.lock)?$/
