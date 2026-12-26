/**
 * The app core. This file only wires the parts together: each part lives in
 * its own module and knows nothing about windows or IPC.
 */

import { readFileSync, realpathSync } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import { tmpdir, userInfo } from 'node:os'
import { join } from 'node:path'
import { ABOUT } from '@shared/about'
import { canUseTools, joinCommand, revealHidden } from '@shared/agent'
import { getLocale, resolveLocale, setLocale, t } from '@shared/i18n'
import type { IpcEvent, IpcEvents } from '@shared/ipc'
import { yourModels } from '@shared/models'
import { matchesLocal } from '@shared/openrouter'
import { isMemorySaverPreset, memorySaverSettings } from '@shared/params'
import { reportLink } from '@shared/report'
import type {
  AppInfo,
  EnvironmentState,
  GenerationParams,
  LoadTarget,
  MenuCommand,
  Settings,
  StartupModel,
} from '@shared/types'
import {
  app,
  type BrowserWindow,
  dialog,
  Menu,
  type NativeImage,
  Notification,
  nativeImage,
  nativeTheme,
  type OpenDialogOptions,
  safeStorage,
  shell,
} from 'electron'
import { PickedPaths } from './access'
import { ConnectorStore } from './agent/connectors'
import { DocumentReader } from './agent/documents'
import { AgentFolders } from './agent/folders'
import { FolderGuard } from './agent/guard'
import { agentLauncher } from './agent/launch'
import { engineRoute } from './agent/route'
import { AgentService } from './agent/service'
import { ChatService, describeAgentError, ReplyStreams } from './chat/service'
import { MAIN_ENGINE } from './engine/catalog'
import { Engines } from './engine/engines'
import type { GraphicsCard } from './engine/llama/backend'
import { EngineManager } from './engine/manager'
import { engineKindFor, LlamaEngines, type ModelEngines } from './engine/platform'
import { asRecord, pathExists } from './files'
import { registerIpcHandlers, sendToWindow } from './ipc'
import { CATALOG, readCatalog } from './library/catalog'
import { HUGGING_FACE, Hub } from './library/hub'
import { ModelLibrary } from './library/library'
import { loginItemState, openLoginItemsSettings, setOpenAtLogin, wasOpenedAtLogin } from './login'
import { installMenu } from './menu'
import { inspectAdapter } from './models/adapter'
import { inspectModel } from './models/inspect'
import { announce, computerName, findServers } from './network/discover'
import { setIdentity } from './network/identity'
import { AccessKeys, type SecretCodec } from './network/keys'
import { OpenRouter } from './network/openrouter'
import { Presence } from './network/presence'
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
import { Bookmarks } from './sandbox'
import { ChatStore } from './store/chats'
import { SettingsStore } from './store/settings'
import { type TrayAction, type TrayStatus, trayItems } from './tray/items'
import { MenuBarIcon } from './tray/tray'
import { canInstallUpdates, createUpdateSource } from './updates/electron'
import { UpdateManager } from './updates/manager'
import {
  toAgentRequest,
  toChatRequest,
  toConnectRequest,
  toId,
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

/**
 * MLX on a Mac with Apple silicon, llama.cpp on Windows. Developers can run
 * llama.cpp on a Mac with MONSTARX_STUDIO_ENGINE=llama.
 */
const engineKind = engineKindFor(process.platform, process.arch, process.env.MONSTARX_STUDIO_ENGINE)

/**
 * A copy from the Mac App Store or the Microsoft Store. The store keeps it up
 * to date, so it never updates itself.
 */
const store = process.mas === true ? 'mac' : process.windowsStore === true ? 'windows' : null

// Windows shows notifications only of an app it knows by the name on its shortcut.
if (process.platform === 'win32' && !store) app.setAppUserModelId('com.monstarx.studio')

/** How long to wait for Chromium's complete report on the graphics cards. */
const GPU_INFO_TIMEOUT_MS = 8000

/** How often a running app looks for a new version. */
const UPDATE_CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000

/** Keeps what the user picks reachable across launches in the Mac App Store's sandbox. */
const bookmarks = new Bookmarks(paths.bookmarksFile())

let mainWindow: BrowserWindow | null = null
/** Resolves once the window's page has loaded, so a command sent to it then is not lost. */
let windowLoaded: Promise<void> = Promise.resolve()

function send<E extends IpcEvent>(channel: E, payload: IpcEvents[E]): void {
  sendToWindow(mainWindow, channel, payload)
}

/** The images of the icon in the menu bar, drawn by scripts/tray-icons.mjs. */
const trayImages = new Map<string, NativeImage>()

function trayImage(state: 'ready' | 'idle'): NativeImage {
  const file =
    process.platform === 'darwin'
      ? state === 'ready'
        ? 'trayTemplate.png'
        : 'trayIdleTemplate.png'
      : state === 'ready'
        ? 'tray-windows.png'
        : 'tray-windows-idle.png'
  let image = trayImages.get(file)
  if (!image) {
    image = nativeImage.createFromPath(paths.trayIcon(file))
    // macOS draws a template in the menu bar's own colour, light or dark.
    if (process.platform === 'darwin') image.setTemplateImage(true)
    trayImages.set(file, image)
  }
  return image
}

/**
 * The graphics cards the system reports, to choose a llama.cpp build by.
 * Chromium's complete report has the driver versions, which the CUDA build
 * needs to know; it can take a few seconds, so the basic one stands in.
 */
async function graphicsCards(): Promise<GraphicsCard[]> {
  const report = async (kind: 'basic' | 'complete') => {
    try {
      return asRecord(await app.getGPUInfo(kind))
    } catch {
      return {}
    }
  }
  const complete = await Promise.race([
    report('complete'),
    new Promise<null>((resolve) => setTimeout(() => resolve(null), GPU_INFO_TIMEOUT_MS)),
  ])
  const info = complete ?? (await report('basic'))
  const devices = Array.isArray(info.gpuDevice) ? info.gpuDevice : []
  return devices.flatMap((raw): GraphicsCard[] => {
    const { vendorId, deviceId, driverVersion } = asRecord(raw)
    if (typeof vendorId !== 'number' || typeof deviceId !== 'number') return []
    return [{ vendorId, deviceId, ...(typeof driverVersion === 'string' ? { driverVersion } : {}) }]
  })
}

async function pickPath(options: OpenDialogOptions): Promise<string | null> {
  const withBookmark = { ...options, securityScopedBookmarks: process.mas === true }
  const result = mainWindow
    ? await dialog.showOpenDialog(mainWindow, withBookmark)
    : await dialog.showOpenDialog(withBookmark)
  const path = result.canceled ? null : (result.filePaths[0] ?? null)
  if (path) await bookmarks.keep(path, result.bookmarks?.[0])
  return path
}

/** The paths Settings remember: the models folder, and the models and adapters used before. */
function pathsInUse(current: Settings): string[] {
  const models: { modelPath: string; adapterPath: string | null }[] = [
    ...current.recentModels.filter((recent) => !recent.remote),
    ...(current.startupModel ? [current.startupModel] : []),
  ]
  return [
    ...(current.modelsFolder ? [current.modelsFolder] : []),
    ...models.flatMap((model) =>
      model.adapterPath ? [model.modelPath, model.adapterPath] : [model.modelPath],
    ),
  ]
}

async function start(): Promise<void> {
  // The icon in the menu bar is made first and shown last: its menu reads
  // the parts below whenever they change.
  const tray = new MenuBarIcon({ status: trayStatus, act, image: trayImage })
  const settings = new SettingsStore(paths.settingsFile(), (changed) => {
    send('settings:changed', changed)
    tray.setVisible(changed.menuBar)
    tray.refresh()
  })
  await settings.load()
  nativeTheme.themeSource = settings.get().theme
  await bookmarks.open(pathsInUse(settings.get()))
  setIdentity({ version: app.getVersion(), name: null })
  void computerName().then((name) => setIdentity({ version: app.getVersion(), name }))

  const picked = new PickedPaths()
  for (const recent of settings.get().recentModels) {
    if (recent.remote) continue // an address, not a folder
    picked.allow(recent.modelPath)
    if (recent.adapterPath) picked.allow(recent.adapterPath)
  }

  const onEngineState = (state: EnvironmentState) => {
    send('environment:state', state)
    // The engine knows how much memory a model can use, which the download list shows.
    if (state.phase === 'ready') void library.refresh()
  }
  const bundledServer = engineKind === 'llama' ? paths.bundledLlama() : null
  const llamaEngines =
    engineKind === 'llama'
      ? new LlamaEngines({
          rootDir: paths.engineFolder(),
          choice: () => settings.get().llamaBackend,
          graphicsCards,
          onState: onEngineState,
          libraries: process.platform === 'win32' ? paths.windowsRuntime() : null,
          bundled: bundledServer
            ? {
                serverPath: bundledServer,
                backend: process.platform === 'darwin' ? 'metal' : 'vulkan',
              }
            : null,
        })
      : null
  // A Mac App Store copy ships its MLX engine; the others install it.
  const bundledPython = engineKind === 'mlx' ? paths.bundledPython() : null
  const engines: ModelEngines =
    llamaEngines ??
    new Engines({
      rootDir: paths.engineFolder(),
      probeScript: paths.probeScript(),
      serverScript: paths.serverScript(),
      customPython: () => settings.get().customPython,
      onMainState: onEngineState,
      bundledPython,
    })
  const environment = engines.main

  const modelsFolder = () => settings.get().modelsFolder ?? paths.defaultModelsFolder()
  const library = new ModelLibrary({
    hub: new Hub(hubUrl),
    catalog: catalogFile ? readCatalog(JSON.parse(readFileSync(catalogFile, 'utf8'))) : CATALOG,
    folder: modelsFolder,
    format: engineKind === 'llama' ? 'gguf' : 'mlx',
    // A copy that ships its engine cannot install the others some models need.
    mlxEngines: bundledPython ? new Set([MAIN_ENGINE.name]) : null,
    memory: () => {
      const host = engines.host()
      return {
        limitBytes: host.memoryLimitBytes,
        spillBytes: host.memorySpillBytes ?? 0,
        memorySaver: (host.memorySaverArchitectures?.size ?? 0) > 0,
      }
    },
    onState: (state) => {
      // Models in the models folder may be opened like folders chosen in a dialog.
      for (const model of state.models) picked.allow(model.path)
      send('library:state', state)
      tray.refresh()
    },
  })

  const presence = new Presence()
  const engine = new EngineManager({
    preferredPort: () => settings.get().apiPort,
    onState: (state) => {
      if (state.phase === 'ready') rememberModel(settings, state.target)
      // Another MonstarX Studio lists this computer for as long as it uses its model.
      const remote = state.phase === 'ready' ? state.target.model.remote : undefined
      if (remote?.kind === 'monstarx') {
        presence.join(remote.baseUrl, keys.serverKey(new URL(remote.baseUrl).origin))
      } else {
        presence.leave()
      }
      send('engine:state', state)
      tray.refresh()
    },
    onMemory: (bytes) => {
      send('engine:memory', bytes)
      tray.refresh()
    },
  })

  const codec: SecretCodec = {
    available: () => safeStorage.isEncryptionAvailable(),
    encrypt: (text) => safeStorage.encryptString(text).toString('base64'),
    decrypt: (data) => safeStorage.decryptString(Buffer.from(data, 'base64')),
  }
  const keys = new AccessKeys(paths.accessKeysFile(), codec)
  const router = new OpenRouter(paths.openRouterKey(), {
    ...codec,
    available: () =>
      codec.available() &&
      (process.platform !== 'linux' || safeStorage.getSelectedStorageBackend() !== 'basic_text'),
  })
  await Promise.all([keys.load(), router.load()])

  const hostedChat = new ReplyStreams((event) => send('chat:event', event))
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
    onState: (state) => {
      send('network:share-state', state)
      tray.refresh()
    },
    announce: async (port) => announce(await computerName(), port),
  })
  if (settings.get().shareOnNetwork) void share.start()
  const shareInfo = () => ({ state: share.getState(), key: keys.shareKey() })
  const chats = new ChatStore(paths.chatsFolder())

  const agentFolders = new AgentFolders({
    file: join(paths.agentFolder(), 'folders.json'),
    home: paths.agentHome(),
    appData: app.getPath('userData'),
  })
  const connectors = new ConnectorStore(join(paths.agentFolder(), 'connectors.json'), codec)
  await Promise.all([agentFolders.load(), connectors.load()])
  const remoteHost = () => {
    const state = engine.getState()
    const remote = state.phase === 'ready' ? state.target.model.remote : undefined
    return remote ? { host: remote.host } : null
  }
  const documents = new DocumentReader((request) => {
    if (!mainWindow || mainWindow.isDestroyed()) return false
    send('agent:document', request)
    return true
  })
  const agent = new AgentService({
    root: paths.agentFolder(),
    harness: paths.agentHarness(),
    systemTemp: realpathSync.native(tmpdir()),
    launch: agentLauncher(paths.agentProcess()),
    folders: agentFolders,
    connectors,
    route: async (request) => {
      if (request.openRouterModel) return router.route(request.openRouterModel, request.params)
      const state = engine.getState()
      if (state.phase !== 'ready') throw new Error(t('chat.error.noModel.message'))
      const { model } = state.target
      if (!canUseTools(model)) throw new Error(t('agent.noTools', { model: model.name }))
      const key = model.remote ? keys.serverKey(new URL(model.remote.baseUrl).origin) : null
      return engineRoute(state, toParams(request.params, model), key)
    },
    describeError: (reason, { openRouterModel }) =>
      describeAgentError(reason, openRouterModel ? { host: 'OpenRouter' } : remoteHost()),
    emit: (event) => send('chat:event', event),
    onAttention: (reason) => {
      if (mainWindow?.isFocused() || !Notification.isSupported()) return
      const notification = new Notification({
        title: app.name,
        body: reason === 'asking' ? t('agent.notify.asking') : t('agent.notify.done'),
      })
      notification.on('click', () => void showWindow())
      notification.show()
    },
    openUrl: (url) => {
      if (/^https?:\/\//i.test(url)) void shell.openExternal(url)
    },
    readDocument: (name, data) => documents.read(name, data),
    trash: (path) => shell.trashItem(path),
  })
  void agent
    .tidy((id) => chats.has(id))
    .catch((error) => console.error('Old agent files could not be deleted:', error))
  /** Stops the replies of the model in the app's engine, before it is another or none. */
  const stopLocalReplies = () => {
    chat.stopAll()
    agent.stopAll('engine')
  }
  /**
   * A connector's program can do whatever the user can, and the interface
   * shows text from models. So the user confirms it outside the interface.
   */
  const mayStart = async (command: string[]): Promise<boolean> => {
    const line = revealHidden(joinCommand(command))
    const shown = line.length > 1500 ? `${line.slice(0, 700)}\n…\n${line.slice(-700)}` : line
    const options = {
      type: 'warning' as const,
      message: t('dialog.startProgram.title'),
      detail: `${shown}\n\n${t('dialog.startProgram.body')}`,
      buttons: [t('dialog.startProgram.button'), t('common.cancel')],
      defaultId: 1,
      cancelId: 1,
    }
    const { response } = mainWindow
      ? await dialog.showMessageBox(mainWindow, options)
      : await dialog.showMessageBox(options)
    return response === 0
  }
  /** The stores do not allow an app to run the commands an agent needs. */
  const requireAgent = () => {
    if (store) throw new Error('Agents are not part of the store version.')
  }

  const installsItself = await canInstallUpdates()
  const updates = new UpdateManager({
    source: app.isPackaged && !store ? createUpdateSource(installsItself) : null,
    installsItself,
    openDownloadPage: () => void shell.openExternal(ABOUT.releasesUrl),
    onState: (state) => send('updates:state', state),
  })
  const checkForUpdates = () => {
    if (settings.get().checkForUpdates) void updates.check(false)
  }

  // Versions up to 0.8.0 kept a second copy of a model's experts here, 18 GB each.
  void rm(join(paths.engineFolder(), 'memory-saver', 'models'), {
    recursive: true,
    force: true,
  }).catch((error) => console.error('The old Memory Saver files could not be deleted:', error))

  const inspectChosen = (modelPath: string) =>
    inspectModel(picked.require(modelPath), engines.host())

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

  /** Loads a model the user chose, with the settings saved for it unless others are given. */
  async function loadModel(
    modelPath: string,
    adapterPath: string | null,
    params?: unknown,
  ): Promise<void> {
    const target = await resolveTarget(modelPath, adapterPath)
    const raw = params ?? settings.get().modelParams[target.model.path]
    const budget = asRecord(raw).memorySaverGB
    if (
      isMemorySaverPreset(budget) &&
      (!target.model.memorySaverPresets?.includes(budget) || target.adapter)
    ) {
      throw new Error(t('memorySaver.incompatible'))
    }
    const generation = toParams(raw, target.model)
    stopLocalReplies()
    await engine.load(
      { ...target, ...memorySaverSettings(generation) },
      generation,
      engines.forModel(target.model),
    )
  }

  async function setSharing(enabled: boolean): Promise<void> {
    settings.update({ shareOnNetwork: enabled })
    if (enabled) await share.start()
    else await share.stop()
  }

  /** A model for start-up must be one the user chose, like any model the interface names. */
  function chosenStartupModel(raw: unknown): StartupModel | null {
    if (raw === null) return null
    const { modelPath, adapterPath } = asRecord(raw)
    return {
      modelPath: picked.require(modelPath),
      adapterPath:
        adapterPath === null || adapterPath === undefined ? null : picked.require(adapterPath),
    }
  }

  /** The models the menu bar icon offers to load: those on this computer. */
  function localModels() {
    const { recentModels } = settings.get()
    return yourModels(recentModels, library.getState().models).filter((model) => !model.remote)
  }

  function trayStatus(): TrayStatus {
    return {
      appName: app.name,
      engine: engine.getState(),
      memoryBytes: engine.getMemory(),
      sharing: settings.get().shareOnNetwork,
      share: share.getState(),
      models: localModels(),
    }
  }

  function act(action: TrayAction): void {
    switch (action.type) {
      case 'open':
        void showWindow()
        return
      case 'settings':
        void showWindow('open-settings')
        return
      case 'models':
        void showWindow('open-models')
        return
      case 'unload':
        stopLocalReplies()
        void engine.unload()
        return
      case 'load':
        if (!isLoaded(action.modelPath, action.adapterPath)) {
          void loadModel(action.modelPath, action.adapterPath).catch((error: unknown) =>
            showLoadProblem(action.modelPath, error),
          )
        }
        return
      case 'share':
        void setSharing(action.enabled)
        return
      case 'quit':
        app.quit()
    }
  }

  /** Whether that model is loaded here, or loading. */
  function isLoaded(modelPath: string, adapterPath: string | null): boolean {
    const state = engine.getState()
    return (
      (state.phase === 'ready' || state.phase === 'loading') &&
      !state.target.model.remote &&
      state.target.model.path === modelPath &&
      (state.target.adapter?.path ?? null) === adapterPath
    )
  }

  /** A model chosen in the menu bar that could not even start loading, such as a deleted folder. */
  function showLoadProblem(modelPath: string, error: unknown): void {
    const known = localModels().find((model) => model.modelPath === modelPath)
    void dialog.showMessageBox({
      type: 'warning',
      message: t('topBar.modelFailed', { model: known?.name ?? modelPath }),
      detail: error instanceof Error ? error.message : String(error),
    })
  }

  registerIpcHandlers(
    {
      'app:info': (): AppInfo => ({
        version: app.getVersion(),
        // In the Mac App Store's sandbox, the home folder Electron reports is
        // the app's container. Paths are shown from the user's own, so a
        // models folder in the container reads as where it really is.
        homeDir: process.mas === true ? userInfo().homedir : app.getPath('home'),
        platform:
          process.platform === 'darwin' || process.platform === 'win32'
            ? process.platform
            : 'linux',
        supported: engineKind !== null,
        engine: engineKind,
        backends: llamaEngines?.main.backends() ?? [],
        store,
        deviceLanguages: app.getPreferredSystemLanguages(),
      }),
      'app:quit': () => app.quit(),
      'app:login-item-get': () => loginItemState(),
      'app:login-item-set': (enabled) => setOpenAtLogin(enabled === true),
      'app:open-login-items': () => openLoginItemsSettings(),
      'app:send-report': (raw) => {
        const { subject, body } = asRecord(raw)
        if (typeof subject !== 'string' || typeof body !== 'string') return
        void shell.openExternal(reportLink(ABOUT.supportEmail, { subject, body }))
      },

      'environment:get': () => environment.getState(),
      'environment:install': () => void environment.install(),
      'environment:choose-python': async () => {
        // A copy that ships its engine runs no other Python: its sandbox would not let it.
        if (engines.kind !== 'mlx' || bundledPython) return false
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
        // llama.cpp runs one GGUF file; MLX runs a model folder.
        const folder = await pickPath(
          engines.kind === 'llama'
            ? {
                title: t('dialog.chooseGguf.title'),
                buttonLabel: t('dialog.chooseModel.button'),
                properties: ['openFile', 'showHiddenFiles'],
                filters: [{ name: t('dialog.ggufFiles'), extensions: ['gguf'] }],
              }
            : {
                title: t('dialog.chooseModel.title'),
                buttonLabel: t('dialog.chooseModel.button'),
                properties: ['openDirectory', 'showHiddenFiles'],
              },
        )
        if (!folder) return null
        picked.allow(folder)
        return inspectChosen(folder)
      },
      'models:inspect': (modelPath) => inspectChosen(modelPath),
      'models:forget': async (modelPath, adapterPath) => {
        const forgotten = settings.forgetModel(modelPath, adapterPath)
        if (forgotten?.remote) return
        const path = picked.require(modelPath)
        if (await pathExists(path)) return
        // The models folder may have listed a model that has since been deleted from it.
        await library.refresh()
      },
      'adapters:choose': async (modelPath) => {
        const model = await inspectModel(picked.require(modelPath), engines.host())
        // A GGUF model takes a GGUF adapter file; an MLX model an adapter folder.
        const folder = await pickPath(
          model.format === 'gguf'
            ? {
                title: t('dialog.chooseGgufAdapter.title'),
                buttonLabel: t('dialog.chooseAdapter.button'),
                properties: ['openFile', 'showHiddenFiles'],
                filters: [{ name: t('dialog.ggufFiles'), extensions: ['gguf'] }],
              }
            : {
                title: t('dialog.chooseAdapter.title'),
                buttonLabel: t('dialog.chooseAdapter.button'),
                properties: ['openDirectory', 'showHiddenFiles'],
              },
        )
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
        const { recentModels, modelParams, startupModel } = settings.get()
        const { [path]: _forgotten, ...keptParams } = modelParams
        settings.update({
          recentModels: recentModels.filter((recent) => recent.modelPath !== path),
          modelParams: keptParams,
          ...(startupModel?.modelPath === path ? { startupModel: null } : {}),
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
        await loadModel(request.modelPath, request.adapterPath, request.params)
      },
      'engine:unload': async () => {
        stopLocalReplies()
        await engine.unload()
      },
      'engine:log': () => engine.getLog(),
      'engine:memory-get': () => engine.getMemory(),

      'chat:start': (raw, streamId, local) => {
        const state = engine.getState()
        if (state.phase !== 'ready') throw new Error(t('chat.error.noModel.message'))
        if (local && !matchesLocal(state, local))
          throw new Error(t('router.loadLocal', { model: String(local.name) }))
        return chat.start(toChatRequest(raw, state.target.model), streamId)
      },
      'chat:stop': (streamId) => {
        chat.stop(String(streamId))
        hostedChat.stop(String(streamId))
        agent.stop(String(streamId))
      },

      'agent:folders': () => agentFolders.recent(),
      'agent:choose-folder': async () => {
        requireAgent()
        const folder = await pickPath({
          title: t('dialog.chooseAgentFolder.title'),
          buttonLabel: t('dialog.chooseModelsFolder.button'),
          properties: ['openDirectory', 'createDirectory'],
        })
        return folder ? agentFolders.allow(folder) : null
      },
      'agent:new-folder': () => {
        requireAgent()
        return agentFolders.create()
      },
      'agent:show': async (folder, path) => {
        const guard = new FolderGuard(await agentFolders.require(folder))
        shell.showItemInFolder(guard.toRead(String(path)))
      },
      'agent:start': (raw) => {
        requireAgent()
        const request = toAgentRequest(raw)
        // The settings are fitted to the model once it is known; see `route`.
        agent.start({ ...request, params: request.params as GenerationParams })
      },
      'agent:answer': (streamId, stepId, answer) => {
        if (answer !== 'once' && answer !== 'always' && answer !== 'no') return
        agent.answer(String(streamId), String(stepId), answer)
      },
      'agent:document-read': (id, result) => documents.answer(String(id), result),
      'agent:undo': async (chatId, messageId, folder) =>
        agent.undo(toId(chatId), toId(messageId), await agentFolders.require(folder)),

      'connectors:list': () => connectors.list(),
      'connectors:save': async (draft) => {
        requireAgent()
        const program = connectors.newProgram(draft)
        if (program && !(await mayStart(program))) return null
        await agent.check(connectors.save(draft), false)
        return connectors.list()
      },
      'connectors:enable': (id, enabled) => {
        connectors.enable(id, enabled === true)
        return connectors.list()
      },
      'connectors:delete': (id) => {
        connectors.delete(id)
        return connectors.list()
      },
      'connectors:check': async (id, options) => {
        requireAgent()
        await agent.check(connectors.get(id).id, asRecord(options).signIn === true)
        return connectors.list()
      },
      'openrouter:connected': () => router.connected,
      'openrouter:connect': (key) => router.connect(key),
      'openrouter:disconnect': async () => {
        hostedChat.stopAll()
        agent.stopAll('openrouter')
        await router.disconnect()
      },
      'openrouter:models': () => router.models(),
      'openrouter:start': (modelId, raw, streamId) =>
        hostedChat.startStream(
          streamId,
          (signal) => router.completion(modelId, raw, signal),
          'openrouter',
        ),

      'chats:list': () => chats.list(),
      'chats:get': async (id) => {
        const saved = await chats.get(String(id))
        if (!saved?.agent) return saved
        if (!store) return agent.withChanges(saved)
        const { agent: _notHere, ...plain } = saved
        return plain
      },
      'chats:save': (saved) => chats.save(saved),
      'chats:delete': async (id) => {
        await chats.delete(String(id))
        await agent.forget(toId(id))
      },

      'settings:get': () => settings.get(),
      'settings:update': (raw) => {
        const patch = toSettingsPatch(raw)
        if (patch.startupModel) patch.startupModel = chosenStartupModel(patch.startupModel)
        const before = settings.get()
        const updated = settings.update(patch)
        nativeTheme.themeSource = updated.theme
        applyLanguage()
        // Another llama.cpp build: download it now. A loaded model keeps the
        // build it started with until it loads again.
        if (engines.kind === 'llama' && updated.llamaBackend !== before.llamaBackend) {
          void environment.install()
        }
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
        stopLocalReplies()
        await engine.connect(connection.target, connection.api, acceptsImages)
      },
      'network:find': (options) => findServers({ scan: asRecord(options).scan === true }),
      'network:share-get': () => shareInfo(),
      'network:share-set': async (enabled) => {
        await setSharing(enabled === true)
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
    installMenu((command) => void showWindow(command))
    tray.refresh()
  }
  applyLanguage()

  function openWindow(): void {
    const window = createMainWindow()
    mainWindow = window
    windowLoaded = new Promise((resolve) => {
      window.webContents.once('did-finish-load', () => resolve())
    })
    const stopWindowReplies = () => {
      hostedChat.stopAll()
      chat.stopAll()
      agent.stopAll()
    }
    window.webContents.on('render-process-gone', stopWindowReplies)
    window.on('closed', () => {
      stopWindowReplies()
      if (mainWindow === window) mainWindow = null
      // In the menu bar, the app runs on without a window, out of the Dock.
      if (settings.get().menuBar) app.dock?.hide()
    })
  }

  /** Brings the window forward, opening it if it is closed, and gives it a command once it can act on it. */
  async function showWindow(command?: MenuCommand): Promise<void> {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore()
      mainWindow.show()
    } else {
      // From the menu bar, the app comes back to the Dock with its window.
      await app.dock?.show()
      openWindow()
    }
    app.focus({ steal: true })
    if (command) {
      await windowLoaded
      send('menu:command', command)
    }
  }

  /** Loads the model Settings name for start-up, once the engine and the models folder are known. */
  async function loadStartupModel(): Promise<void> {
    const choice = settings.get().startupModel
    if (!choice || environment.getState().phase !== 'ready' || engine.getState().phase !== 'idle') {
      return
    }
    try {
      await loadModel(choice.modelPath, choice.adapterPath)
    } catch (error) {
      // Its folder was deleted or moved. The menu bar and the window show no model loaded.
      console.error('The model for start-up could not be loaded:', error)
    }
  }

  app.on('activate', () => {
    if (!mainWindow) void showWindow()
  })
  app.on('second-instance', () => void showWindow())
  app.on('window-all-closed', () => {
    // A Mac app stays open, and so does the local API, until it is quit. Elsewhere
    // closing the window quits, unless the app lives on in the system tray.
    if (process.platform !== 'darwin' && !settings.get().menuBar) app.quit()
  })
  app.on('before-quit', (event) => {
    hostedChat.stopAll()
    chat.stopAll()
    if (agent.working) {
      // What its last command changed is noted first, so that it can be undone.
      event.preventDefault()
      void agent
        .close()
        // The window saves the reply as it ended.
        .then(() => new Promise((resolve) => setTimeout(resolve, 200)))
        .then(() => chats.list())
        .finally(() => app.quit())
      return
    }
    agent.dispose()
    presence.leave()
    void share.stop()
    engine.dispose()
    // Downloads stop where they are, and continue from there next time.
    library.stopAll()
  })

  // Run from source, the Dock would show Electron's icon.
  if (!app.isPackaged && process.platform === 'darwin') app.dock?.setIcon(paths.developmentIcon())

  // Opened at login to sit in the menu bar, the app shows no window until asked.
  const { menuBar, startInMenuBar } = settings.get()
  if (menuBar && startInMenuBar && wasOpenedAtLogin()) app.dock?.hide()
  else openWindow()
  tray.setVisible(menuBar)
  void Promise.all([engines.detect(), library.refresh()]).then(loadStartupModel)

  // The end-to-end test reads the menu bar icon's menu and uses it through this.
  if (process.env.MONSTARX_STUDIO_E2E) {
    Object.assign(globalThis, {
      monstarxStudioTest: { trayItems: () => trayItems(trayStatus()), act },
    })
  }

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
  void app.whenReady().then(start)
} else {
  app.quit()
}
