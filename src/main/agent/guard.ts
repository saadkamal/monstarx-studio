/**
 * Keeps the agent's file tools inside the folder the user chose.
 *
 * Every path the model names comes through here. Links are followed before
 * the check, so a link inside the folder cannot lead a tool out of it.
 */

import { readdirSync, realpathSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { GIT_NAMES, mayBeRepository } from './git'
import { infoOf } from './inside'

/** A path the agent may not use, in words for the model. */
export class PathError extends Error {}

/** Whether `path` is `folder` or in it. Both must be resolved already. */
export function isWithin(folder: string, path: string): boolean {
  const between = relative(folder, path)
  return (
    between === '' || (!isAbsolute(between) && between !== '..' && !between.startsWith(`..${sep}`))
  )
}

/**
 * A name as this system takes it: Windows drops dots and spaces at the end,
 * and what follows a colon, and most disks do not tell capitals apart.
 */
function plainName(name: string): string {
  const kept = process.platform === 'win32' ? name.replace(/:.*$/, '').replace(/[. ]+$/, '') : name
  return kept.toLowerCase()
}

/** Models write a plain space or quote where a file's name has a special one, as screenshots do. */
const plainly = (name: string) =>
  name
    .normalize('NFC')
    .replace(/[\u00A0\u2000-\u200A\u202F\u205F\u3000]/g, ' ')
    .replace(/[\u2018\u2019]/g, "'")

export class FolderGuard {
  /** The chosen folder, with links resolved. */
  readonly root: string

  /** `readable` are further folders it may read, such as the full output of its own commands. */
  constructor(
    folder: string,
    private readonly readable: string[] = [],
  ) {
    this.root = realpathSync.native(folder)
    if (!statSync(this.root).isDirectory()) throw new PathError(`"${folder}" is not a folder.`)
  }

  /** The full path of something the agent may read. */
  toRead(path: string): string {
    const full = this.resolve(path)
    if (isWithin(this.root, full) || this.readable.some((folder) => isWithin(folder, full))) {
      return full
    }
    throw this.outside(path)
  }

  /** The full path of something the agent may create, change or delete. */
  toChange(path: string): string {
    return this.changeable(path, this.resolve(path))
  }

  /** The same for moving or deleting, where a link is the thing itself, not what it leads to. */
  toMove(path: string): string {
    const full = this.locate(path)
    const isLink = infoOf(full)?.isSymbolicLink()
    if (!isLink) return this.toChange(path)
    return this.changeable(path, join(this.follow(path, dirname(full)), basename(full)))
  }

  private changeable(path: string, full: string): string {
    if (!isWithin(this.root, full)) throw this.outside(path)
    if (full === this.root)
      throw new PathError('This is the chosen folder itself. Name a file in it.')
    // Git runs programs named in here, so a change would take effect later, outside the agent.
    const names = relative(this.root, full).split(sep)
    const isGit = names.some(
      (name, index) =>
        plainName(name).endsWith('.git') ||
        (GIT_NAMES.test(plainName(name)) &&
          mayBeRepository(join(this.root, ...names.slice(0, index)))),
    )
    if (isGit) {
      throw new PathError(
        `"${path}" belongs to Git itself, which you may not change. Use git commands.`,
      )
    }
    // What follows a colon names a hidden part of a file or folder there.
    if (process.platform === 'win32' && names.some((name) => name.includes(':'))) {
      throw new PathError(`"${path}" is not a name Windows allows.`)
    }
    return full
  }

  /**
   * Refuses a name for a file that would make a repository of its folder. Git
   * takes any with a file called HEAD and two folders in it for one, wherever
   * it is, and starts what the settings there say.
   */
  checkName(full: string): void {
    if (plainName(basename(full)) !== 'head') return
    throw new PathError(`"${this.show(full)}": Git uses files with this name. Choose another one.`)
  }

  /** A path as shown to the user and the model: relative to the folder, with forward slashes. */
  show(full: string): string {
    if (!isWithin(this.root, full)) return full
    return relative(this.root, full).split(sep).join('/') || '.'
  }

  /** Resolves a path as the model wrote it, following every link on the way. */
  private resolve(path: string): string {
    return this.follow(path, this.locate(path))
  }

  /** The full path, with its links left as they are. */
  private locate(path: string): string {
    let given = path.trim()
    if (given === '~' || given.startsWith('~/')) given = join(homedir(), given.slice(1))
    // Models sometimes leave out the slash that a full path starts with.
    else if (sep === '/' && isWithin(this.root, `/${given}`)) given = `/${given}`
    const full = resolve(this.root, given)
    // Merely looking at a path on another computer signs in there, so this is refused unseen.
    if (process.platform === 'win32' && full.startsWith('\\\\') && !isWithin(this.root, full)) {
      throw this.outside(path)
    }
    return this.nearest(full)
  }

  /** The path itself, or in the folder that of a file whose name only looks different. */
  private nearest(full: string): string {
    if (!isWithin(this.root, full) || infoOf(full)) return full
    const wanted = plainly(basename(full))
    try {
      const alike = readdirSync(dirname(full)).filter((name) => plainly(name) === wanted)
      return alike.length === 1 && alike[0] ? join(dirname(full), alike[0]) : full
    } catch {
      return full // its folder is not there either
    }
  }

  /** The path may not exist yet, so links are resolved in the part that does. */
  private follow(path: string, full: string): string {
    let existing = full
    for (;;) {
      const info = infoOf(existing)
      if (info) break
      const parent = dirname(existing)
      if (parent === existing) break
      existing = parent
    }
    let real: string
    try {
      real = realpathSync.native(existing)
    } catch {
      // A link to something that is not there. Writing to it would create that, wherever it is.
      throw new PathError(`"${path}" is a link that leads nowhere.`)
    }
    return existing === full ? real : join(real, relative(existing, full))
  }

  private outside(path: string): PathError {
    return new PathError(
      `"${path}" is outside the folder you may use, which is ${this.root}. For a file in that folder, give only its path inside it. If you need this one, ask the user to choose a folder that includes it.`,
    )
  }
}
