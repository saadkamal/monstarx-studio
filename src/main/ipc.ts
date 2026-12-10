/** Typed registration of IPC handlers; see `@shared/ipc` for the contract. */

import type { IpcArgs, IpcCall, IpcEvent, IpcEvents, IpcResult } from '@shared/ipc'
import { type BrowserWindow, ipcMain } from 'electron'

export type IpcHandlers = {
  [C in IpcCall]: (...args: IpcArgs<C>) => IpcResult<C> | Promise<IpcResult<C>>
}

/**
 * Registers one handler per channel. Calls are only answered for the main
 * frame of the app's own window, never for a frame that navigated elsewhere.
 */
export function registerIpcHandlers(
  handlers: IpcHandlers,
  getWindow: () => BrowserWindow | null,
): void {
  for (const channel of Object.keys(handlers) as IpcCall[]) {
    const handler = handlers[channel] as (...args: unknown[]) => unknown
    ipcMain.handle(channel, (event, ...args: unknown[]) => {
      const window = getWindow()
      if (!window || event.senderFrame !== window.webContents.mainFrame) {
        throw new Error(`Refused "${channel}" from an unknown sender.`)
      }
      return handler(...args)
    })
  }
}

/** Pushes an event to the interface, if its window is open. */
export function sendToWindow<E extends IpcEvent>(
  window: BrowserWindow | null,
  channel: E,
  payload: IpcEvents[E],
): void {
  if (window && !window.isDestroyed()) window.webContents.send(channel, payload)
}
