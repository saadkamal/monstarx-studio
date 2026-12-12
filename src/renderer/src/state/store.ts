/**
 * The interface's state and the actions that change it.
 *
 * The app core owns everything durable: settings, chats on disk, the engine.
 * This store mirrors it, adds what only the interface knows (which chat is
 * open, what is being typed) and keeps the two in step through `window.studio`.
 */

import { ABOUT } from '@shared/about'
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
import { reconcileParams } from '@shared/params'
import type { Report } from '@shared/report'
import type {
  AppError,
  AppInfo,
  AssistantMessage,
  Attachment,
  BackendChoice,
  Chat,
  ChatRequest,
  ChatStreamEvent,
  ChatSummary,
  EngineState,
  EnvironmentState,
  FoundServer,
  GenerationParams,
  LibraryState,
  LoadTarget,
  LoginItemState,
  MenuCommand,
  ModelInfo,
  ServerSummary,
  Settings,
  ShareInfo,
  StartupModel,
  Theme,
  UpdateState,
} from '@shared/types'
import { create } from 'zustand'
import { AttachmentError, type AttachmentProblem, readAttachment } from '../lib/attachments'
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
  /** Null for the moment between asking for a reply and the app core naming it. */
  streamId: string | null
  chatId: string
  messageId: string
  reasoningStartedAt: number | null
  /** Progress through a long prompt, before the first token. */
  reading: { processed: number; total: number } | null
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
  stream: ActiveStream | null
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
  stream: null,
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
  return state.engine.phase === 'ready' && state.engine.acceptsImages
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
  return state.stream !== null && state.stream.chatId === state.activeChatId
}

// --- Start-up -----------------------------------------------------------------

/** Loads the first state and subscribes to changes. Returns a function that unsubscribes. */
export async function startStudio(): Promise<() => void> {
  const api = studio()
  const [app, settings, environment, engine, memoryInUse, chats, updates, library, share] =
    await Promise.all([
      api.app.info(),
      api.settings.get(),
      api.environment.get(),
      api.engine.get(),
      api.engine.memory(),
      api.chats.list(),
      api.updates.get(),
      api.library.get(),
      api.network.getShare(),
    ])
  applyLanguage(settings, app)
  set({
    started: true,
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
    set({ engine, candidate: engine.target, modelViewOpen: true })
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

export async function clearMemorySaverCache(modelPath: string): Promise<void> {
  await attempt(() => studio().models.clearMemorySaverCache(modelPath))
  await refreshCandidate()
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
  updateParams(model, { ...reconcileParams(model, undefined), memorySaverGB: 0, systemPrompt })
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
  if (state.stream?.chatId === id) stopReply()
  const { [id]: _removed, ...openChats } = state.openChats
  set({
    openChats,
    chats: state.chats.filter((chat) => chat.id !== id),
    activeChatId: state.activeChatId === id ? null : state.activeChatId,
  })
  await attempt(() => studio().chats.delete(id))
}

function storeChat(chat: Chat): void {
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

/** Sends a message in the open chat, with the files attached to it, and starts the reply. */
export async function sendMessage(text: string): Promise<void> {
  const content = text.trim()
  const state = get()
  const attachments = selectDraftAttachments(state)
  if (!attachments || (!content && attachments.length === 0)) return
  if (state.stream || state.engine.phase !== 'ready') return
  const now = Date.now()
  // A message of files alone is named after the first of them.
  const label = content || (attachments[0]?.name ?? '')
  const open = selectActiveChat(state) ?? createChat(label, now)
  // The first message names a chat that so far held only a greeting, and makes it one to keep.
  const chat = open.id === greetingChatId ? { ...open, title: titleFrom(label) } : open
  if (chat.id === greetingChatId) greetingChatId = null
  const { [selectDraftKey(state)]: _sent, ...pendingFiles } = state.pendingFiles
  set({ pendingFiles, attachProblems: [] })
  await startReply({
    ...chat,
    messages: [...chat.messages, createUserMessage(content, now, attachments)],
  })
}

// --- Attachments ------------------------------------------------------------------

/** Reads files into the open draft. Those that cannot be attached are explained instead. */
export function attachFiles(files: File[]): void {
  const state = get()
  if (state.engine.phase !== 'ready' || files.length === 0) return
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
  const images = state.engine.acceptsImages
  accepted.forEach((file, index) => {
    const id = added[index]?.id ?? ''
    readAttachment(file, { images }).then(
      (attachment) => updatePendingFile(key, id, attachment),
      (error: unknown) => {
        removePendingFile(key, id)
        const problem = error instanceof AttachmentError ? error.problem : 'unreadable'
        set({ attachProblems: [...get().attachProblems, { name: file.name, problem }] })
      },
    )
  })
}

export function removePendingFile(key: string, id: string): void {
  const { pendingFiles } = get()
  const files = pendingFiles[key]
  if (!files) return
  set({ pendingFiles: { ...pendingFiles, [key]: files.filter((file) => file.id !== id) } })
}

function updatePendingFile(key: string, id: string, attachment: Attachment): void {
  const { pendingFiles } = get()
  const files = pendingFiles[key]
  // The file was removed, or its message sent, while it was being read.
  if (!files?.some((file) => file.id === id)) return
  set({
    pendingFiles: {
      ...pendingFiles,
      [key]: files.map((file) => (file.id === id ? { ...file, attachment } : file)),
    },
  })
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
  if (!state.settings.greetOnLoad || state.stream || state.engine.phase !== 'ready') return
  const open = selectActiveChat(state)
  // A chat with a conversation in it is left alone; one with only an earlier greeting gets a new one.
  if (open?.messages.some((message) => message.role === 'user')) return
  const now = Date.now()
  const chat = open ?? createChat('', now)
  const greeting: AssistantMessage = { ...createAssistantMessage(now), greeting: true }
  greetingChatId = chat.id
  void runStream({ ...chat, updatedAt: now, messages: [greeting] }, greeting.id, {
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

/** Replaces a message and everything after it, then asks for a new reply. The message keeps its files. */
export async function editMessage(messageId: string, text: string): Promise<void> {
  const content = text.trim()
  const state = get()
  const chat = selectActiveChat(state)
  if (!chat || state.stream || state.engine.phase !== 'ready') return
  const index = chat.messages.findIndex((message) => message.id === messageId)
  const original = chat.messages[index]
  if (original?.role !== 'user') return
  const attachments = original.attachments ?? []
  if (!content && attachments.length === 0) return
  const kept = chat.messages.slice(0, index)
  await startReply({
    ...chat,
    messages: [...kept, createUserMessage(content, Date.now(), attachments)],
  })
}

/** Throws away the last reply and asks again. */
export async function regenerateReply(): Promise<void> {
  const state = get()
  const chat = selectActiveChat(state)
  if (!chat || state.stream || state.engine.phase !== 'ready') return
  const last = chat.messages.at(-1)
  if (last?.role !== 'assistant') return
  await startReply({ ...chat, messages: chat.messages.slice(0, -1) })
}

/** `chat` ends with the user message to answer. */
async function startReply(chat: Chat): Promise<void> {
  const reply = createAssistantMessage(Date.now())
  const withReply = { ...chat, updatedAt: Date.now(), messages: [...chat.messages, reply] }
  await runStream(withReply, reply.id, {
    messages: toRequestMessages(chat.messages, selectAcceptsImages(get())),
  })
}

/**
 * Keeps writing a reply that stopped at the length limit, appending to the same
 * message. The engine continues that message instead of starting a new one, so
 * the answer reads as one piece.
 */
export async function continueReply(): Promise<void> {
  const state = get()
  const chat = selectActiveChat(state)
  if (!chat || state.stream || state.engine.phase !== 'ready') return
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
  await runStream(reopenedChat, last.id, {
    messages: toRequestMessages(chat.messages, selectAcceptsImages(state)),
    continueLast: true,
  })
}

/** Streams a reply into `messageId`, which `chat` already holds as an empty or partial message. */
async function runStream(
  chat: Chat,
  messageId: string,
  request: {
    messages: ChatRequest['messages']
    continueLast?: boolean
    /** Settings for this reply only, instead of the model's own. */
    params?: GenerationParams
  },
): Promise<void> {
  const { engine, settings } = get()
  if (engine.phase !== 'ready') return
  set({
    activeChatId: chat.id,
    modelViewOpen: false,
    stream: {
      streamId: null,
      chatId: chat.id,
      messageId,
      reasoningStartedAt: null,
      reading: null,
      stopRequested: false,
    },
  })
  storeChat(chat)

  try {
    const streamId = await studio().chat.start({
      messages: request.messages,
      params: request.params ?? paramsFor(engine.target.model, settings),
      continueLast: request.continueLast,
    })
    const stream = get().stream
    if (stream?.messageId !== messageId) return
    set({ stream: { ...stream, streamId } })
    // Stop was pressed before the reply had an id to stop.
    if (stream.stopRequested) void studio().chat.stop(streamId)
  } catch (error) {
    finishReply({ status: 'failed', error: { message: errorMessage(error) } })
  }
}

export function stopReply(): void {
  const { stream } = get()
  if (!stream || stream.stopRequested) return
  set({ stream: { ...stream, stopRequested: true } })
  if (stream.streamId) void studio().chat.stop(stream.streamId)
}

/** Text that has arrived since the last frame was drawn. */
const pendingDelta = { content: '', reasoning: '' }
let deltaFrame: number | null = null

function onChatEvent(event: ChatStreamEvent): void {
  const { stream } = get()
  if (!stream || (stream.streamId !== null && stream.streamId !== event.streamId)) return
  switch (event.type) {
    case 'reading':
      set({ stream: { ...stream, reading: { processed: event.processed, total: event.total } } })
      break
    case 'delta':
      // Tokens arrive faster than the screen refreshes; draw them once per frame.
      pendingDelta.content += event.content
      pendingDelta.reasoning += event.reasoning
      deltaFrame ??= requestAnimationFrame(flushDelta)
      break
    case 'done':
      flushDelta()
      finishReply({
        status: stream.stopRequested ? 'stopped' : 'complete',
        finishReason: event.finishReason,
        stats: event.stats,
      })
      break
    case 'error':
      flushDelta()
      finishReply({ status: 'failed', error: event.error })
      break
  }
}

function flushDelta(): void {
  if (deltaFrame !== null) cancelAnimationFrame(deltaFrame)
  deltaFrame = null
  const { content, reasoning } = pendingDelta
  pendingDelta.content = ''
  pendingDelta.reasoning = ''
  if (!content && !reasoning) return

  const state = get()
  const { stream } = state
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
    stream: { ...stream, reasoningStartedAt, reading: null },
  })
}

function finishReply(result: Partial<AssistantMessage>): void {
  const state = get()
  const { stream } = state
  set({ stream: null })
  const chat = stream && state.openChats[stream.chatId]
  const message = chat?.messages.find((other) => other.id === stream?.messageId)
  if (!stream || !chat || message?.role !== 'assistant') return

  // A reply that ended while still thinking never set its thinking time.
  const reasoningSeconds =
    message.reasoningSeconds ??
    (stream.reasoningStartedAt !== null
      ? (performance.now() - stream.reasoningStartedAt) / 1000
      : null)
  const finished: AssistantMessage = { ...message, reasoningSeconds, ...result }
  storeChat({ ...replaceMessage(chat, finished), updatedAt: Date.now() })
}

// --- Errors -------------------------------------------------------------------

/** Runs a call to the app core; a failure becomes a notice instead of an unhandled rejection. */
async function attempt<T>(action: () => Promise<T>): Promise<T | null> {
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
