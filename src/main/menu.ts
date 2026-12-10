/**
 * The application menu. Its own commands are forwarded to the interface.
 *
 * Electron names an item that has a `role` in English whatever the language,
 * so every item carries its own label. The role still supplies what the item
 * does and its shortcut.
 */

import { ABOUT } from '@shared/about'
import { t } from '@shared/i18n'
import type { MenuCommand } from '@shared/types'
import { app, Menu, type MenuItemConstructorOptions, shell } from 'electron'

/** Builds the menu in the active language. Called again when the language changes. */
export function installMenu(send: (command: MenuCommand) => void): void {
  const isMac = process.platform === 'darwin'
  const appName = { app: app.name }

  // These four sit in a different menu on a Mac than elsewhere.
  const aboutItem: MenuItemConstructorOptions = {
    label: t('menu.app.about', appName),
    click: () => send('open-about'),
  }
  const settingsItem: MenuItemConstructorOptions = {
    label: t('menu.app.settings'),
    accelerator: 'CmdOrCtrl+,',
    click: () => send('open-settings'),
  }
  const quitItem: MenuItemConstructorOptions = {
    role: 'quit',
    label: t('menu.app.quit', appName),
  }
  const closeItem: MenuItemConstructorOptions = {
    role: 'close',
    label: t('menu.file.closeWindow'),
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
              { role: 'services', label: t('menu.app.services') },
              { type: 'separator' },
              { role: 'hide', label: t('menu.app.hide', appName) },
              { role: 'hideOthers', label: t('menu.app.hideOthers') },
              { role: 'unhide', label: t('menu.app.showAll') },
              { type: 'separator' },
              quitItem,
            ],
          } satisfies MenuItemConstructorOptions,
        ]
      : []),
    {
      label: t('menu.file.title'),
      submenu: [
        {
          label: t('menu.file.newChat'),
          accelerator: 'CmdOrCtrl+N',
          click: () => send('new-chat'),
        },
        {
          label: t('menu.file.openModel'),
          accelerator: 'CmdOrCtrl+O',
          click: () => send('open-model'),
        },
        { type: 'separator' },
        ...(isMac ? [] : [settingsItem, { type: 'separator' } as const]),
        isMac ? closeItem : quitItem,
      ],
    },
    {
      label: t('menu.edit.title'),
      submenu: [
        { role: 'undo', label: t('menu.edit.undo') },
        { role: 'redo', label: t('menu.edit.redo') },
        { type: 'separator' },
        { role: 'cut', label: t('menu.edit.cut') },
        { role: 'copy', label: t('menu.edit.copy') },
        { role: 'paste', label: t('menu.edit.paste') },
        { role: 'selectAll', label: t('menu.edit.selectAll') },
      ],
    },
    {
      label: t('menu.view.title'),
      submenu: [
        {
          label: t('menu.view.toggleSidebar'),
          accelerator: 'CmdOrCtrl+B',
          click: () => send('toggle-sidebar'),
        },
        {
          label: t('menu.view.toggleModelPanel'),
          accelerator: 'CmdOrCtrl+Shift+B',
          click: () => send('toggle-model-panel'),
        },
        { type: 'separator' },
        { role: 'resetZoom', label: t('menu.view.actualSize') },
        { role: 'zoomIn', label: t('menu.view.zoomIn') },
        { role: 'zoomOut', label: t('menu.view.zoomOut') },
        { type: 'separator' },
        { role: 'togglefullscreen', label: t('menu.view.toggleFullScreen') },
        // Developer tools, present only when the app runs from source, keep Electron's English.
        ...(app.isPackaged
          ? []
          : [
              { type: 'separator' } as const,
              { role: 'reload' } as const,
              { role: 'toggleDevTools' } as const,
            ]),
      ],
    },
    {
      // The role makes this the menu to which macOS adds the list of open windows.
      role: 'window',
      label: t('menu.window.title'),
      submenu: [
        { role: 'minimize', label: t('menu.window.minimize') },
        { role: 'zoom', label: t('menu.window.zoom') },
        ...(isMac
          ? [
              { type: 'separator' } as const,
              { role: 'front', label: t('menu.window.bringAllToFront') } as const,
            ]
          : [closeItem]),
      ],
    },
    {
      role: 'help',
      label: t('menu.help.title'),
      submenu: [
        ...(isMac ? [] : [aboutItem]),
        { label: t('menu.help.disclaimer'), click: () => send('open-disclaimer') },
        { type: 'separator' },
        {
          label: t('menu.help.github', appName),
          click: () => void shell.openExternal(ABOUT.projectUrl),
        },
        {
          label: t('menu.help.reportProblem'),
          click: () => void shell.openExternal(ABOUT.issuesUrl),
        },
      ],
    },
  ]
  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}
