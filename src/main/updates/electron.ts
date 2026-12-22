/** The real update source: electron-updater reading the project's GitHub releases. */

import { dirname } from 'node:path'
import { ABOUT } from '@shared/about'
import { app } from 'electron'
import { autoUpdater } from 'electron-updater'
import { run } from '../engine/run'
import type { UpdateEvents, UpdateSource } from './manager'

/**
 * Serves updates from another address, for testing the update flow without
 * publishing a release. It must hold what a release holds: `latest-mac.yml`
 * and the files it names.
 */
const TEST_FEED = process.env.MONSTARX_STUDIO_UPDATE_FEED

/**
 * The Windows build for ARM reads a file of its own. Copies for Intel and AMD
 * processors read `latest.yml`, and older ones take the first installer in it.
 */
const CHANNEL =
  process.platform === 'win32' && process.arch === 'arm64' ? { channel: 'latest-arm64' } : {}

export function createUpdateSource(installsItself: boolean): UpdateSource {
  // A build that cannot install an update should not download one either.
  autoUpdater.autoDownload = installsItself
  autoUpdater.autoInstallOnAppQuit = installsItself
  autoUpdater.setFeedURL(
    TEST_FEED
      ? { provider: 'generic', url: TEST_FEED, ...CHANNEL }
      : {
          provider: 'github',
          owner: ABOUT.repository.owner,
          repo: ABOUT.repository.name,
          ...CHANNEL,
        },
  )

  return {
    listen(events: UpdateEvents): void {
      autoUpdater.on('update-available', (info) => events.onAvailable(info.version))
      autoUpdater.on('update-not-available', () => events.onNotAvailable())
      autoUpdater.on('download-progress', (progress) => events.onProgress(progress.percent))
      autoUpdater.on('update-downloaded', (info) => events.onDownloaded(info.version))
      autoUpdater.on('error', (error) => events.onError(error))
    },
    async check(): Promise<void> {
      await autoUpdater.checkForUpdates()
    },
    install(): void {
      autoUpdater.quitAndInstall()
    },
  }
}

/**
 * Whether this build can replace itself with a downloaded update.
 *
 * macOS checks that an update is signed by the same developer as the running
 * app, so only a build signed with a Developer ID can update in place.
 */
export async function canInstallUpdates(): Promise<boolean> {
  if (!app.isPackaged) return false
  if (process.platform !== 'darwin') return true
  // …/MonstarX Studio.app/Contents/MacOS/MonstarX Studio → the .app bundle
  const bundle = dirname(dirname(dirname(app.getPath('exe'))))
  try {
    const signature = await run('codesign', ['--display', '--verbose=2', bundle])
    return /^Authority=Developer ID Application:/m.test(signature)
  } catch {
    return false // not signed at all
  }
}
