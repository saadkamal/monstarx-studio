/** Where the app keeps its data and finds its bundled files. */

import { join } from 'node:path'
import { app } from 'electron'

/** Scripts that run inside an engine's Python environment. */
function engineScript(name: string): string {
  return app.isPackaged
    ? join(process.resourcesPath, 'engine', name)
    : join(app.getAppPath(), 'resources', 'engine', name)
}

export const paths = {
  settingsFile: () => join(app.getPath('userData'), 'settings.json'),
  chatsFolder: () => join(app.getPath('userData'), 'chats'),
  /** Tools, Python and engine environments the app installs. */
  engineFolder: () => join(app.getPath('userData'), 'engine'),
  serverScript: () => engineScript('mlx_server.py'),
  probeScript: () => engineScript('probe.py'),
  /** The app icon as an image file. A packaged app carries its icon in the bundle instead. */
  developmentIcon: () => join(app.getAppPath(), 'build', 'icon.png'),
  preloadScript: () => join(__dirname, '../preload/index.js'),
  rendererFile: () => join(__dirname, '../renderer/index.html'),
}
