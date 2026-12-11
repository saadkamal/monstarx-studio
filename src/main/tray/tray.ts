/**
 * The app's icon in the menu bar (the system tray on Windows), shown while
 * "Show in the menu bar" is on in Settings. Its menu is rebuilt from the
 * app's state whenever that changes, but never while it is open: a menu that
 * changed under the pointer would be hard to use.
 */

import { Menu, type MenuItemConstructorOptions, type NativeImage, Tray } from 'electron'
import {
  type TrayAction,
  type TrayItem,
  type TrayStatus,
  trayIconState,
  trayItems,
  trayToolTip,
} from './items'

export interface MenuBarIconOptions {
  status: () => TrayStatus
  act: (action: TrayAction) => void
  image: (state: 'ready' | 'idle') => NativeImage
}

export class MenuBarIcon {
  private tray: Tray | null = null
  private menuOpen = false
  private pending = false
  /** What the icon shows now, so an unchanged menu is not rebuilt. */
  private shown = ''

  constructor(private readonly options: MenuBarIconOptions) {}

  /** Shows or removes the icon. */
  setVisible(visible: boolean): void {
    if (visible && !this.tray) {
      this.tray = new Tray(this.options.image(trayIconState(this.options.status())))
      // On Windows a click opens the window and a right-click the menu, as tray icons do there.
      if (process.platform === 'win32') {
        this.tray.on('click', () => this.options.act({ type: 'open' }))
      }
      this.shown = ''
      this.render()
    } else if (!visible && this.tray) {
      this.tray.destroy()
      this.tray = null
      this.menuOpen = false
    }
  }

  /** Brings the icon and its menu up to date. Changes that arrive together rebuild it once. */
  refresh(): void {
    if (!this.tray || this.pending) return
    this.pending = true
    setImmediate(() => {
      this.pending = false
      if (!this.menuOpen) this.render()
    })
  }

  private render(): void {
    const tray = this.tray
    if (!tray) return
    const status = this.options.status()
    const items = trayItems(status)
    const iconState = trayIconState(status)
    const toolTip = trayToolTip(status)
    const shown = JSON.stringify({ iconState, toolTip, items })
    if (shown === this.shown) return
    this.shown = shown

    tray.setImage(this.options.image(iconState))
    tray.setToolTip(toolTip)
    const menu = Menu.buildFromTemplate(items.map((item) => this.toMenuItem(item)))
    menu.on('menu-will-show', () => {
      this.menuOpen = true
    })
    menu.on('menu-will-close', () => {
      this.menuOpen = false
      // Whatever changed while it was open shows the next time it opens.
      this.refresh()
    })
    tray.setContextMenu(menu)
  }

  private toMenuItem(item: TrayItem): MenuItemConstructorOptions {
    switch (item.type) {
      case 'separator':
        return { type: 'separator' }
      case 'status':
        return { label: menuLabel(item.label), enabled: false }
      case 'command': {
        const click = () => {
          // A check box ticks itself when clicked; rebuild so it shows the app's state instead.
          this.shown = ''
          this.options.act(item.action)
          this.refresh()
        }
        return item.checked === undefined
          ? { label: menuLabel(item.label), click }
          : { type: 'checkbox', label: menuLabel(item.label), checked: item.checked, click }
      }
      case 'submenu':
        return {
          label: menuLabel(item.label),
          submenu: item.items.map((child) => this.toMenuItem(child)),
        }
    }
  }
}

/** Windows reads `&` in a menu label as a keyboard shortcut marker; a model name may contain one. */
function menuLabel(text: string): string {
  return process.platform === 'win32' ? text.replaceAll('&', '&&') : text
}
