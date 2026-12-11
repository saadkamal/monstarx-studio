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

const api: StudioApi = {
  app: { info: call('app:info'), quit: call('app:quit') },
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
    onState: listen('engine:state'),
  },
  chat: {
    start: call('chat:start'),
    stop: call('chat:stop'),
    onEvent: listen('chat:event'),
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
  onMenuCommand: listen('menu:command'),
}

contextBridge.exposeInMainWorld('studio', api)
