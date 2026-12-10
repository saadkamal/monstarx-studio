/**
 * The interface's state and the actions that change it.
 *
 * The app core owns everything durable: settings, chats on disk, the engine.
 * This store mirrors it, adds what only the interface knows (which chat is
 * open, what is being typed) and keeps the two in step through `window.studio`.
 */

import { ABOUT } from '@shared/about'
import {
  DEFAULT_LOCALE,
  type LanguageSetting,
  type LocaleCode,
  resolveLocale,
  setLocale,
  textDirection,
} from '@shared/i18n'
import { reconcileParams } from '@shared/params'
import type {
  AppError,
  AppInfo,
  AssistantMessage,
  Chat,
  ChatRequest,
  ChatStreamEvent,
  ChatSummary,
  EngineState,
  EnvironmentState,
  GenerationParams,
  LoadTarget,
  MenuCommand,
  ModelInfo,
  RecentModel,
  Settings,
  Theme,
  UpdateState,
} from '@shared/types'
import { create } from 'zustand'
import {
  createAssistantMessage,
  createChat,
  createUserMessage,
  replaceMessage,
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
}

const EMPTY_SETTINGS: Settings = {
  theme: 'system',
  apiPort: 8080,
  customPython: null,
  recentModels: [],
  modelParams: {},
  sidebarOpen: true,
  checkForUpdates: true,
  language: 'system',
  acceptedDisclaimer: null,
}

export const useStudio = create<StudioState>(() => ({
  started: false,
  locale: DEFAULT_LOCALE,
  app: null,
  settings: EMPTY_SETTINGS,
  environment: { phase: 'missing' },
  updates: { phase: 'disabled' },
  engine: { phase: 'idle' },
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
}))

const get = useStudio.getState
const set = useStudio.setState
const studio = () => window.studio

// --- Selectors ----------------------------------------------------------------

export function selectActiveChat(state: StudioState): Chat | null {
  return state.activeChatId ? (state.openChats[state.activeChatId] ?? null) : null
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
  const [app, settings, environment, engine, chats, updates] = await Promise.all([
    api.app.info(),
    api.settings.get(),
    api.environment.get(),
    api.engine.get(),
    api.chats.list(),
    api.updates.get(),
  ])
  applyLanguage(settings, app)
  set({ started: true, app, settings, environment, engine, chats, updates })

  const unsubscribe = [
    api.environment.onState(onEnvironmentState),
    api.engine.onState(onEngineState),
    api.settings.onChange(onSettingsChanged),
    api.chat.onEvent(onChatEvent),
    api.updates.onState((updates) => set({ updates })),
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

export async function chooseRecentModel(recent: RecentModel): Promise<void> {
  const target = await attempt(async () => {
    const model = await studio().models.inspect(recent.modelPath)
    const adapter = recent.adapterPath
      ? await studio().adapters.inspect(recent.modelPath, recent.adapterPath)
      : null
    return { model, adapter }
  })
  if (target) set({ candidate: target, modelViewOpen: true })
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
  updateParams(model, { ...reconcileParams(model, undefined), systemPrompt })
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
  set({
    openChats: { ...state.openChats, [chat.id]: chat },
    chats: upsertSummary(state.chats, chat),
  })
  void attempt(() => studio().chats.save(chat))
}

// --- Replies ------------------------------------------------------------------

/** Sends a message in the open chat and starts the reply. */
export async function sendMessage(text: string): Promise<void> {
  const content = text.trim()
  const state = get()
  if (!content || state.stream || state.engine.phase !== 'ready') return
  const now = Date.now()
  const chat = selectActiveChat(state) ?? createChat(content, now)
  await startReply({ ...chat, messages: [...chat.messages, createUserMessage(content, now)] })
}

/** Replaces a message and everything after it, then asks for a new reply. */
export async function editMessage(messageId: string, text: string): Promise<void> {
  const content = text.trim()
  const state = get()
  const chat = selectActiveChat(state)
  if (!content || !chat || state.stream || state.engine.phase !== 'ready') return
  const index = chat.messages.findIndex((message) => message.id === messageId)
  if (index === -1) return
  const kept = chat.messages.slice(0, index)
  await startReply({ ...chat, messages: [...kept, createUserMessage(content, Date.now())] })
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
  await runStream(withReply, reply.id, { messages: toRequestMessages(chat.messages) })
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
    messages: toRequestMessages(chat.messages),
    continueLast: true,
  })
}

/** Streams a reply into `messageId`, which `chat` already holds as an empty or partial message. */
async function runStream(
  chat: Chat,
  messageId: string,
  request: { messages: ChatRequest['messages']; continueLast?: boolean },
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
      params: paramsFor(engine.target.model, settings),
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
