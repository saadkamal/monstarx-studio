/** Where the app keeps its data and finds its bundled files. */

import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { app } from 'electron'

/** Files that ship beside the app archive, from `resources` in the repository. */
function resource(folder: string, name: string): string {
  return app.isPackaged
    ? join(process.resourcesPath, folder, name)
    : join(app.getAppPath(), 'resources', folder, name)
}

export const paths = {
  settingsFile: () => join(app.getPath('userData'), 'settings.json'),
  openRouterKey: () => join(app.getPath('userData'), 'openrouter-key.json'),
  chatsFolder: () => join(app.getPath('userData'), 'chats'),
  /** What the user picked, kept reachable across launches in the Mac App Store's sandbox. */
  bookmarksFile: () => join(app.getPath('userData'), 'bookmarks.json'),
  /** Access keys for sharing and for servers elsewhere, encrypted with the keychain. */
  accessKeysFile: () => join(app.getPath('userData'), 'access-keys.json'),
  /** Tools, Python and engine environments the app installs. */
  engineFolder: () => join(app.getPath('userData'), 'engine'),
  /** Where downloaded models go unless Settings name another folder. */
  defaultModelsFolder: () => join(app.getPath('home'), 'Models'),
  serverScript: () => resource('engine', 'mlx_server.py'),
  probeScript: () => resource('engine', 'probe.py'),
  /**
   * Microsoft's C++ runtime, which llama.cpp's Windows builds need beside
   * them; packaged Windows builds carry it (scripts/vc-runtime.mjs).
   */
  windowsRuntime: () => (app.isPackaged ? join(process.resourcesPath, 'vcruntime') : null),
  /**
   * The llama.cpp build the Microsoft Store package ships with, as a store
   * app may not download one: its `llama-server`, beside the app's
   * resources. Null in any other build. See scripts/bundle-llama.mjs.
   */
  bundledLlama: (): string | null => {
    if (!app.isPackaged) return process.env.MONSTARX_STUDIO_BUNDLED_LLAMA ?? null
    const server = join(process.resourcesPath, 'llama', 'llama-server.exe')
    return existsSync(server) ? server : null
  },
  /**
   * The Python with the MLX engine that the Mac App Store copy ships with, as
   * a store app may not download one. Null in any other build. See
   * scripts/bundle-mlx.mjs.
   */
  bundledPython: (): string | null => {
    if (!app.isPackaged) return process.env.MONSTARX_STUDIO_BUNDLED_PYTHON ?? null
    const python = join(process.resourcesPath, 'python', 'bin', 'python3')
    return existsSync(python) ? python : null
  },
  /** An image for the icon in the menu bar; see scripts/tray-icons.mjs. */
  trayIcon: (name: string) => resource('tray', name),
  /** The app icon as an image file. A packaged app carries its icon in the bundle instead. */
  developmentIcon: () => join(app.getAppPath(), 'build', 'icon.png'),
  preloadScript: () => join(__dirname, '../preload/index.js'),
  rendererFile: () => join(__dirname, '../renderer/index.html'),
}
