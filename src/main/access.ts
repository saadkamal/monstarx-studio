/**
 * The folders the user has chosen.
 *
 * The interface renders model output, so it is treated as untrusted: it may
 * only ask the app core to read or run paths that came from a system file
 * picker or from the saved list of recent models, never an arbitrary path.
 */

import { resolve } from 'node:path'

export class PickedPaths {
  private readonly paths = new Set<string>()

  allow(path: string): void {
    this.paths.add(resolve(path))
  }

  /** Returns the path when the user picked it, and throws otherwise. */
  require(path: unknown): string {
    if (typeof path !== 'string' || !this.paths.has(resolve(path))) {
      throw new Error('That folder was not chosen in this app.')
    }
    return resolve(path)
  }
}
