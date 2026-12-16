/**
 * The contract between the interface and the app core.
 *
 * `IpcCalls` and `IpcEvents` name every channel once, with its payload types.
 * The preload bridge and the main-process handlers are both checked against
 * these maps, so a channel cannot be misspelled or called with the wrong data.
 */

import type { Report } from './report'
import type {
  AdapterInfo,
  AppInfo,
  Chat,
  ChatRequest,
  ChatStreamEvent,
  ChatSummary,
  EditableSettings,
  EngineState,
  EnvironmentState,
  FoundServer,
  LibraryState,
  LoadRequest,
  LocalChatModel,
  LoginItemState,
  MenuCommand,
  ModelInfo,
  OpenRouterModel,
  ServerSummary,
  Settings,
  ShareInfo,
  ShareState,
  UpdateState,
} from './types'

export type Companion = 'minicpm' | 'whisper'
export type CompanionState = 'missing' | 'idle' | 'starting' | 'ready' | 'busy' | 'failed'
export type CompanionInfo = {
  state: CompanionState
  saving: boolean
  speech?: 'base' | 'base.en' | 'small'
}

/** Requests from the interface, answered by the app core. */
export interface IpcCalls {
  'app:info': () => AppInfo
  'app:quit': () => void
  /** Whether the app opens when the user logs in, as the system has it. */
  'app:login-item-get': () => LoginItemState
  'app:login-item-set': (enabled: boolean) => LoginItemState
  /** Opens System Settings where a login item is allowed. */
  'app:open-login-items': () => void
  /** Opens the user's email app with a report of a reply, to the project's address. */
  'app:send-report': (report: Report) => void

  'environment:get': () => EnvironmentState
  'environment:install': () => void
  /** Opens a file picker for a Python interpreter; `false` when cancelled. */
  'environment:choose-python': () => boolean
  'environment:use-managed': () => void

  /** Opens a folder picker; `null` when cancelled. */
  'models:choose': () => ModelInfo | null
  'models:inspect': (modelPath: string) => ModelInfo
  'models:clear-saver-cache': (modelPath: string) => void
  /** Takes a model used before off the list. Its files stay where they are. */
  'models:forget': (modelPath: string, adapterPath: string | null) => void
  /** Opens a folder picker; `null` when cancelled. */
  'adapters:choose': (modelPath: string) => AdapterInfo | null
  'adapters:inspect': (modelPath: string, adapterPath: string) => AdapterInfo

  'library:get': () => LibraryState
  /** Starts or resumes downloading a model from the download list, by its id. */
  'library:download': (catalogId: string) => void
  /** Stops a download and deletes what it saved so far. */
  'library:cancel': (catalogId: string) => void
  /** Deletes a model folder from the models folder. */
  'library:delete': (modelPath: string) => void
  /** Opens a folder picker for where downloads go; `false` when cancelled. */
  'library:choose-folder': () => boolean
  'library:show-folder': () => void

  'opensky:guide': () => void
  'opensky:status': (name: Companion) => CompanionInfo
  'opensky:start': (name: Companion, saving: boolean) => CompanionInfo
  'opensky:stop': (name: Companion) => CompanionInfo

  'engine:get': () => EngineState
  'engine:load': (request: LoadRequest) => void
  'engine:unload': () => void
  'engine:log': () => string[]
  /** The memory the engine takes now, or null when no model runs here. */
  'engine:memory-get': () => number | null

  /** Starts a reply and returns the id its `chat:event`s carry. */
  'chat:start': (request: ChatRequest, streamId?: string, local?: LocalChatModel) => string
  'openrouter:connected': () => boolean
  'openrouter:connect': (key: string) => void
  'openrouter:disconnect': () => void
  'openrouter:models': () => OpenRouterModel[]
  'openrouter:start': (modelId: string, request: ChatRequest, streamId: string) => string
  'chat:stop': (streamId: string) => void

  'chats:list': () => ChatSummary[]
  'chats:get': (id: string) => Chat | null
  'chats:save': (chat: Chat) => void
  'chats:delete': (id: string) => void

  'settings:get': () => Settings
  'settings:update': (patch: Partial<EditableSettings>) => Settings

  'updates:get': () => UpdateState
  /** Looks for a new version now. */
  'updates:check': () => void
  /** Restarts into a downloaded update, or opens the download page. */
  'updates:install': () => void

  'shell:show-in-folder': (path: string) => void

  /** Finds the server at an address and lists its models. */
  'network:probe': (request: { address: string; key: string | null }) => ServerSummary
  /**
   * Uses a model a server elsewhere offers. `key` is the access key typed
   * for it; null keeps the one saved for that server.
   */
  'network:connect': (request: { baseUrl: string; modelId: string; key: string | null }) => void
  /** Servers on this network; `scan` also looks at every computer's usual ports. */
  'network:find': (options: { scan: boolean }) => FoundServer[]
  'network:share-get': () => ShareInfo
  'network:share-set': (enabled: boolean) => ShareInfo
  'network:share-new-key': () => ShareInfo
}

/** Messages the app core pushes to the interface. */
export interface IpcEvents {
  'environment:state': EnvironmentState
  'engine:state': EngineState
  /** The memory the engine takes, as it changes. */
  'engine:memory': number | null
  'library:state': LibraryState
  'chat:event': ChatStreamEvent
  'settings:changed': Settings
  'updates:state': UpdateState
  'menu:command': MenuCommand
  'network:share-state': ShareState
}

export type IpcCall = keyof IpcCalls
export type IpcEvent = keyof IpcEvents
export type IpcArgs<C extends IpcCall> = Parameters<IpcCalls[C]>
export type IpcResult<C extends IpcCall> = ReturnType<IpcCalls[C]>

export type Unsubscribe = () => void
type Listen<E extends IpcEvent> = (listener: (payload: IpcEvents[E]) => void) => Unsubscribe
type Call<C extends IpcCall> = (...args: IpcArgs<C>) => Promise<IpcResult<C>>

/** What the interface sees as `window.studio`. */
export interface StudioApi {
  app: {
    info: Call<'app:info'>
    quit: Call<'app:quit'>
    loginItem: Call<'app:login-item-get'>
    setLoginItem: Call<'app:login-item-set'>
    openLoginItems: Call<'app:open-login-items'>
    sendReport: Call<'app:send-report'>
  }
  environment: {
    get: Call<'environment:get'>
    install: Call<'environment:install'>
    choosePython: Call<'environment:choose-python'>
    switchToBuiltIn: Call<'environment:use-managed'>
    onState: Listen<'environment:state'>
  }
  models: {
    choose: Call<'models:choose'>
    inspect: Call<'models:inspect'>
    clearMemorySaverCache: Call<'models:clear-saver-cache'>
    forget: Call<'models:forget'>
  }
  adapters: {
    choose: Call<'adapters:choose'>
    inspect: Call<'adapters:inspect'>
  }
  library: {
    get: Call<'library:get'>
    download: Call<'library:download'>
    cancel: Call<'library:cancel'>
    delete: Call<'library:delete'>
    chooseFolder: Call<'library:choose-folder'>
    showFolder: Call<'library:show-folder'>
    onState: Listen<'library:state'>
  }
  opensky: {
    guide: Call<'opensky:guide'>
    status: Call<'opensky:status'>
    start: Call<'opensky:start'>
    stop: Call<'opensky:stop'>
  }
  engine: {
    get: Call<'engine:get'>
    load: Call<'engine:load'>
    unload: Call<'engine:unload'>
    log: Call<'engine:log'>
    memory: Call<'engine:memory-get'>
    onState: Listen<'engine:state'>
    onMemory: Listen<'engine:memory'>
  }
  openRouter: {
    connected: Call<'openrouter:connected'>
    connect: Call<'openrouter:connect'>
    disconnect: Call<'openrouter:disconnect'>
    models: Call<'openrouter:models'>
    start: Call<'openrouter:start'>
  }
  chat: {
    start: Call<'chat:start'>
    stop: Call<'chat:stop'>
    onEvent: Listen<'chat:event'>
  }
  chats: {
    list: Call<'chats:list'>
    get: Call<'chats:get'>
    save: Call<'chats:save'>
    delete: Call<'chats:delete'>
  }
  settings: {
    get: Call<'settings:get'>
    update: Call<'settings:update'>
    onChange: Listen<'settings:changed'>
  }
  updates: {
    get: Call<'updates:get'>
    check: Call<'updates:check'>
    install: Call<'updates:install'>
    onState: Listen<'updates:state'>
  }
  shell: { showInFolder: Call<'shell:show-in-folder'> }
  network: {
    probe: Call<'network:probe'>
    connect: Call<'network:connect'>
    find: Call<'network:find'>
    getShare: Call<'network:share-get'>
    setShare: Call<'network:share-set'>
    newShareKey: Call<'network:share-new-key'>
    onShareState: Listen<'network:share-state'>
  }
  onMenuCommand: Listen<'menu:command'>
}
