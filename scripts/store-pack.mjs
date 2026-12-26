/**
 * Finishes a store's copy before it is signed. Run by electron-builder after
 * packing; see electron-builder.mas.yml and electron-builder.msstore.yml.
 *
 * The stores do not let an app run the commands an agent needs, so agents are
 * off in their copies and what they run on is left out.
 *
 * In the Mac App Store copy every file is made readable by everyone. The
 * store's installer puts the app on a Mac as root, so a file only its owner
 * could read, such as one made with a strict umask, would be unreadable to the
 * person running the app, and App Store Connect refuses such a package
 * (ITMS-90255).
 */

import { execFileSync } from 'node:child_process'
import { rm } from 'node:fs/promises'
import { join } from 'node:path'

export default async function finish(context) {
  const { appOutDir, electronPlatformName, packager } = context
  const app = join(appOutDir, `${packager.appInfo.productFilename}.app`)
  const resources =
    electronPlatformName === 'win32'
      ? join(appOutDir, 'resources')
      : join(app, 'Contents', 'Resources')
  await rm(join(resources, 'agent'), { recursive: true })
  if (electronPlatformName !== 'mas') return
  // Read for all, and search for all where someone may already execute: folders and programs.
  execFileSync('chmod', ['-R', 'a+rX', app])
}
