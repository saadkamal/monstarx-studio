/**
 * Opening the app when the user logs in.
 *
 * The system keeps this setting, not the settings file: on a Mac it is a
 * login item (System Settings › General › Login Items), on Windows a startup
 * entry, and the user can change it there too. So it is read from the system
 * each time, never remembered.
 */

import type { LoginItemState } from '@shared/types'
import { app, shell } from 'electron'

/** Added to the command line on Windows, where the system says nothing about how the app started. */
const OPENED_AT_LOGIN = '--opened-at-login'

/** The login item's pane of System Settings, on macOS 13 and later. */
const LOGIN_ITEMS_PANE = 'x-apple.systempreferences:com.apple.LoginItems-Settings.extension'

/**
 * Whether opening at login can be set from this copy of the app. Run from
 * source, the item would open Electron itself rather than the app.
 */
function available(): boolean {
  return app.isPackaged && (process.platform === 'darwin' || process.platform === 'win32')
}

/** The same arguments must be given when reading the setting as when writing it. */
function itemOptions(): { args?: string[] } {
  return process.platform === 'win32' ? { args: [OPENED_AT_LOGIN] } : {}
}

export function loginItemState(): LoginItemState {
  if (!available()) return { available: false, enabled: false, needsApproval: false }
  const item = app.getLoginItemSettings(itemOptions())
  return {
    available: true,
    enabled: item.openAtLogin,
    needsApproval: process.platform === 'darwin' && item.status === 'requires-approval',
  }
}

export function setOpenAtLogin(enabled: boolean): LoginItemState {
  if (available()) app.setLoginItemSettings({ openAtLogin: enabled, ...itemOptions() })
  return loginItemState()
}

/** Whether the system opened the app as the user logged in, rather than the user opening it. */
export function wasOpenedAtLogin(): boolean {
  // The end-to-end test starts the app as the system would at login.
  if (process.env.MONSTARX_STUDIO_E2E_AT_LOGIN) return true
  if (process.platform === 'darwin') return app.getLoginItemSettings().wasOpenedAtLogin
  return process.argv.includes(OPENED_AT_LOGIN)
}

/** Opens the place in System Settings where a login item is allowed. */
export function openLoginItemsSettings(): void {
  if (process.platform === 'darwin') void shell.openExternal(LOGIN_ITEMS_PANE)
}
