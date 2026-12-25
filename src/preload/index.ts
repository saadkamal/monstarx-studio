/**
 * The bridge between the sandboxed interface and the app core.
 *
 * It exposes `window.studio`: a fixed set of functions, one per IPC channel.
 * The interface gets no access to Node or to Electron's IPC itself.
 */

import type {
  IpcArgs,
  IpcCall,
  IpcEvent,
  IpcEvents,
  IpcResult,
  StudioApi,
  Unsubscribe,
} from '@shared/ipc'
import type { MenuCommand } from '@shared/types'
import { contextBridge, type IpcRendererEvent, ipcRenderer } from 'electron'

function call<C extends IpcCall>(channel: C) {
  return (...args: IpcArgs<C>): Promise<IpcResult<C>> => ipcRenderer.invoke(channel, ...args)
}

function listen<E extends IpcEvent>(channel: E) {
  return (listener: (payload: IpcEvents[E]) => void): Unsubscribe => {
    const handler = (_event: IpcRendererEvent, payload: IpcEvents[E]) => listener(payload)
    ipcRenderer.on(channel, handler)
    return () => {
      ipcRenderer.removeListener(channel, handler)
    }
  }
}

/**
 * A command can arrive before the interface listens for one: the menu bar
 * icon's Settings… opens the window and sends it as soon as the page has
 * loaded, while the interface is still starting. Commands wait here until it
 * subscribes.
 */
const waitingCommands: MenuCommand[] = []
let commandListener: ((command: MenuCommand) => void) | null = null
ipcRenderer.on('menu:command', (_event: IpcRendererEvent, command: MenuCommand) => {
  if (commandListener) commandListener(command)
  else waitingCommands.push(command)
})

function onMenuCommand(listener: (command: MenuCommand) => void): Unsubscribe {
  commandListener = listener
  for (const command of waitingCommands.splice(0)) listener(command)
  return () => {
    if (commandListener === listener) commandListener = null
  }
}

const api: StudioApi = {
  app: {
    info: call('app:info'),
    quit: call('app:quit'),
    loginItem: call('app:login-item-get'),
    setLoginItem: call('app:login-item-set'),
    openLoginItems: call('app:open-login-items'),
    sendReport: call('app:send-report'),
  },
  environment: {
    get: call('environment:get'),
    install: call('environment:install'),
    choosePython: call('environment:choose-python'),
    switchToBuiltIn: call('environment:use-managed'),
    onState: listen('environment:state'),
  },
  models: {
    choose: call('models:choose'),
    inspect: call('models:inspect'),
    forget: call('models:forget'),
  },
  adapters: {
    choose: call('adapters:choose'),
    inspect: call('adapters:inspect'),
  },
  library: {
    get: call('library:get'),
    download: call('library:download'),
    cancel: call('library:cancel'),
    delete: call('library:delete'),
    chooseFolder: call('library:choose-folder'),
    showFolder: call('library:show-folder'),
    onState: listen('library:state'),
  },
  engine: {
    get: call('engine:get'),
    load: call('engine:load'),
    unload: call('engine:unload'),
    log: call('engine:log'),
    memory: call('engine:memory-get'),
    onState: listen('engine:state'),
    onMemory: listen('engine:memory'),
  },
  openRouter: {
    connected: call('openrouter:connected'),
    connect: call('openrouter:connect'),
    disconnect: call('openrouter:disconnect'),
    models: call('openrouter:models'),
    start: call('openrouter:start'),
  },
  chat: {
    start: call('chat:start'),
    stop: call('chat:stop'),
    onEvent: listen('chat:event'),
  },
  agent: {
    folders: call('agent:folders'),
    chooseFolder: call('agent:choose-folder'),
    newFolder: call('agent:new-folder'),
    start: call('agent:start'),
    answer: call('agent:answer'),
    undo: call('agent:undo'),
    show: call('agent:show'),
    documentRead: call('agent:document-read'),
    onDocument: listen('agent:document'),
  },
  connectors: {
    list: call('connectors:list'),
    save: call('connectors:save'),
    enable: call('connectors:enable'),
    delete: call('connectors:delete'),
    check: call('connectors:check'),
  },
  chats: {
    list: call('chats:list'),
    get: call('chats:get'),
    save: call('chats:save'),
    delete: call('chats:delete'),
  },
  settings: {
    get: call('settings:get'),
    update: call('settings:update'),
    onChange: listen('settings:changed'),
  },
  updates: {
    get: call('updates:get'),
    check: call('updates:check'),
    install: call('updates:install'),
    onState: listen('updates:state'),
  },
  shell: { showInFolder: call('shell:show-in-folder') },
  network: {
    probe: call('network:probe'),
    connect: call('network:connect'),
    find: call('network:find'),
    getShare: call('network:share-get'),
    setShare: call('network:share-set'),
    newShareKey: call('network:share-new-key'),
    onShareState: listen('network:share-state'),
  },
  onMenuCommand,
}

contextBridge.exposeInMainWorld('studio', api)
