/**
 * Keeps the app up to date from its GitHub releases.
 *
 * The manager is a small state machine over an `UpdateSource`, which does the
 * network and installer work. Whether a new version installs itself depends on
 * the build: macOS only accepts an update for an app signed with a Developer
 * ID. A build without one still finds new versions and points to the download.
 */

import { t } from '@shared/i18n'
import type { AppError, UpdateState } from '@shared/types'

/** What an update source reports back. */
export interface UpdateEvents {
  onAvailable(version: string): void
  onNotAvailable(): void
  onProgress(percent: number): void
  onDownloaded(version: string): void
  onError(error: Error): void
}

/** Finds, downloads and installs updates. `electron.ts` has the real one. */
export interface UpdateSource {
  listen(events: UpdateEvents): void
  /** Looks for a newer version and, when the build can install it, downloads it. */
  check(): Promise<void>
  /** Quits the app, installs the downloaded update and starts the app again. */
  install(): void
}

export interface UpdateManagerOptions {
  /** Null when the app runs from source, where there is nothing to update. */
  source: UpdateSource | null
  /** Whether this build can replace itself with a downloaded update. */
  installsItself: boolean
  /** Opens the page where the latest version can be downloaded by hand. */
  openDownloadPage: () => void
  onState: (state: UpdateState) => void
}

export class UpdateManager {
  private state: UpdateState
  /** A check the user asked for reports its failure; a background check stays quiet. */
  private askedByUser = false

  constructor(private readonly options: UpdateManagerOptions) {
    this.state = options.source ? { phase: 'idle', checkedAt: null } : { phase: 'disabled' }
    options.source?.listen({
      onAvailable: (version) =>
        this.setState(
          options.installsItself
            ? { phase: 'downloading', version, percent: 0 }
            : { phase: 'available', version },
        ),
      onNotAvailable: () => this.setState({ phase: 'idle', checkedAt: Date.now() }),
      onProgress: (percent) => {
        if (this.state.phase !== 'downloading') return
        this.setState({ ...this.state, percent: Math.round(percent) })
      },
      onDownloaded: (version) => this.setState({ phase: 'ready', version }),
      onError: (error) => this.fail(error),
    })
  }

  getState(): UpdateState {
    return this.state
  }

  /** Looks for a new version, unless a check or a download is already under way. */
  async check(askedByUser: boolean): Promise<void> {
    const { source } = this.options
    const busy = ['checking', 'downloading', 'ready'].includes(this.state.phase)
    if (!source || busy) return
    this.askedByUser = askedByUser
    this.setState({ phase: 'checking' })
    try {
      await source.check()
    } catch (error) {
      this.fail(error instanceof Error ? error : new Error(String(error)))
    }
  }

  /** Installs a downloaded update, or opens the download page when this build cannot. */
  install(): void {
    if (this.state.phase === 'ready') this.options.source?.install()
    else if (this.state.phase === 'available' || this.state.phase === 'failed') {
      this.options.openDownloadPage()
    }
  }

  private fail(error: Error): void {
    // The source reports a failed check both by rejecting and by an event.
    if (this.state.phase !== 'checking' && this.state.phase !== 'downloading') return
    const downloading = this.state.phase === 'downloading'
    if (!downloading && !this.askedByUser) {
      // Being offline is not worth a message; the next check will try again.
      console.warn('Update check failed:', error.message)
      this.setState({ phase: 'idle', checkedAt: null })
      return
    }
    const failure: AppError = downloading
      ? {
          message: t('updates.error.installFailed.message'),
          hint: t('updates.error.installFailed.hint'),
          details: error.stack ?? error.message,
        }
      : {
          message: t('updates.error.checkFailed.message'),
          hint: t('updates.error.checkFailed.hint'),
          details: error.stack ?? error.message,
        }
    this.setState({ phase: 'failed', error: failure })
  }

  private setState(state: UpdateState): void {
    this.state = state
    this.options.onState(state)
  }
}
