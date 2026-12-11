/**
 * The app core. This file only wires the parts together: each part lives in
 * its own module and knows nothing about windows or IPC.
 */

import { readFileSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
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
  safeStorage,
  shell,
} from 'electron'
import { PickedPaths } from './access'
import { ChatService } from './chat/service'
import { Engines } from './engine/engines'
import { EngineManager } from './engine/manager'
import { asRecord } from './files'
import { registerIpcHandlers, sendToWindow } from './ipc'
import { CATALOG, readCatalog } from './library/catalog'
import { HUGGING_FACE, Hub } from './library/hub'
import { ModelLibrary } from './library/library'
import { installMenu } from './menu'
import { inspectAdapter } from './models/adapter'
import { inspectModel } from './models/inspect'
import { announce, computerName, findServers } from './network/discover'
import { AccessKeys } from './network/keys'
import {
  AddressError,
  describeOllamaModel,
  parseAddress,
  probeServer,
  remoteTarget,
  ServerError,
  SHARE_PORT,
  summarize,
} from './network/servers'
import { NetworkShare } from './network/share'
import { paths } from './paths'
import { ChatStore } from './store/chats'
import { SettingsStore } from './store/settings'
import { canInstallUpdates, createUpdateSource } from './updates/electron'
import { UpdateManager } from './updates/manager'
import {
  toChatRequest,
  toConnectRequest,
  toLoadRequest,
  toParams,
  toProbeRequest,
  toSettingsPatch,
} from './validate'
import { createMainWindow } from './window'

// A separate data folder, for tests and for trying things without touching real settings.
const dataFolder = process.env.MONSTARX_STUDIO_DATA
if (dataFolder) app.setPath('userData', dataFolder)

// Tests download from a stand-in for Hugging Face, with a download list of their own.
const hubUrl = process.env.MONSTARX_STUDIO_HUB ?? HUGGING_FACE
const catalogFile = process.env.MONSTARX_STUDIO_CATALOG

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
    if (recent.remote) continue // an address, not a folder
    picked.allow(recent.modelPath)
    if (recent.adapterPath) picked.allow(recent.adapterPath)
  }

  const engines = new Engines({
    rootDir: paths.engineFolder(),
    probeScript: paths.probeScript(),
    customPython: () => settings.get().customPython,
    onMainState: (state) => {
      send('environment:state', state)
      // The engine knows how much memory a model can use, which the download list shows.
      if (state.phase === 'ready') void library.refresh()
    },
  })
  const environment = engines.main

  const modelsFolder = () => settings.get().modelsFolder ?? paths.defaultModelsFolder()
  const library = new ModelLibrary({
    hub: new Hub(hubUrl),
    catalog: catalogFile ? readCatalog(JSON.parse(readFileSync(catalogFile, 'utf8'))) : CATALOG,
    folder: modelsFolder,
    memoryLimitBytes: () => engines.host().memoryLimitBytes,
    onState: (state) => {
      // Models in the models folder may be opened like folders chosen in a dialog.
      for (const model of state.models) picked.allow(model.path)
      send('library:state', state)
    },
  })

  const engine = new EngineManager({
    serverScript: paths.serverScript(),
    preferredPort: () => settings.get().apiPort,
    onState: (state) => {
      if (state.phase === 'ready') rememberModel(settings, state.target)
      send('engine:state', state)
    },
  })

  const keys = new AccessKeys(paths.accessKeysFile(), {
    available: () => safeStorage.isEncryptionAvailable(),
    encrypt: (text) => safeStorage.encryptString(text).toString('base64'),
    decrypt: (data) => safeStorage.decryptString(Buffer.from(data, 'base64')),
  })
  await keys.load()

  const chat = new ChatService({
    engineState: () => engine.getState(),
    emit: (event) => send('chat:event', event),
    serverKey: (baseUrl) => keys.serverKey(new URL(baseUrl).origin),
  })

  // Sharing is off unless the user turned it on; then it starts with the app.
  const share = new NetworkShare({
    port: SHARE_PORT,
    engine: () => engine.getState(),
    key: () => keys.shareKey(),
    describeFailure: (error) => ({
      message: t('network.error.shareFailed', { port: String(SHARE_PORT) }),
      hint: t('network.error.shareFailedHint'),
      details: error instanceof Error ? error.message : String(error),
    }),
    onState: (state) => send('network:share-state', state),
    announce: async (port) => announce(await computerName(), port),
  })
  if (settings.get().shareOnNetwork) void share.start()
  const shareInfo = () => ({ state: share.getState(), key: keys.shareKey() })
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
    const model = await inspectModel(picked.require(modelPath), engines.host())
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
        void engines.detect()
        return true
      },
      'environment:use-managed': () => {
        settings.update({ customPython: null })
        void engines.detect()
      },

      'models:choose': async () => {
        const folder = await pickPath({
          title: t('dialog.chooseModel.title'),
          buttonLabel: t('dialog.chooseModel.button'),
          properties: ['openDirectory', 'showHiddenFiles'],
        })
        if (!folder) return null
        picked.allow(folder)
        return inspectModel(folder, engines.host())
      },
      'models:inspect': (modelPath) => inspectModel(picked.require(modelPath), engines.host()),
      'adapters:choose': async (modelPath) => {
        const model = await inspectModel(picked.require(modelPath), engines.host())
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
          await inspectModel(picked.require(modelPath), engines.host()),
        ),

      'library:get': () => library.getState(),
      'library:download': (catalogId) => library.download(String(catalogId)),
      'library:cancel': (catalogId) => library.cancel(String(catalogId)),
      'library:delete': async (modelPath) => {
        const path = picked.require(modelPath)
        const state = engine.getState()
        if (state.phase !== 'idle' && state.target.model.path === path) {
          throw new Error(t('library.error.inUse'))
        }
        await library.remove(path)
        const { recentModels, modelParams } = settings.get()
        const { [path]: _forgotten, ...keptParams } = modelParams
        settings.update({
          recentModels: recentModels.filter((recent) => recent.modelPath !== path),
          modelParams: keptParams,
        })
      },
      'library:choose-folder': async () => {
        if (library.isDownloading()) throw new Error(t('library.error.busy'))
        const folder = await pickPath({
          title: t('dialog.chooseModelsFolder.title'),
          buttonLabel: t('dialog.chooseModelsFolder.button'),
          properties: ['openDirectory', 'createDirectory'],
        })
        if (!folder) return false
        settings.update({ modelsFolder: folder })
        await library.refresh()
        return true
      },
      'library:show-folder': async () => {
        await mkdir(modelsFolder(), { recursive: true })
        await shell.openPath(modelsFolder())
      },

      'engine:get': () => engine.getState(),
      'engine:load': async (raw) => {
        const request = toLoadRequest(raw)
        const target = await resolveTarget(request.modelPath, request.adapterPath)
        chat.stopAll()
        await engine.load(
          target,
          toParams(request.params, target.model),
          engines.forArchitecture(target.model.architecture),
        )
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

      'network:probe': async (raw) => {
        const { address, key } = toProbeRequest(raw)
        try {
          const server = await probeServer(parseAddress(address), key || null)
          if (server.models.length === 0) throw new ServerError('noModels')
          return summarize(server)
        } catch (error) {
          throw networkError(error, address, Boolean(key))
        }
      },
      'network:connect': async (raw) => {
        const request = toConnectRequest(raw)
        let origin: string
        let key: string | null
        let connection: ReturnType<typeof remoteTarget>
        let acceptsImages: boolean
        try {
          const address = parseAddress(request.baseUrl)
          origin = new URL(address.baseUrl).origin
          key = request.key === null ? keys.serverKey(origin) : request.key || null
          const server = await probeServer(address, key)
          let entry = server.models.find((model) => model.id === request.modelId)
          if (!entry) throw new Error(t('network.error.modelGone'))
          if (server.kind === 'ollama') entry = await describeOllamaModel(server, entry, key)
          connection = remoteTarget(server, entry)
          acceptsImages = entry.acceptsImages
        } catch (error) {
          throw networkError(error, request.baseUrl, Boolean(request.key))
        }
        // A key that worked is kept for next time; an empty one forgets the old.
        if (request.key !== null) keys.setServerKey(origin, request.key || null)
        chat.stopAll()
        await engine.connect(connection.target, connection.api, acceptsImages)
      },
      'network:find': (options) => findServers({ scan: asRecord(options).scan === true }),
      'network:share-get': () => shareInfo(),
      'network:share-set': async (enabled) => {
        settings.update({ shareOnNetwork: enabled === true })
        if (enabled === true) await share.start()
        else await share.stop()
        return shareInfo()
      },
      'network:share-new-key': () => {
        keys.newShareKey()
        return shareInfo()
      },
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
    void share.stop()
    engine.dispose()
    // Downloads stop where they are, and continue from there next time.
    library.stopAll()
  })

  // Run from source, the Dock would show Electron's icon.
  if (!app.isPackaged && process.platform === 'darwin') app.dock?.setIcon(paths.developmentIcon())

  openWindow()
  void engines.detect()
  void library.refresh()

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
    ...(target.model.remote ? { remote: target.model.remote } : {}),
  })
}

/** Says in the app's language why a server could not be reached or used. */
function networkError(error: unknown, address: string, keyGiven: boolean): Error {
  if (error instanceof AddressError) return new Error(t('network.error.address'))
  if (error instanceof ServerError) {
    switch (error.reason) {
      case 'unauthorized':
        return new Error(keyGiven ? t('network.error.keyRefused') : t('network.error.keyNeeded'))
      case 'notOpenAi':
        return new Error(t('network.error.notModelServer', { address }))
      case 'noModels':
        return new Error(t('network.error.noModels'))
      default:
        return new Error(t('network.error.unreachable', { address }))
    }
  }
  return error instanceof Error ? error : new Error(String(error))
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
