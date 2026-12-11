/**
 * Makes every file in the Mac App Store copy readable by everyone, before it is
 * signed. The store's installer puts the app on a Mac as root, so a file only its
 * owner could read, such as one made with a strict umask, would be unreadable to
 * the person running the app, and App Store Connect refuses such a package
 * (ITMS-90255). Run by electron-builder after packing; see electron-builder.mas.yml.
 */

import { execFileSync } from 'node:child_process'
import { join } from 'node:path'

export default async function readable(context) {
  if (context.electronPlatformName !== 'mas') return
  const app = join(context.appOutDir, `${context.packager.appInfo.productFilename}.app`)
  // Read for all, and search for all where someone may already execute: folders and programs.
  execFileSync('chmod', ['-R', 'a+rX', app])
}
