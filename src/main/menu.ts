/** The application menu. Its own commands are forwarded to the interface. */

import { ABOUT } from '@shared/about'
import type { MenuCommand } from '@shared/types'
import { app, Menu, type MenuItemConstructorOptions, shell } from 'electron'

export function installMenu(send: (command: MenuCommand) => void): void {
  const isMac = process.platform === 'darwin'
  const settingsItem: MenuItemConstructorOptions = {
    label: 'Settings…',
    accelerator: 'CmdOrCtrl+,',
    click: () => send('open-settings'),
  }

  const aboutItem: MenuItemConstructorOptions = {
    label: 'About MonstarX Studio',
    click: () => send('open-about'),
  }

  const template: MenuItemConstructorOptions[] = [
    ...(isMac
      ? [
          {
            label: app.name,
            submenu: [
              aboutItem,
              { type: 'separator' },
              settingsItem,
              { type: 'separator' },
              { role: 'services' },
              { type: 'separator' },
              { role: 'hide' },
              { role: 'hideOthers' },
              { role: 'unhide' },
              { type: 'separator' },
              { role: 'quit' },
            ],
          } satisfies MenuItemConstructorOptions,
        ]
      : []),
    {
      label: 'File',
      submenu: [
        { label: 'New Chat', accelerator: 'CmdOrCtrl+N', click: () => send('new-chat') },
        { label: 'Open Model…', accelerator: 'CmdOrCtrl+O', click: () => send('open-model') },
        { type: 'separator' },
        ...(isMac ? [] : [settingsItem, { type: 'separator' } as const]),
        isMac ? { role: 'close' } : { role: 'quit' },
      ],
    },
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        {
          label: 'Toggle Sidebar',
          accelerator: 'CmdOrCtrl+B',
          click: () => send('toggle-sidebar'),
        },
        {
          label: 'Toggle Model Panel',
          accelerator: 'CmdOrCtrl+Shift+B',
          click: () => send('toggle-model-panel'),
        },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
        ...(app.isPackaged
          ? []
          : [
              { type: 'separator' } as const,
              { role: 'reload' } as const,
              { role: 'toggleDevTools' } as const,
            ]),
      ],
    },
    { role: 'windowMenu' },
    {
      role: 'help',
      submenu: [
        ...(isMac ? [] : [aboutItem]),
        { label: 'Disclaimer', click: () => send('open-disclaimer') },
        { type: 'separator' },
        {
          label: 'MonstarX Studio on GitHub',
          click: () => void shell.openExternal(ABOUT.projectUrl),
        },
        { label: 'Report a Problem', click: () => void shell.openExternal(ABOUT.issuesUrl) },
      ],
    },
  ]
  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}
