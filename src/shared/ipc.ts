/**
 * The contract between the interface and the app core.
 *
 * `IpcCalls` and `IpcEvents` name every channel once, with its payload types.
 * The preload bridge and the main-process handlers are both checked against
 * these maps, so a channel cannot be misspelled or called with the wrong data.
 */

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
  LoadRequest,
  MenuCommand,
  ModelInfo,
  Settings,
  UpdateState,
} from './types'

/** Requests from the interface, answered by the app core. */
export interface IpcCalls {
  'app:info': () => AppInfo
  'app:quit': () => void

  'environment:get': () => EnvironmentState
  'environment:install': () => void
  /** Opens a file picker for a Python interpreter; `false` when cancelled. */
  'environment:choose-python': () => boolean
  'environment:use-managed': () => void

  /** Opens a folder picker; `null` when cancelled. */
  'models:choose': () => ModelInfo | null
  'models:inspect': (modelPath: string) => ModelInfo
  /** Opens a folder picker; `null` when cancelled. */
  'adapters:choose': (modelPath: string) => AdapterInfo | null
  'adapters:inspect': (modelPath: string, adapterPath: string) => AdapterInfo

  'engine:get': () => EngineState
  'engine:load': (request: LoadRequest) => void
  'engine:unload': () => void
  'engine:log': () => string[]

  /** Starts a reply and returns the id its `chat:event`s carry. */
  'chat:start': (request: ChatRequest) => string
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
}

/** Messages the app core pushes to the interface. */
export interface IpcEvents {
  'environment:state': EnvironmentState
  'engine:state': EngineState
  'chat:event': ChatStreamEvent
  'settings:changed': Settings
  'updates:state': UpdateState
  'menu:command': MenuCommand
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
  app: { info: Call<'app:info'>; quit: Call<'app:quit'> }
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
  }
  adapters: {
    choose: Call<'adapters:choose'>
    inspect: Call<'adapters:inspect'>
  }
  engine: {
    get: Call<'engine:get'>
    load: Call<'engine:load'>
    unload: Call<'engine:unload'>
    log: Call<'engine:log'>
    onState: Listen<'engine:state'>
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
  onMenuCommand: Listen<'menu:command'>
}
