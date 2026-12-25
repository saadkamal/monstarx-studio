/**
 * The interface's state and the actions that change it.
 *
 * The app core owns everything durable: settings, chats on disk, the engine.
 * This store mirrors it, adds what only the interface knows (which chat is
 * open, what is being typed) and keeps the two in step through `window.studio`.
 */

import { ABOUT } from '@shared/about'
import { canUseTools, hostedCanUseTools } from '@shared/agent'
import { isImage, MAX_ATTACHMENTS } from '@shared/attachments'
import {
  DEFAULT_LOCALE,
  type LanguageSetting,
  type LocaleCode,
  resolveLocale,
  setLocale,
  t,
  textDirection,
} from '@shared/i18n'
import { describeTarget } from '@shared/models'
import { hostedModel, matchesLocal } from '@shared/openrouter'
import { reconcileParams } from '@shared/params'
import type { Report } from '@shared/report'
import type {
  AppError,
  AppInfo,
  AssistantMessage,
  Attachment,
  BackendChoice,
  Chat,
  ChatMessage,
  ChatRequest,
  ChatStreamEvent,
  ChatSummary,
  Connector,
  EngineState,
  EnvironmentState,
  FoundServer,
  GenerationParams,
  LibraryState,
  LoadTarget,
  LoginItemState,
  MenuCommand,
  ModelInfo,
  OpenRouterModel,
  ServerSummary,
  Settings,
  ShareInfo,
  StartupModel,
  Theme,
  UpdateState,
} from '@shared/types'
import { create } from 'zustand'
import {
  agentHistory,
  endedWork,
  hasOpenChanges,
  NO_WORK,
  splitContent,
  withItems,
} from '../lib/agent'
import {
  AttachmentError,
  type AttachmentProblem,
  documentText,
  readAttachment,
} from '../lib/attachments'
import {
  createAssistantMessage,
  createChat,
  createUserMessage,
  replaceMessage,
  titleFrom,
  toRequestMessages,
  upsertSummary,
} from '../lib/chat'

interface ActiveStream {
  streamId: string
  chatId: string
  messageId: string
  reasoningStartedAt: number | null
  /** Progress through a long prompt, before the first token. */
  reading: { processed: number; total: number } | null
  /** Tokens of the step the agent's model is writing, which shows once it is complete. */
  writing: number | null
  stopRequested: boolean
}

export type AboutPage = 'about' | 'disclaimer'

/** A file attached in the composer and not sent yet. */
export interface PendingFile {
  id: string
  name: string
  /** Null while the file is being read. */
  attachment: Attachment | null
}

/** Why a file could not be attached, or that a message has no room for more. */
export interface AttachProblem {
  name: string
  problem: AttachmentProblem | 'tooMany'
}

/** The draft of a chat not started yet. */
export const NEW_CHAT_DRAFT = 'new'

export interface StudioState {
  /** False until the first data has arrived from the app core. */
  started: boolean
  /** The language on screen. Changing it redraws the whole interface. */
  locale: LocaleCode
  app: AppInfo | null
  settings: Settings
  environment: EnvironmentState
  updates: UpdateState
  engine: EngineState
  /** The models folder and the download list, once the app core has sent them. */
  library: LibraryState | null
  /** The model chosen but not yet loaded. */
  candidate: LoadTarget | null
  chats: ChatSummary[]
  /** Chats opened in this session, by id. */
  openChats: Record<string, Chat>
  /** The chat on screen; null is a new, empty chat. */
  activeChatId: string | null
  streams: Record<string, ActiveStream>
  routerOpen: 'browse' | 'reconnect' | null
  drafts: Record<string, string>
  routerConnected: boolean
  modelViewOpen: boolean
  panelOpen: boolean
  settingsOpen: boolean
  /** The page of the About dialog that is showing, or null when it is closed. */
  aboutPage: AboutPage | null
  /** A short message shown briefly at the bottom of the window. */
  notice: string | null
  /** The dialog for using a model on another computer is open. */
  connectOpen: boolean
  /** Sharing this computer's model, and who uses it, as the app core last said. */
  share: ShareInfo | null
  /** The memory the engine takes now, or null when no model runs here. */
  memoryInUse: number | null
  /** Whether the app opens at login, as the system said when Settings last asked. */
  loginItem: LoginItemState | null
  /** Files attached in the composer, by draft: a chat's id, or `NEW_CHAT_DRAFT`. */
  pendingFiles: Record<string, PendingFile[]>
  /** Why the files attached last could not all be, until more are attached or a message is sent. */
  attachProblems: AttachProblem[]
  /** What gives the agent more tools, once Settings has asked for the list. */
  connectors: Connector[] | null
}

const EMPTY_SETTINGS: Settings = {
  theme: 'system',
  apiPort: 8080,
  customPython: null,
  modelsFolder: null,
  recentModels: [],
  modelParams: {},
  sidebarOpen: true,
  checkForUpdates: true,
  greetOnLoad: true,
  language: 'system',
  acceptedDisclaimer: null,
  shareOnNetwork: false,
  menuBar: false,
  startInMenuBar: false,
  startupModel: null,
  llamaBackend: 'auto',
}

export const useStudio = create<StudioState>(() => ({
  started: false,
  locale: DEFAULT_LOCALE,
  app: null,
  settings: EMPTY_SETTINGS,
  environment: { phase: 'missing' },
  updates: { phase: 'disabled' },
  engine: { phase: 'idle' },
  library: null,
  candidate: null,
  chats: [],
  openChats: {},
  activeChatId: null,
  streams: {},
  routerOpen: null,
  drafts: {},
  routerConnected: false,
  modelViewOpen: false,
  panelOpen: false,
  settingsOpen: false,
  aboutPage: null,
  notice: null,
  connectOpen: false,
  share: null,
  memoryInUse: null,
  loginItem: null,
  pendingFiles: {},
  attachProblems: [],
  connectors: null,
}))

const get = useStudio.getState
const set = useStudio.setState
const studio = () => window.studio

// --- Selectors ----------------------------------------------------------------

export function selectActiveChat(state: StudioState): Chat | null {
  return state.activeChatId ? (state.openChats[state.activeChatId] ?? null) : null
}

/** Which draft the composer is writing: the open chat's, or a new chat's. */
export function selectDraftKey(state: StudioState): string {
  return state.activeChatId ?? NEW_CHAT_DRAFT
}

/** Whether the loaded model reads images. */
export function selectAcceptsImages(state: StudioState): boolean {
  const route = selectActiveChat(state)?.openRouter
  if (route && !route.local) return route.model.images
  return (
    state.engine.phase === 'ready' && state.engine.acceptsImages && (!route || route.model.images)
  )
}

/** The model that is loaded and ready to answer. */
export function selectReadyModel(state: StudioState): ModelInfo | null {
  return state.engine.phase === 'ready' ? state.engine.target.model : null
}

/** Generation settings for a model: what was saved for it, fitted to what it supports. */
export function paramsFor(model: ModelInfo, settings: Settings): GenerationParams {
  return reconcileParams(model, settings.modelParams[model.path])
}

export function selectIsStreamingHere(state: StudioState): boolean {
  return (
    selectStreamingChatId(state) !== null && selectStreamingChatId(state) === state.activeChatId
  )
}

export function selectStreamingChatId(state: StudioState): string | null {
  return Object.values(state.streams)[0]?.chatId ?? null
}

/** Why the open chat's model cannot work as an agent, though the chat asks it to. */
export function selectAgentProblem(state: StudioState): string | null {
  const chat = selectActiveChat(state)
  if (!chat?.agent) return null
  const model = agentModel(state, chat)
  return model && !model.able ? t('agent.noTools', { model: model.name }) : null
}

/**
 * The model an agent chat would use, whether it can, and where everything the
 * agent reads is sent when it is not on this computer. Null while there is none.
 */
export function agentModel(
  state: StudioState,
  chat: Chat | null,
): { name: string; able: boolean; sentTo: string | null } | null {
  if (chat?.openRouter) {
    const { model } = chat.openRouter
    return { name: model.name, able: hostedCanUseTools(model), sentTo: 'OpenRouter' }
  }
  if (state.engine.phase !== 'ready') return null
  const { model } = state.engine.target
  return { name: model.name, able: canUseTools(model), sentTo: model.remote?.host ?? null }
}

export function canSendInChat(state: StudioState): boolean {
  const route = selectActiveChat(state)?.openRouter
  return route
    ? state.routerConnected && (!route.local || matchesLocal(state.engine, route.local))
    : state.engine.phase === 'ready'
}

export function setRouterOpen(open: boolean, mode: 'browse' | 'reconnect' = 'browse'): void {
  set({ routerOpen: open ? mode : null })
}

export async function connectOpenRouter(key: string): Promise<void> {
  await studio().openRouter.connect(key)
  set({
    routerConnected: true,
    routerOpen: get().routerOpen === 'reconnect' ? null : get().routerOpen,
  })
}

export async function disconnectOpenRouter(): Promise<void> {
  await studio().openRouter.disconnect()
  set({ routerConnected: false })
}

/** An explicit fresh thread keeps drafts, files and private local history out of cloud requests. */
export function newRouterChat(model: OpenRouterModel, compare: boolean): void {
  const { engine } = get()
  const local =
    compare && engine.phase === 'ready' && !engine.target.model.remote
      ? {
          path: engine.target.model.path,
          adapter: engine.target.adapter?.path ?? null,
          name: describeTarget(engine.target),
        }
      : undefined
  if (compare && !local) return
  const chat = { ...createChat('', Date.now()), openRouter: { model, ...(local ? { local } : {}) } }
  set({
    activeChatId: chat.id,
    modelViewOpen: false,
    panelOpen: false,
    routerOpen: null,
    attachProblems: [],
    openChats: { ...get().openChats, [chat.id]: chat },
  })
}

export function openAnswer(messageId: string, action: 'follow' | 'review'): void {
  const state = get()
  const chat = selectActiveChat(state)
  if (!chat?.openRouter?.local || selectStreamingChatId(state)) return
  const index = chat.messages.findIndex((m) => m.id === messageId)
  const answer = chat.messages[index]
  if (answer?.role !== 'assistant' || !answer.lane || !answer.content) return
  const cloud = action === 'follow' ? answer.lane === 'openrouter' : answer.lane === 'local'
  if (!cloud && !matchesLocal(state.engine, chat.openRouter.local)) {
    showNotice(t('router.loadLocal', { model: chat.openRouter.local.name }))
    return
  }
  if (action === 'review') {
    const draft: Chat = {
      ...createChat('', Date.now()),
      ...(cloud ? { openRouter: { model: chat.openRouter.model } } : {}),
    }
    set({
      activeChatId: draft.id,
      openChats: { ...state.openChats, [draft.id]: draft },
      panelOpen: false,
      modelViewOpen: false,
      attachProblems: [],
    })
    setDraft(draft.id, `${t('router.reviewPrompt')}\n\n${answer.content}`)
    return
  }
  const next: Chat = {
    ...createChat(chat.title, Date.now()),
    title: `${chat.title} · ${cloud ? chat.openRouter.model.name : chat.openRouter.local.name}`,
    ...(cloud ? { openRouter: { model: chat.openRouter.model } } : {}),
    messages: chat.messages
      .slice(0, index + 1)
      .filter((m) => m.role === 'user' || m.lane === answer.lane)
      .map((m) => (!cloud && m.role === 'assistant' ? { ...m, lane: undefined } : m)),
  }
  storeChat(next)
  set({ activeChatId: next.id, modelViewOpen: false, panelOpen: false })
}

// --- Start-up -----------------------------------------------------------------

/** Loads the first state and subscribes to changes. Returns a function that unsubscribes. */
export async function startStudio(): Promise<() => void> {
  const api = studio()
  const [
    app,
    settings,
    environment,
    engine,
    memoryInUse,
    chats,
    updates,
    library,
    share,
    routerConnected,
  ] = await Promise.all([
    api.app.info(),
    api.settings.get(),
    api.environment.get(),
    api.engine.get(),
    api.engine.memory(),
    api.chats.list(),
    api.updates.get(),
    api.library.get(),
    api.network.getShare(),
    api.openRouter.connected(),
  ])
  applyLanguage(settings, app)
  set({
    started: true,
    routerConnected,
    app,
    settings,
    environment,
    engine,
    memoryInUse,
    chats,
    updates,
    library,
    share,
  })

  const unsubscribe = [
    api.environment.onState(onEnvironmentState),
    api.engine.onState(onEngineState),
    api.engine.onMemory((memoryInUse) => set({ memoryInUse })),
    api.library.onState((library) => set({ library })),
    api.settings.onChange(onSettingsChanged),
    api.chat.onEvent(onChatEvent),
    api.agent.onDocument(({ id, name, data }) => {
      void documentText(name, data).then((result) => api.agent.documentRead(id, result))
    }),
    api.updates.onState((updates) => set({ updates })),
    api.network.onShareState((state) => {
      const { share } = get()
      if (share) set({ share: { ...share, state } })
    }),
    api.onMenuCommand(onMenuCommand),
  ]
  return () => {
    for (const stop of unsubscribe) stop()
  }
}

function onEnvironmentState(environment: EnvironmentState): void {
  const becameReady = environment.phase === 'ready' && get().environment.phase !== 'ready'
  set({ environment })
  // What the engine supports is known now, so look at the chosen model again.
  if (becameReady) void refreshCandidate()
}

function onEngineState(engine: EngineState): void {
  if (engine.phase === 'ready') {
    set({ engine, candidate: null, modelViewOpen: false })
    maybeGreet()
  } else if (engine.phase === 'failed') {
    set({ engine, candidate: engine.target, modelViewOpen: !selectActiveChat(get())?.openRouter })
  } else {
    set({ engine })
  }
}

function onSettingsChanged(incoming: Settings): void {
  // While a settings edit is waiting to be saved, the local copy is newer.
  const modelParams = paramsSaveTimer === null ? incoming.modelParams : get().settings.modelParams
  set({ settings: { ...incoming, modelParams } })
  applyLanguage(incoming, get().app)
}

const MENU_ACTIONS: Record<MenuCommand, () => void> = {
  'new-chat': () => newChat(),
  'open-model': () => void chooseModel(),
  'open-models': () => set({ candidate: null, modelViewOpen: true, settingsOpen: false }),
  'toggle-sidebar': () => toggleSidebar(),
  'toggle-model-panel': () => togglePanel(),
  'open-settings': () => setSettingsOpen(true),
  'open-about': () => openAbout('about'),
  'open-disclaimer': () => openAbout('disclaimer'),
}

function onMenuCommand(command: MenuCommand): void {
  MENU_ACTIONS[command]()
}

// --- Models -------------------------------------------------------------------

export async function chooseModel(): Promise<void> {
  const model = await attempt(() => studio().models.choose())
  if (model) set({ candidate: { model, adapter: null }, modelViewOpen: true })
}

/** Opens a model used before or in the models folder, with its adapter if it had one, for review. */
export async function openModel(
  modelPath: string,
  adapterPath: string | null = null,
): Promise<void> {
  const target = await attempt(async () => {
    const model = await studio().models.inspect(modelPath)
    const adapter = adapterPath ? await studio().adapters.inspect(modelPath, adapterPath) : null
    return { model, adapter }
  })
  if (target) set({ candidate: target, modelViewOpen: true })
}

// --- Models on other computers -------------------------------------------------

export function setConnectOpen(connectOpen: boolean): void {
  set({ connectOpen })
}

/** Asks the server at an address which app it is and which models it offers. */
export function probeServer(address: string, key: string): Promise<ServerSummary> {
  return studio().network.probe({ address, key: key || null })
}

/**
 * Uses a model a server on another computer offers, in place of any loaded
 * here. `key` is the access key typed for it; null uses the one saved.
 */
export async function connectRemote(
  baseUrl: string,
  modelId: string,
  key: string | null,
): Promise<void> {
  await studio().network.connect({ baseUrl, modelId, key })
  set({ connectOpen: false, candidate: null })
}

/** Uses a remote model again from the list of models used before; problems become a notice. */
export function reconnectRemote(baseUrl: string, modelId: string): void {
  void attempt(() => connectRemote(baseUrl, modelId, null))
}

export function findServers(scan: boolean): Promise<FoundServer[]> {
  return studio().network.find({ scan })
}

export async function loadShare(): Promise<void> {
  const share = await attempt(() => studio().network.getShare())
  if (share) set({ share })
}

export async function setSharing(enabled: boolean): Promise<void> {
  const share = await attempt(() => studio().network.setShare(enabled))
  if (share) set({ share })
}

export async function newShareKey(): Promise<void> {
  const share = await attempt(() => studio().network.newShareKey())
  if (share) set({ share })
}

// --- Running in the background ---------------------------------------------------

export function setMenuBar(menuBar: boolean): void {
  void saveSettings({ menuBar })
}

export function setStartInMenuBar(startInMenuBar: boolean): void {
  void saveSettings({ startInMenuBar })
}

export function setStartupModel(startupModel: StartupModel | null): void {
  void saveSettings({ startupModel })
}

/** Another llama.cpp build: the app core downloads it at once. */
export function setLlamaBackend(llamaBackend: BackendChoice): void {
  void saveSettings({ llamaBackend })
}

/** Asks the system whether the app opens at login; the user may have changed it there. */
export async function loadLoginItem(): Promise<void> {
  const loginItem = await attempt(() => studio().app.loginItem())
  if (loginItem) set({ loginItem })
}

export async function setOpenAtLogin(enabled: boolean): Promise<void> {
  const loginItem = await attempt(() => studio().app.setLoginItem(enabled))
  if (loginItem) set({ loginItem })
}

export function openLoginItems(): void {
  void attempt(() => studio().app.openLoginItems())
}

/** Opens the user's email app with a report of a reply. */
export function sendReport(report: Report): void {
  void attempt(() => studio().app.sendReport(report))
}

// --- Downloads ----------------------------------------------------------------

/** Starts, queues, continues or retries a download from the list. */
export function downloadModel(catalogId: string): void {
  void attempt(() => studio().library.download(catalogId))
}

/** Stops a download and deletes what it saved. */
export function cancelDownload(catalogId: string): void {
  void attempt(() => studio().library.cancel(catalogId))
}

/** Deletes a model folder from the models folder. */
export function deleteModel(modelPath: string): void {
  void attempt(() => studio().library.delete(modelPath))
}

/** Takes a model off the list of models used before, and leaves its files alone. */
export function forgetModel(modelPath: string, adapterPath: string | null): void {
  void attempt(() => studio().models.forget(modelPath, adapterPath))
}

export function chooseModelsFolder(): void {
  void attempt(() => studio().library.chooseFolder())
}

export function showModelsFolder(): void {
  void attempt(() => studio().library.showFolder())
}

export async function chooseAdapter(): Promise<void> {
  const { candidate } = get()
  if (!candidate) return
  const adapter = await attempt(() => studio().adapters.choose(candidate.model.path))
  if (adapter) set({ candidate: { ...candidate, adapter } })
}

export function removeAdapter(): void {
  const { candidate } = get()
  if (candidate) set({ candidate: { ...candidate, adapter: null } })
}

export function clearCandidate(): void {
  set({ candidate: null })
}

async function refreshCandidate(): Promise<void> {
  const { candidate } = get()
  if (!candidate) return
  const model = await attempt(() => studio().models.inspect(candidate.model.path))
  if (model && get().candidate === candidate) set({ candidate: { ...candidate, model } })
}

export async function loadCandidate(): Promise<void> {
  const { candidate, settings } = get()
  if (!candidate) return
  await attempt(() =>
    studio().engine.load({
      modelPath: candidate.model.path,
      adapterPath: candidate.adapter?.path ?? null,
      params: paramsFor(candidate.model, settings),
    }),
  )
}

/**
 * Loads the loaded model again with its current settings. llama.cpp sets the
 * context aside as it loads, so a longer one needs this.
 */
export async function reloadModel(): Promise<void> {
  const { engine, settings } = get()
  if (engine.phase !== 'ready' || engine.target.model.remote) return
  const { model, adapter } = engine.target
  await attempt(() =>
    studio().engine.load({
      modelPath: model.path,
      adapterPath: adapter?.path ?? null,
      params: paramsFor(model, settings),
    }),
  )
}

/** Unloads the model, or cancels a load in progress. */
export async function unloadModel(): Promise<void> {
  set({ panelOpen: false })
  await attempt(() => studio().engine.unload())
}

// --- Generation settings ------------------------------------------------------

const PARAMS_SAVE_DELAY_MS = 300
let paramsSaveTimer: ReturnType<typeof setTimeout> | null = null

/** Changes settings for a model. The screen updates at once; the save is debounced. */
export function updateParams(model: ModelInfo, patch: Partial<GenerationParams>): void {
  const { settings } = get()
  const params = reconcileParams(model, { ...paramsFor(model, settings), ...patch })
  const modelParams = { ...settings.modelParams, [model.path]: params }
  set({ settings: { ...settings, modelParams } })

  if (paramsSaveTimer) clearTimeout(paramsSaveTimer)
  paramsSaveTimer = setTimeout(() => {
    paramsSaveTimer = null
    void attempt(() => studio().settings.update({ modelParams: get().settings.modelParams }))
  }, PARAMS_SAVE_DELAY_MS)
}

export function resetParams(model: ModelInfo): void {
  const systemPrompt = paramsFor(model, get().settings).systemPrompt
  updateParams(model, {
    ...reconcileParams(model, undefined),
    memorySaverGB: 0,
    compactMemory: false,
    systemPrompt,
  })
}

// --- Settings and layout ------------------------------------------------------

/** Sets the language everywhere: the text catalogue, the page and the layout direction. */
function applyLanguage(settings: Settings, app: AppInfo | null): void {
  const locale = resolveLocale(settings.language, app?.deviceLanguages ?? [])
  setLocale(locale)
  document.documentElement.lang = locale
  document.documentElement.dir = textDirection(locale)
  if (get().locale !== locale) set({ locale })
}

export async function setLanguage(language: LanguageSetting): Promise<void> {
  // The app core switches its own language before it answers.
  await saveSettings({ language })
  applyLanguage(get().settings, get().app)
  // The notes on a chosen model come from the app core, so ask for them again.
  void refreshCandidate()
}

/** Languages written right to left, by the first part of their tag. */
const RIGHT_TO_LEFT_LANGUAGES = /^(ar|he|fa|ur|ps|sd|ug|yi|dv)\b/i

/**
 * Whether the Mac window buttons are at the start of the layout.
 *
 * macOS puts them on the left, or on the right when the system language is
 * written right to left. The app's layout follows the app's own language. The
 * two agree unless someone picks, say, Arabic on an English Mac.
 */
export function selectWindowButtonsAtStart(state: StudioState): boolean {
  const systemIsRightToLeft = RIGHT_TO_LEFT_LANGUAGES.test(state.app?.deviceLanguages[0] ?? '')
  const layoutIsRightToLeft = textDirection(state.locale) === 'rtl'
  return systemIsRightToLeft === layoutIsRightToLeft
}

/** Whether the first-launch step still has to be shown. */
export function selectNeedsWelcome(state: StudioState): boolean {
  return state.settings.acceptedDisclaimer !== ABOUT.disclaimerVersion
}

export function acceptDisclaimer(): void {
  void saveSettings({ acceptedDisclaimer: ABOUT.disclaimerVersion })
}

export function setGreetOnLoad(greetOnLoad: boolean): void {
  void saveSettings({ greetOnLoad })
}

export function setCheckForUpdates(checkForUpdates: boolean): void {
  void saveSettings({ checkForUpdates })
}

export function checkForUpdates(): void {
  void attempt(() => studio().updates.check())
}

/** Restarts into a downloaded update, or opens the download page. */
export function installUpdate(): void {
  void attempt(() => studio().updates.install())
}

export function setTheme(theme: Theme): void {
  void saveSettings({ theme })
}

export function setApiPort(apiPort: number): void {
  void saveSettings({ apiPort })
}

export function toggleSidebar(): void {
  void saveSettings({ sidebarOpen: !get().settings.sidebarOpen })
}

async function saveSettings(patch: Partial<Settings>): Promise<void> {
  set({ settings: { ...get().settings, ...patch } })
  await attempt(() => studio().settings.update(patch))
}

export function togglePanel(): void {
  set({ panelOpen: !get().panelOpen })
}

export function setPanelOpen(panelOpen: boolean): void {
  set({ panelOpen })
}

export function setSettingsOpen(settingsOpen: boolean): void {
  set({ settingsOpen })
}

/** Opens the About dialog on a page, or closes it with null. */
export function openAbout(aboutPage: AboutPage | null): void {
  set({ aboutPage })
}

export function setModelViewOpen(modelViewOpen: boolean): void {
  set({ modelViewOpen })
}

let noticeTimer: ReturnType<typeof setTimeout> | null = null

export function showNotice(notice: string): void {
  set({ notice })
  if (noticeTimer) clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => set({ notice: null }), 4000)
}

// --- Chats --------------------------------------------------------------------

export function newChat(): void {
  set({ activeChatId: null, modelViewOpen: false })
}

export async function openChat(id: string): Promise<void> {
  if (!get().openChats[id]) {
    const chat = await attempt(() => studio().chats.get(id))
    if (!chat) return
    set({ openChats: { ...get().openChats, [id]: chat } })
  }
  set({ activeChatId: id, modelViewOpen: false })
}

export async function deleteChat(id: string): Promise<void> {
  const state = get()
  if (selectStreamingChatId(state) === id) stopChat(id)
  const { [id]: _removed, ...openChats } = state.openChats
  set({
    openChats,
    drafts: Object.fromEntries(Object.entries(state.drafts).filter(([key]) => key !== id)),
    pendingFiles: Object.fromEntries(
      Object.entries(state.pendingFiles).filter(([key]) => key !== id),
    ),
    chats: state.chats.filter((chat) => chat.id !== id),
    activeChatId: state.activeChatId === id ? null : state.activeChatId,
  })
  await attempt(() => studio().chats.delete(id))
}

export function storeChat(chat: Chat): void {
  const state = get()
  // A chat that holds only a greeting stays in memory until the user writes in it,
  // so loading a model never adds an empty chat to the list.
  if (chat.id === greetingChatId) {
    set({ openChats: { ...state.openChats, [chat.id]: chat } })
    return
  }
  set({
    openChats: { ...state.openChats, [chat.id]: chat },
    chats: upsertSummary(state.chats, chat),
  })
  void attempt(() => studio().chats.save(chat))
}

// --- Replies ------------------------------------------------------------------

/**
 * The files attached to the open draft, once all are read. Null while any is
 * still being read, or when it holds images and the model reads none.
 */
export function selectDraftAttachments(state: StudioState): Attachment[] | null {
  const files = state.pendingFiles[selectDraftKey(state)] ?? []
  const attachments = files.flatMap((file) => (file.attachment ? [file.attachment] : []))
  if (attachments.length < files.length) return null
  if (!selectAcceptsImages(state) && attachments.some(isImage)) return null
  return attachments
}

export function setDraft(key: string, text: string): void {
  const state = get()
  const drafts = { ...state.drafts, [key]: text }
  const chat = state.openChats[key]
  if (!chat || chat.messages.length) {
    set({ drafts })
    return
  }
  // An unsent hosted or review draft can be revisited from the sidebar during this session.
  const updated = { ...chat, title: titleFrom(text), updatedAt: Date.now() }
  set({
    drafts,
    openChats: { ...state.openChats, [key]: updated },
    chats: text.trim()
      ? upsertSummary(state.chats, updated)
      : state.chats.filter((c) => c.id !== key),
  })
}

/** Sends a message in the open chat, with the files attached to it, and starts the reply. */
export async function sendMessage(text: string): Promise<void> {
  const content = text.trim()
  const state = get()
  const attachments = selectDraftAttachments(state)
  if (!attachments || (!content && attachments.length === 0)) return
  if (selectStreamingChatId(state) || !canSendInChat(state) || selectAgentProblem(state)) return
  const now = Date.now()
  // A message of files alone is named after the first of them.
  const label = content || (attachments[0]?.name ?? '')
  const open = selectActiveChat(state) ?? createChat(label, now)
  // The first message names a chat that so far held only a greeting, and makes it one to keep.
  const chat =
    !open.messages.length || open.id === greetingChatId
      ? { ...open, title: titleFrom(label) }
      : open
  if (chat.id === greetingChatId) greetingChatId = null
  const { [selectDraftKey(state)]: _sent, ...pendingFiles } = state.pendingFiles
  const { [selectDraftKey(state)]: _text, ...drafts } = state.drafts
  set({ drafts, pendingFiles, attachProblems: [] })
  await startReply({
    ...chat,
    messages: [...chat.messages, createUserMessage(content, now, attachments)],
  })
}

// --- Attachments ------------------------------------------------------------------

/** Reads files into the open draft. Those that cannot be attached are explained instead. */
export function attachFiles(files: File[]): void {
  const state = get()
  if (!canSendInChat(state) || files.length === 0) return
  const key = selectDraftKey(state)
  const pending = state.pendingFiles[key] ?? []
  const room = Math.max(0, MAX_ATTACHMENTS - pending.length)
  const accepted = files.slice(0, room)
  const added = accepted.map((file) => ({
    id: crypto.randomUUID(),
    name: file.name,
    attachment: null,
  }))
  set({
    pendingFiles: { ...state.pendingFiles, [key]: [...pending, ...added] },
    attachProblems: files.length > room ? [{ name: '', problem: 'tooMany' }] : [],
  })
  const images = selectAcceptsImages(state)
  accepted.forEach((file, index) => {
    const id = added[index]?.id ?? ''
    readAttachment(file, { images }).then(
      (attachment) => changePendingFile(id, (file) => [{ ...file, attachment }]),
      (error: unknown) => {
        changePendingFile(id, () => [])
        const problem = error instanceof AttachmentError ? error.problem : 'unreadable'
        set({ attachProblems: [...get().attachProblems, { name: file.name, problem }] })
      },
    )
  })
}

export function removePendingFile(id: string): void {
  changePendingFile(id, () => [])
}

/** Changes a file in whichever draft it is now, or nothing when it was removed or sent meanwhile. */
function changePendingFile(id: string, change: (file: PendingFile) => PendingFile[]): void {
  const { pendingFiles } = get()
  const draft = Object.entries(pendingFiles).find(([, files]) => files.some((f) => f.id === id))
  if (!draft) return
  const [key, files] = draft
  const changed = files.flatMap((file) => (file.id === id ? change(file) : [file]))
  set({ pendingFiles: { ...pendingFiles, [key]: changed } })
}

export function dismissAttachProblems(): void {
  set({ attachProblems: [] })
}

// --- The greeting -------------------------------------------------------------

/** A greeting is a hello, not an essay. */
const GREETING_REPLY_LENGTH = 512
/** A model that cannot stop thinking is made to answer after this many tokens of it. */
const GREETING_THINKING_LIMIT = 128

/** The chat that holds a greeting and nothing else yet, which is not saved. */
let greetingChatId: string | null = null

/**
 * Has a model that just loaded say hello in an empty chat. The hello runs the
 * whole way a message does, prompt and all, so it also warms the model up: the
 * first real message gets a quick answer, and the chat does not open empty.
 */
function maybeGreet(): void {
  const state = get()
  if (
    !state.settings.greetOnLoad ||
    selectActiveChat(state)?.openRouter ||
    selectStreamingChatId(state) ||
    state.engine.phase !== 'ready'
  )
    return
  const open = selectActiveChat(state)
  if (open?.agent) return
  if (state.drafts[selectDraftKey(state)] || state.pendingFiles[selectDraftKey(state)]?.length)
    return
  // A chat with a conversation in it is left alone; one with only an earlier greeting gets a new one.
  if (open?.messages.some((message) => message.role === 'user')) return
  const now = Date.now()
  const chat = open ?? createChat('', now)
  const greeting: AssistantMessage = { ...createAssistantMessage(now), greeting: true }
  greetingChatId = chat.id
  selectReplyChat({ ...chat, updatedAt: now, messages: [greeting] })
  void launchReply(chat.id, greeting, {
    messages: [{ role: 'user', content: t('greeting.prompt') }],
    params: greetingParams(state.engine.target.model, state.settings),
  })
}

/** The model's own settings, kept short and with as little thinking as it allows. */
function greetingParams(model: ModelInfo, settings: Settings): GenerationParams {
  const params = paramsFor(model, settings)
  const support = model.capabilities.reasoning
  const reasoning = support?.canDisable
    ? { enabled: false, effort: null }
    : { enabled: true, effort: support?.efforts[0] ?? null }
  return {
    ...params,
    reasoning,
    replyLength: Math.min(params.replyLength, GREETING_REPLY_LENGTH),
    thinkingLimit: support && reasoning.enabled ? GREETING_THINKING_LIMIT : null,
  }
}

/**
 * Replaces a message and everything after it, then asks for a new reply. The
 * message keeps its files. Gives whether it went ahead.
 */
export function editMessage(messageId: string, text: string): boolean {
  const content = text.trim()
  const state = get()
  const chat = selectActiveChat(state)
  if (!chat || selectStreamingChatId(state) || !canSendInChat(state)) return false
  const index = chat.messages.findIndex((message) => message.id === messageId)
  const original = chat.messages[index]
  if (original?.role !== 'user') return false
  const attachments = original.attachments ?? []
  if (!content && attachments.length === 0) return false
  if (!agentCanStart(state) || !canDrop(chat.messages.slice(index))) return false
  const kept = chat.messages.slice(0, index)
  void startReply({
    ...chat,
    messages: [...kept, createUserMessage(content, Date.now(), attachments)],
  })
  return true
}

/** Whether the model can work as the chat asks it to. Says why when it cannot. */
function agentCanStart(state: StudioState): boolean {
  const problem = selectAgentProblem(state)
  if (problem) showNotice(problem)
  return problem === null
}

/**
 * Whether replies may be replaced. Files an agent changed would stay changed
 * with nothing left to undo them by, so that comes first.
 */
function canDrop(messages: ChatMessage[]): boolean {
  if (!messages.some(hasOpenChanges)) return true
  showNotice(t('agent.undoFirst'))
  return false
}

type Lane = NonNullable<AssistantMessage['lane']>

function selectReplyChat(chat: Chat): void {
  set({ activeChatId: chat.id, modelViewOpen: false })
  storeChat(chat)
}

/** A retry only repeats the selected model's last answer. */
export async function regenerateReply(messageId: string): Promise<void> {
  const state = get()
  const chat = selectActiveChat(state)
  if (!chat || selectStreamingChatId(state)) return
  const index = chat.messages.findIndex((m) => m.id === messageId)
  const original = chat.messages[index]
  if (
    original?.role !== 'assistant' ||
    chat.messages.slice(index + 1).some((m) => m.role === 'user') ||
    !agentCanStart(state) ||
    !canDrop([original])
  )
    return
  const reply = { ...createReply(chat, Date.now()), lane: original.lane }
  const history = chat.messages.slice(0, index)
  const next = { ...chat, messages: chat.messages.map((m) => (m.id === original.id ? reply : m)) }
  selectReplyChat(next)
  if (chat.agent) {
    await launchAgent(next, reply, history)
    return
  }
  await launchReply(chat.id, reply, {
    messages: toRequestMessages(history, imagesFor(chat, reply.lane), reply.lane),
  })
}

function imagesFor(chat: Chat, lane?: Lane): boolean {
  const { engine } = get()
  return lane === 'openrouter'
    ? chat.openRouter?.model.images === true
    : engine.phase === 'ready' && engine.acceptsImages
}

/** An empty reply, which knows from the start which folder it works in. */
function createReply({ agent, openRouter }: Chat, now: number): AssistantMessage {
  const reply = createAssistantMessage(now)
  return agent && !openRouter?.local
    ? { ...reply, agent: { ...NO_WORK, folder: agent.folder } }
    : reply
}

async function startReply(chat: Chat): Promise<void> {
  const route = chat.openRouter
  const lanes: (Lane | undefined)[] = route
    ? route.local
      ? ['local', 'openrouter']
      : ['openrouter']
    : [undefined]
  const now = Date.now()
  const replies = lanes.map((lane) => ({
    ...createReply(chat, now),
    ...(lane ? { lane } : {}),
  }))
  const [first] = replies
  if (chat.agent && first && !route?.local) {
    const next = { ...chat, updatedAt: now, messages: [...chat.messages, first] }
    selectReplyChat(next)
    await launchAgent(next, first, chat.messages)
    return
  }
  selectReplyChat({ ...chat, updatedAt: now, messages: [...chat.messages, ...replies] })
  await Promise.all(
    replies.map((reply) =>
      launchReply(chat.id, reply, {
        messages: toRequestMessages(chat.messages, imagesFor(chat, reply.lane), reply.lane),
      }),
    ),
  )
}

/**
 * Keeps writing a reply that stopped at the length limit, appending to the same
 * message. The engine continues that message instead of starting a new one, so
 * the answer reads as one piece.
 */
export async function continueReply(): Promise<void> {
  const state = get()
  const chat = selectActiveChat(state)
  if (!chat || chat.openRouter || selectStreamingChatId(state) || state.engine.phase !== 'ready')
    return
  const last = chat.messages.at(-1)
  if (last?.role !== 'assistant' || last.finishReason !== 'length' || last.content === '') return
  const reopened: AssistantMessage = {
    ...last,
    status: 'streaming',
    finishReason: null,
    error: null,
  }
  const reopenedChat = {
    ...chat,
    updatedAt: Date.now(),
    messages: [...chat.messages.slice(0, -1), reopened],
  }
  // The request carries the conversation with the partial answer as its final
  // message, which the engine picks up from.
  selectReplyChat(reopenedChat)
  await launchReply(chat.id, reopened, {
    messages: toRequestMessages(chat.messages, selectAcceptsImages(state)),
    continueLast: true,
  })
}

/** Has the agent write a reply, with every message before it for it to go on from. */
async function launchAgent(
  chat: Chat,
  reply: AssistantMessage,
  before: ChatMessage[],
): Promise<void> {
  const { agent: setup, openRouter: route } = chat
  const asked = before.at(-1)
  if (!setup || asked?.role !== 'user') return
  const state = get()
  const streamId = openStream(chat.id, reply.id)
  try {
    const model = route
      ? hostedModel(route.model)
      : state.engine.phase === 'ready'
        ? state.engine.target.model
        : null
    if (!model) throw new Error(t('chat.error.noModel.message'))
    await studio().agent.start({
      streamId,
      chatId: chat.id,
      messageId: reply.id,
      setup,
      openRouterModel: route?.model.id ?? null,
      history: agentHistory(before.slice(0, -1)),
      ...splitContent(asked, imagesFor(chat, reply.lane)),
      params: paramsFor(model, state.settings),
    })
  } catch (error) {
    finishReply(streamId, { status: 'failed', error: { message: errorMessage(error) } })
  }
}

function openStream(chatId: string, messageId: string): string {
  const streamId = crypto.randomUUID()
  const stream: ActiveStream = {
    streamId,
    chatId,
    messageId,
    reasoningStartedAt: null,
    reading: null,
    writing: null,
    stopRequested: false,
  }
  set({ streams: { ...get().streams, [streamId]: stream } })
  return streamId
}

async function launchReply(
  chatId: string,
  reply: AssistantMessage,
  request: Pick<ChatRequest, 'messages' | 'continueLast'> & { params?: GenerationParams },
): Promise<void> {
  const state = get()
  const route = state.openChats[chatId]?.openRouter
  const streamId = openStream(chatId, reply.id)
  try {
    if (reply.lane === 'openrouter' && route) {
      await studio().openRouter.start(
        route.model.id,
        {
          ...request,
          params: paramsFor(hostedModel(route.model), state.settings),
        },
        streamId,
      )
    } else {
      if (state.engine.phase !== 'ready') throw new Error(t('chat.error.noModel.message'))
      await studio().chat.start(
        {
          ...request,
          params: request.params ?? paramsFor(state.engine.target.model, state.settings),
        },
        streamId,
        route?.local,
      )
    }
  } catch (error) {
    finishReply(streamId, { status: 'failed', error: { message: errorMessage(error) } })
  }
}

function stopChat(chatId: string | null, messageId?: string): void {
  for (const stream of Object.values(get().streams)) {
    if (
      stream.chatId !== chatId ||
      stream.stopRequested ||
      (messageId && stream.messageId !== messageId)
    )
      continue
    set({ streams: { ...get().streams, [stream.streamId]: { ...stream, stopRequested: true } } })
    void attempt(() => studio().chat.stop(stream.streamId))
  }
}

export function stopAnswer(messageId: string): void {
  stopChat(get().activeChatId, messageId)
}

export function stopReply(): void {
  stopChat(get().activeChatId)
}

/** Collect each model's deltas separately, drawing both at most once per frame. */
const pendingDeltas = new Map<string, { content: string; reasoning: string }>()
let frameScheduled = false

function onChatEvent(event: ChatStreamEvent): void {
  const stream = get().streams[event.streamId]
  if (!stream) return
  const id = event.streamId
  switch (event.type) {
    case 'reading':
      changeStream(id, { reading: { processed: event.processed, total: event.total } })
      break
    case 'writing':
      changeStream(id, { reading: null, writing: event.tokens })
      break
    case 'agent-items':
      flushDelta(id)
      changeStream(id, {
        reading: null,
        writing: null,
        ...(event.settled ? { reasoningStartedAt: null } : {}),
      })
      changeReply(id, (message) => withItems(message, event))
      saveSoon(stream.chatId)
      break
    case 'agent-result':
      changeReply(id, (message) => ({
        ...message,
        agent: { ...(message.agent ?? NO_WORK), ...event.result },
      }))
      break
    case 'delta': {
      const delta = pendingDeltas.get(id) ?? { content: '', reasoning: '' }
      delta.content += event.content
      delta.reasoning += event.reasoning
      pendingDeltas.set(id, delta)
      if (frameScheduled) break
      frameScheduled = true
      requestAnimationFrame(() => {
        frameScheduled = false
        for (const id of pendingDeltas.keys()) flushDelta(id)
      })
      break
    }
    case 'done':
      flushDelta(id)
      finishReply(id, {
        status: stream.stopRequested || event.stopped ? 'stopped' : 'complete',
        finishReason: event.finishReason,
        stats: event.stats,
      })
      break
    case 'error':
      flushDelta(id)
      finishReply(id, { status: 'failed', error: event.error })
      break
  }
}

function changeStream(id: string, patch: Partial<ActiveStream>): void {
  const { streams } = get()
  const stream = streams[id]
  if (stream) set({ streams: { ...streams, [id]: { ...stream, ...patch } } })
}

/** Changes the reply a stream is writing, on screen only. */
function changeReply(id: string, change: (message: AssistantMessage) => AssistantMessage): void {
  const state = get()
  const stream = state.streams[id]
  const chat = stream && state.openChats[stream.chatId]
  const message = chat?.messages.find((other) => other.id === stream?.messageId)
  if (!chat || message?.role !== 'assistant') return
  set({ openChats: { ...state.openChats, [chat.id]: replaceMessage(chat, change(message)) } })
}

const SAVE_WORK_EVERY_MS = 3000
let saveWaits = false

/** An agent can work for an hour, so what it has done is saved on the way. */
function saveSoon(chatId: string): void {
  if (saveWaits) return
  saveWaits = true
  setTimeout(() => {
    saveWaits = false
    const chat = get().openChats[chatId]
    if (chat && selectStreamingChatId(get()) === chatId) {
      void attempt(() => studio().chats.save(chat))
    }
  }, SAVE_WORK_EVERY_MS)
}

function flushDelta(id: string): void {
  const delta = pendingDeltas.get(id)
  pendingDeltas.delete(id)
  if (!delta) return
  const { content, reasoning } = delta
  const state = get()
  const stream = state.streams[id]
  const chat = stream && state.openChats[stream.chatId]
  const message = chat?.messages.find((other) => other.id === stream?.messageId)
  if (!stream || !chat || message?.role !== 'assistant') return

  const now = performance.now()
  const reasoningStartedAt = stream.reasoningStartedAt ?? (reasoning ? now : null)
  const answerStarts = message.content === '' && content !== ''
  const updated: AssistantMessage = {
    ...message,
    content: message.content + content,
    reasoning: message.reasoning + reasoning,
    reasoningSeconds:
      answerStarts && reasoningStartedAt !== null
        ? (now - reasoningStartedAt) / 1000
        : message.reasoningSeconds,
  }
  set({
    openChats: { ...state.openChats, [chat.id]: replaceMessage(chat, updated) },
    streams: {
      ...state.streams,
      [id]: { ...stream, reasoningStartedAt, reading: null, writing: null },
    },
  })
}

function finishReply(id: string, result: Partial<AssistantMessage>): void {
  const state = get()
  const { [id]: stream, ...streams } = state.streams
  if (!stream) return
  set({ streams })
  const chat = stream && state.openChats[stream.chatId]
  const message = chat?.messages.find((other) => other.id === stream?.messageId)
  if (!stream || !chat || message?.role !== 'assistant') return

  // A reply that ended while still thinking never set its thinking time.
  const reasoningSeconds =
    message.reasoningSeconds ??
    (stream.reasoningStartedAt !== null
      ? (performance.now() - stream.reasoningStartedAt) / 1000
      : null)
  const finished: AssistantMessage = {
    ...message,
    ...(message.agent ? { agent: endedWork(message.agent) } : {}),
    reasoningSeconds,
    ...result,
  }
  storeChat({ ...replaceMessage(chat, finished), updatedAt: Date.now() })
}

// --- Errors -------------------------------------------------------------------

/** Runs a call to the app core; a failure becomes a notice instead of an unhandled rejection. */
export async function attempt<T>(action: () => Promise<T>): Promise<T | null> {
  try {
    return await action()
  } catch (error) {
    showNotice(errorMessage(error))
    return null
  }
}

/** Electron prefixes errors from the app core with the channel name; show only the message. */
export function errorMessage(error: unknown): string {
  const text = error instanceof Error ? error.message : String(error)
  return text.replace(/^Error invoking remote method '[^']+': (Error: )?/, '')
}

export type { AppError }
