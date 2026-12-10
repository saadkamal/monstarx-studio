/**
 * The app core. This file only wires the parts together: each part lives in
 * its own module and knows nothing about windows or IPC.
 */

import { ABOUT } from '@shared/about'
import { getLocale, resolveLocale, setLocale, t } from '@shared/i18n'
import type { IpcEvent, IpcEvents } from '@shared/ipc'
import type { AppInfo, LoadTarget } from '@shared/types'
import {
  app,
  type BrowserWindow,
  dialog,
  Menu,
  nativeTheme,
  type OpenDialogOptions,
  shell,
} from 'electron'
import { PickedPaths } from './access'
import { ChatService } from './chat/service'
import { MLX_ENGINE } from './engine/catalog'
import { EngineEnvironment } from './engine/environment'
import { EngineManager } from './engine/manager'
import { registerIpcHandlers, sendToWindow } from './ipc'
import { installMenu } from './menu'
import { inspectAdapter } from './models/adapter'
import { inspectModel } from './models/inspect'
import { paths } from './paths'
import { ChatStore } from './store/chats'
import { SettingsStore } from './store/settings'
import { canInstallUpdates, createUpdateSource } from './updates/electron'
import { UpdateManager } from './updates/manager'
import { toChatRequest, toLoadRequest, toParams, toSettingsPatch } from './validate'
import { createMainWindow } from './window'

// A separate data folder, for tests and for trying things without touching real settings.
const dataFolder = process.env.MONSTARX_STUDIO_DATA
if (dataFolder) app.setPath('userData', dataFolder)

/** How often a running app looks for a new version. */
const UPDATE_CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000

let mainWindow: BrowserWindow | null = null

function send<E extends IpcEvent>(channel: E, payload: IpcEvents[E]): void {
  sendToWindow(mainWindow, channel, payload)
}

function openWindow(): void {
  mainWindow = createMainWindow()
  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

async function pickPath(options: OpenDialogOptions): Promise<string | null> {
  const result = mainWindow
    ? await dialog.showOpenDialog(mainWindow, options)
    : await dialog.showOpenDialog(options)
  return result.canceled ? null : (result.filePaths[0] ?? null)
}

async function start(): Promise<void> {
  const settings = new SettingsStore(paths.settingsFile(), (changed) =>
    send('settings:changed', changed),
  )
  await settings.load()
  nativeTheme.themeSource = settings.get().theme

  const picked = new PickedPaths()
  for (const recent of settings.get().recentModels) {
    picked.allow(recent.modelPath)
    if (recent.adapterPath) picked.allow(recent.adapterPath)
  }

  const environment = new EngineEnvironment({
    rootDir: paths.engineFolder(),
    probeScript: paths.probeScript(),
    spec: MLX_ENGINE,
    customPython: () => settings.get().customPython,
    onState: (state) => send('environment:state', state),
  })

  const engine = new EngineManager({
    serverScript: paths.serverScript(),
    runtime: () => environment.getRuntime(),
    preferredPort: () => settings.get().apiPort,
    onState: (state) => {
      if (state.phase === 'ready') rememberModel(settings, state.target)
      send('engine:state', state)
    },
  })

  const chat = new ChatService({
    engineState: () => engine.getState(),
    emit: (event) => send('chat:event', event),
  })
  const chats = new ChatStore(paths.chatsFolder())

  const installsItself = await canInstallUpdates()
  const updates = new UpdateManager({
    source: app.isPackaged ? createUpdateSource(installsItself) : null,
    installsItself,
    openDownloadPage: () => void shell.openExternal(ABOUT.releasesUrl),
    onState: (state) => send('updates:state', state),
  })
  const checkForUpdates = () => {
    if (settings.get().checkForUpdates) void updates.check(false)
  }

  /** Inspects what a load request points at, and refuses anything that cannot run. */
  const resolveTarget = async (modelPath: string, adapterPath: string | null) => {
    const model = await inspectModel(picked.require(modelPath), environment.host())
    const adapter = adapterPath ? await inspectAdapter(picked.require(adapterPath), model) : null
    const blocker = [...model.issues, ...(adapter?.issues ?? [])].find(
      (issue) => issue.level === 'error',
    )
    if (blocker) throw new Error(blocker.message)
    return { model, adapter } satisfies LoadTarget
  }

  registerIpcHandlers(
    {
      'app:info': (): AppInfo => ({
        version: app.getVersion(),
        homeDir: app.getPath('home'),
        platform:
          process.platform === 'darwin' || process.platform === 'win32'
            ? process.platform
            : 'linux',
        // MLX needs Apple Silicon. Windows support arrives with the llama.cpp engine.
        supported: process.platform === 'darwin' && process.arch === 'arm64',
        deviceLanguages: app.getPreferredSystemLanguages(),
      }),
      'app:quit': () => app.quit(),

      'environment:get': () => environment.getState(),
      'environment:install': () => void environment.install(),
      'environment:choose-python': async () => {
        const python = await pickPath({
          title: t('dialog.choosePython.title'),
          message: t('dialog.choosePython.message'),
          buttonLabel: t('dialog.choosePython.button'),
          // Virtual environments live in hidden folders and link to the real
          // interpreter; following the link would leave the environment.
          properties: [
            'openFile',
            'showHiddenFiles',
            'noResolveAliases',
            'treatPackageAsDirectory',
          ],
        })
        if (!python) return false
        settings.update({ customPython: python })
        void environment.detect()
        return true
      },
      'environment:use-managed': () => {
        settings.update({ customPython: null })
        void environment.detect()
      },

      'models:choose': async () => {
        const folder = await pickPath({
          title: t('dialog.chooseModel.title'),
          buttonLabel: t('dialog.chooseModel.button'),
          properties: ['openDirectory', 'showHiddenFiles'],
        })
        if (!folder) return null
        picked.allow(folder)
        return inspectModel(folder, environment.host())
      },
      'models:inspect': (modelPath) => inspectModel(picked.require(modelPath), environment.host()),
      'adapters:choose': async (modelPath) => {
        const model = await inspectModel(picked.require(modelPath), environment.host())
        const folder = await pickPath({
          title: t('dialog.chooseAdapter.title'),
          buttonLabel: t('dialog.chooseAdapter.button'),
          properties: ['openDirectory', 'showHiddenFiles'],
        })
        if (!folder) return null
        picked.allow(folder)
        return inspectAdapter(folder, model)
      },
      'adapters:inspect': async (modelPath, adapterPath) =>
        inspectAdapter(
          picked.require(adapterPath),
          await inspectModel(picked.require(modelPath), environment.host()),
        ),

      'engine:get': () => engine.getState(),
      'engine:load': async (raw) => {
        const request = toLoadRequest(raw)
        const target = await resolveTarget(request.modelPath, request.adapterPath)
        chat.stopAll()
        await engine.load(target, toParams(request.params, target.model))
      },
      'engine:unload': async () => {
        chat.stopAll()
        await engine.unload()
      },
      'engine:log': () => engine.getLog(),

      'chat:start': (raw) => {
        const state = engine.getState()
        if (state.phase !== 'ready') throw new Error(t('chat.error.noModel.message'))
        return chat.start(toChatRequest(raw, state.target.model))
      },
      'chat:stop': (streamId) => chat.stop(String(streamId)),

      'chats:list': () => chats.list(),
      'chats:get': (id) => chats.get(String(id)),
      'chats:save': (saved) => chats.save(saved),
      'chats:delete': (id) => chats.delete(String(id)),

      'settings:get': () => settings.get(),
      'settings:update': (raw) => {
        const updated = settings.update(toSettingsPatch(raw))
        nativeTheme.themeSource = updated.theme
        applyLanguage()
        return updated
      },

      'updates:get': () => updates.getState(),
      'updates:check': () => void updates.check(true),
      'updates:install': () => updates.install(),

      'shell:show-in-folder': (path) => shell.showItemInFolder(picked.require(path)),
    },
    () => mainWindow,
  )

  /** Puts the app core's own text (menus, dialogs, messages) into the chosen language. */
  function applyLanguage(): void {
    const locale = resolveLocale(settings.get().language, app.getPreferredSystemLanguages())
    if (locale === getLocale() && Menu.getApplicationMenu()) return
    setLocale(locale)
    installMenu((command) => {
      if (!mainWindow) openWindow()
      send('menu:command', command)
    })
  }
  applyLanguage()

  app.on('activate', () => {
    if (!mainWindow) openWindow()
  })
  app.on('second-instance', () => {
    if (!mainWindow) return openWindow()
    if (mainWindow.isMinimized()) mainWindow.restore()
    mainWindow.focus()
  })
  app.on('before-quit', () => {
    chat.stopAll()
    engine.dispose()
  })

  // Run from source, the Dock would show Electron's icon.
  if (!app.isPackaged && process.platform === 'darwin') app.dock?.setIcon(paths.developmentIcon())

  openWindow()
  void environment.detect()

  checkForUpdates()
  setInterval(checkForUpdates, UPDATE_CHECK_INTERVAL_MS).unref()
}

function rememberModel(settings: SettingsStore, target: LoadTarget): void {
  settings.rememberModel({
    modelPath: target.model.path,
    modelName: target.model.name,
    adapterPath: target.adapter?.path ?? null,
    adapterName: target.adapter?.name ?? null,
    sizeBytes: target.model.sizeBytes,
    lastUsedAt: Date.now(),
  })
}

// One instance owns the settings, the engine and its port.
if (app.requestSingleInstanceLock()) {
  app.on('window-all-closed', () => {
    // On a Mac the app stays open, and so does the local API, until it is quit.
    if (process.platform !== 'darwin') app.quit()
  })
  void app.whenReady().then(start)
} else {
  app.quit()
}
