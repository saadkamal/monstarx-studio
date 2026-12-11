/**
 * Access to the files and folders the user picks, kept across launches in a
 * copy from the Mac App Store.
 *
 * That copy runs in Apple's sandbox, which lets it open what the user chose
 * in an Open dialog only until it quits. A security-scoped bookmark, saved
 * with the choice, opens the way again at the next launch. Other copies need
 * none of this, and for them every method does nothing.
 */

import { readdir } from 'node:fs/promises'
import { dirname, resolve, sep } from 'node:path'
import { app } from 'electron'
import { asRecord, readJsonFile, writeJsonFile } from './files'

export class Bookmarks {
  /** Bookmarks by the path they reach. */
  private readonly saved = new Map<string, string>()

  constructor(
    private readonly file: string,
    private readonly sandboxed: boolean = process.mas === true,
  ) {}

  /**
   * Opens the way to the bookmarked paths the app still uses, and forgets the
   * rest. Call before anything reads a path from Settings.
   */
  async open(inUse: readonly string[]): Promise<void> {
    if (!this.sandboxed) return
    const record = asRecord(await readJsonFile(this.file))
    const used = inUse.map((path) => resolve(path))
    let forgot = false
    for (const [path, bookmark] of Object.entries(record)) {
      if (typeof bookmark !== 'string') continue
      if (!used.some((other) => reaches(path, other))) {
        forgot = true
        continue
      }
      this.saved.set(path, bookmark)
      try {
        // Kept open for as long as the app runs.
        app.startAccessingSecurityScopedResource(bookmark)
      } catch {
        // Moved or deleted since: the path shows as missing, as anywhere else.
      }
    }
    if (forgot) await this.write()
  }

  /** Remembers a path the user just picked, with the bookmark the Open dialog made for it. */
  async keep(path: string, bookmark: string | undefined): Promise<void> {
    if (!this.sandboxed || !bookmark) return
    this.saved.set(resolve(path), bookmark)
    await this.write()
  }

  /**
   * Whether the app can see the other files in a picked file's folder. In
   * the sandbox, picking one file opens the way to that file alone.
   */
  async seesFolderOf(file: string): Promise<boolean> {
    if (!this.sandboxed) return true
    try {
      await readdir(dirname(file))
      return true
    } catch {
      return false
    }
  }

  private async write(): Promise<void> {
    await writeJsonFile(this.file, Object.fromEntries(this.saved))
  }
}

/** Whether a bookmark for `bookmarked` opens the way to `path`: the same path, or a folder above it. */
function reaches(bookmarked: string, path: string): boolean {
  return (
    path === bookmarked || path.startsWith(bookmarked.endsWith(sep) ? bookmarked : bookmarked + sep)
  )
}
