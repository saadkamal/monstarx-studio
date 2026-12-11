/** The app's one window, with the web content locked down. */

import { BrowserWindow, nativeTheme, shell, type TitleBarOverlayOptions } from 'electron'
import { paths } from './paths'

const isMac = process.platform === 'darwin'
const isWindows = process.platform === 'win32'

/** Height of the custom title bar; the interface draws its top bar to match. */
const TITLE_BAR_HEIGHT = 48

/**
 * The Windows caption buttons, drawn over the window's corner: no background
 * of their own, and symbols in the interface's ink colour for the theme.
 */
function captionButtons(): TitleBarOverlayOptions {
  return {
    color: '#00000000',
    symbolColor: nativeTheme.shouldUseDarkColors ? '#f2f2f0' : '#20211f',
    height: TITLE_BAR_HEIGHT,
  }
}

export function createMainWindow(): BrowserWindow {
  const window = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 760,
    minHeight: 520,
    show: false,
    // The interface draws its own title bar and keeps the native window buttons.
    titleBarStyle: isMac ? 'hiddenInset' : 'hidden',
    ...(isMac
      ? {
          trafficLightPosition: { x: 18, y: 17 },
          // The sidebar lets the desktop show through, as native Mac sidebars do.
          vibrancy: 'sidebar' as const,
          visualEffectState: 'followWindow' as const,
          backgroundColor: '#00000000',
        }
      : {}),
    ...(isWindows ? { titleBarOverlay: captionButtons() } : {}),
    webPreferences: {
      preload: paths.preloadScript(),
      // The interface runs sandboxed, without Node, and reaches the app core
      // only through the preload bridge.
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  window.once('ready-to-show', () => window.show())

  if (isWindows) {
    // The buttons follow the theme as Settings or the system change it.
    const recolor = () => window.setTitleBarOverlay(captionButtons())
    nativeTheme.on('updated', recolor)
    window.once('closed', () => nativeTheme.off('updated', recolor))
  }

  // Links in replies open in the browser; the window itself never navigates.
  window.webContents.setWindowOpenHandler(({ url }) => {
    openInBrowser(url)
    return { action: 'deny' }
  })
  window.webContents.on('will-navigate', (event, url) => {
    if (url === window.webContents.getURL()) return
    event.preventDefault()
    openInBrowser(url)
  })

  const devServer = process.env.ELECTRON_RENDERER_URL
  if (devServer) void window.loadURL(devServer)
  else void window.loadFile(paths.rendererFile())
  return window
}

function openInBrowser(url: string): void {
  try {
    const { protocol } = new URL(url)
    if (protocol === 'https:' || protocol === 'http:') void shell.openExternal(url)
  } catch {
    // Not a URL; nothing to open.
  }
}
