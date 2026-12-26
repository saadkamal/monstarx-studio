/**
 * The folders the agent may work in.
 *
 * The interface shows model output and is treated as untrusted, so it can
 * only name folders the user picked in the system's dialog, or that the app
 * made for them. The list is kept, as chats go on in the same folder later.
 */

import { existsSync, realpathSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join, parse, resolve } from 'node:path'
import { t } from '@shared/i18n'
import { asNumber, asRecord, isDirectory, readJsonFile, writeJsonFile } from '../files'
import { isWithin } from './guard'

const MAX_REMEMBERED = 200
/** What the menu offers. */
const MAX_RECENT = 6

export interface FoldersOptions {
  file: string
  /** Where folders for chats without one of their own are made. */
  home: string
  /** The app's own data, which the agent must not be able to change. */
  appData: string
}

export class AgentFolders {
  /** When each was last used and which folder it really is, by its path. */
  private known = new Map<string, { usedAt: number; real: string }>()
  private writes: Promise<void> = Promise.resolve()

  constructor(private readonly options: FoldersOptions) {}

  async load(): Promise<void> {
    const saved = asRecord(await readJsonFile(this.options.file)).folders
    if (!Array.isArray(saved)) return
    for (const entry of saved) {
      const { path, real, usedAt } = asRecord(entry)
      if (typeof path !== 'string' || typeof real !== 'string') continue
      this.known.set(resolve(path), { real, usedAt: asNumber(usedAt) ?? 0 })
    }
  }

  /** Those still there, the most recently used first. */
  recent(): string[] {
    return [...this.known]
      .sort(([, a], [, b]) => b.usedAt - a.usedAt)
      .map(([path]) => path)
      .filter((path) => existsSync(path))
      .slice(0, MAX_RECENT)
  }

  /** Remembers a folder the user picked. Throws when an agent should not have all of it. */
  allow(path: string): string {
    const folder = resolve(path)
    if (this.tooWide(folder)) throw new Error(t('agent.error.folderTooWide'))
    this.used(folder, realpathSync.native(folder))
    return folder
  }

  /** The folder, when it is one of those the user picked and is still there. */
  async require(path: unknown): Promise<string> {
    const folder = typeof path === 'string' ? resolve(path) : ''
    const known = this.known.get(folder)
    if (!known) throw new Error(t('access.error.notChosen'))
    if (!(await isDirectory(folder))) {
      throw new Error(t('agent.error.folderGone', { folder }))
    }
    // It may have been replaced by a link to another folder since, which the user did not pick.
    if (realpathSync.native(folder) !== known.real) throw new Error(t('access.error.notChosen'))
    if (this.tooWide(folder)) throw new Error(t('agent.error.folderTooWide'))
    this.used(folder, known.real)
    return folder
  }

  /** Makes an empty folder, named after today. */
  async create(now = new Date()): Promise<string> {
    const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
      .map((part) => String(part).padStart(2, '0'))
      .join('-')
    for (let count = 1; ; count += 1) {
      const folder = join(this.options.home, count === 1 ? day : `${day} ${count}`)
      if (existsSync(folder)) continue
      await mkdir(folder, { recursive: true })
      return this.allow(folder)
    }
  }

  /** Resolves once every change is on disk. */
  flush(): Promise<void> {
    return this.writes
  }

  /**
   * The home folder and those around it hold everything the user has, keys
   * and passwords included; the system's folders and the app's own data are
   * not for working in.
   */
  private tooWide(folder: string): boolean {
    let real = folder
    try {
      real = realpathSync.native(folder)
    } catch {
      return false // not there, which is found out elsewhere
    }
    const home = realpathSync.native(homedir())
    const own = existsSync(this.options.appData)
      ? realpathSync.native(this.options.appData)
      : this.options.appData
    if (real === parse(real).root || dirname(real) === real) return true
    if (isWithin(real, home) || isWithin(real, own) || isWithin(own, real)) return true
    if (process.platform === 'darwin' && isWithin(join(home, 'Library'), real)) {
      // iCloud Drive and other online drives are in there too, and are the user's own.
      const drives = ['Mobile Documents', 'CloudStorage'].map((name) => join(home, 'Library', name))
      if (!drives.some((drive) => isWithin(drive, real) && drive !== real)) return true
    }
    return [...SYSTEM_FOLDERS, ...KEY_FOLDERS.map((name) => join(home, name))].some((each) =>
      isWithin(each, real),
    )
  }

  private used(folder: string, real: string): void {
    this.known.set(folder, { real, usedAt: Date.now() })
    const folders = [...this.known]
      .sort(([, a], [, b]) => b.usedAt - a.usedAt)
      .slice(0, MAX_REMEMBERED)
      .map(([path, known]) => ({ path, ...known }))
    this.writes = this.writes
      .then(() => writeJsonFile(this.options.file, { folders }))
      .catch((error) => console.error('The agent’s folders could not be saved:', error))
  }
}

const SYSTEM_FOLDERS =
  process.platform === 'win32'
    ? [
        process.env.SystemRoot ?? 'C:\\Windows',
        process.env.ProgramFiles ?? 'C:\\Program Files',
        process.env['ProgramFiles(x86)'] ?? 'C:\\Program Files (x86)',
      ]
    : ['/System', '/Library', '/usr', '/bin', '/sbin', '/private/etc', '/etc']

/** Folders in the home folder that hold keys and passwords. */
const KEY_FOLDERS = ['.ssh', '.gnupg', '.aws', '.kube', '.docker', '.config']
