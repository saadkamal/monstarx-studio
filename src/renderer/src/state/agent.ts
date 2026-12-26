/** What the interface does with agent chats and connectors, on top of the store. */

import { t } from '@shared/i18n'
import type { AgentAnswer, AgentMode, AgentWork, Chat, ConnectorDraft } from '@shared/types'
import { createChat } from '../lib/chat'
import {
  attempt,
  NEW_CHAT_DRAFT,
  type StudioState,
  selectActiveChat,
  selectStreamingChatId,
  setDraft,
  showNotice,
  storeChat,
  useStudio,
} from './store'

const get = useStudio.getState
const set = useStudio.setState
const studio = () => window.studio

/** The stores do not allow an app to run the commands an agent needs. */
export function selectAgentsAvailable(state: StudioState): boolean {
  return state.app !== null && !state.app.store
}

/** Whether the agent at work waits for the user. */
export function selectIsAsking(state: StudioState): boolean {
  const chat = state.openChats[selectStreamingChatId(state) ?? '']
  const last = chat?.messages.at(-1)
  const step = last?.role === 'assistant' ? last.agent?.items.at(-1) : undefined
  return step?.kind === 'step' && step.status === 'asking'
}

// --- The folder ------------------------------------------------------------------

export async function recentFolders(): Promise<string[]> {
  return (await attempt(() => studio().agent.folders())) ?? []
}

export async function chooseAgentFolder(): Promise<void> {
  const folder = await attempt(() => studio().agent.chooseFolder())
  if (folder) workIn(folder)
}

export async function makeAgentFolder(): Promise<void> {
  const folder = await attempt(() => studio().agent.newFolder())
  if (folder) workIn(folder)
}

/** Has the open chat, or a new one, work in a folder. */
export function workIn(folder: string): void {
  const state = get()
  const open = selectActiveChat(state)
  if (open) {
    changeSetup(open, { folder, mode: open.agent?.mode ?? 'ask' })
    return
  }
  const chat: Chat = { ...createChat('', Date.now()), agent: { folder, mode: 'ask' } }
  // What was typed for the new chat goes with it.
  const { [NEW_CHAT_DRAFT]: text, ...drafts } = state.drafts
  const { [NEW_CHAT_DRAFT]: files, ...pendingFiles } = state.pendingFiles
  set({
    activeChatId: chat.id,
    openChats: { ...state.openChats, [chat.id]: chat },
    drafts: text === undefined ? drafts : { ...drafts, [chat.id]: text },
    pendingFiles: files === undefined ? pendingFiles : { ...pendingFiles, [chat.id]: files },
  })
  // This also lists the chat, so that it can be found again before it is sent.
  if (text?.trim()) setDraft(chat.id, text)
}

export function setAgentMode(mode: AgentMode): void {
  const chat = selectActiveChat(get())
  if (chat?.agent) changeSetup(chat, { ...chat.agent, mode })
}

export function turnAgentOff(): void {
  const chat = selectActiveChat(get())
  if (chat?.agent) changeSetup(chat, undefined)
}

function changeSetup(chat: Chat, agent: Chat['agent']): void {
  if (selectStreamingChatId(get()) === chat.id) return
  const { agent: _before, ...rest } = chat
  const next: Chat = agent ? { ...rest, agent } : rest
  // A chat nothing was sent in yet is not saved.
  if (chat.messages.length === 0) set({ openChats: { ...get().openChats, [chat.id]: next } })
  else storeChat(next)
}

/** Shows a file a reply changed in Finder or Explorer. */
export function showAgentFile(messageId: string, path: string): void {
  const folder = folderOf(messageId)
  if (folder) void attempt(() => studio().agent.show(folder, path))
}

/** The folder a reply worked in. The chat may work in another by now, or in none. */
function folderOf(messageId: string): string | undefined {
  const chat = selectActiveChat(get())
  const reply = chat?.messages.find((message) => message.id === messageId)
  return (reply?.role === 'assistant' && reply.agent?.folder) || chat?.agent?.folder
}

// --- A reply ---------------------------------------------------------------------

export function answerStep(messageId: string, stepId: string, answer: AgentAnswer): void {
  const stream = Object.values(get().streams).find((each) => each.messageId === messageId)
  if (stream) void attempt(() => studio().agent.answer(stream.streamId, stepId, answer))
}

/** Puts back the files a reply changed. */
export async function undoReply(messageId: string): Promise<void> {
  const chat = selectActiveChat(get())
  const folder = folderOf(messageId)
  if (!chat || !folder) return
  const result = await attempt(() => studio().agent.undo(chat.id, messageId, folder))
  if (!result) return
  const { gone, skipped, replaced } = result
  if (gone) showNotice(t('agent.error.nothingToUndo'))
  else if (replaced) {
    showNotice(
      !replaced.trashed
        ? t('agent.replaced.folder', { name: replaced.name })
        : get().app?.platform === 'win32'
          ? t('agent.replaced.recycleBin', { name: replaced.name })
          : t('agent.replaced.trash', { name: replaced.name }),
    )
  }
  const now = get().openChats[chat.id]
  if (!now) return
  const outcome: Partial<AgentWork> = gone
    ? { changedFiles: 0 }
    : skipped.length > 0
      ? { left: skipped, changedFiles: skipped.length }
      : { undone: true, left: undefined }
  storeChat({
    ...now,
    messages: now.messages.map((message) =>
      message.id === messageId && message.role === 'assistant' && message.agent
        ? { ...message, agent: { ...message.agent, ...outcome } }
        : message,
    ),
  })
}

// --- Connectors --------------------------------------------------------------------

export async function loadConnectors(): Promise<void> {
  const connectors = await attempt(() => studio().connectors.list())
  if (connectors) set({ connectors })
}

/**
 * Saves a connector and tries it out. Throws when it cannot be saved, and
 * gives false when the user did not let its program start after all.
 */
export async function saveConnector(draft: ConnectorDraft): Promise<boolean> {
  const connectors = await studio().connectors.save(draft)
  if (connectors) set({ connectors })
  return connectors !== null
}

export async function enableConnector(id: string, enabled: boolean): Promise<void> {
  const connectors = await attempt(() => studio().connectors.enable(id, enabled))
  if (connectors) set({ connectors })
}

export async function deleteConnector(id: string): Promise<void> {
  const connectors = await attempt(() => studio().connectors.delete(id))
  if (connectors) set({ connectors })
}

export async function checkConnector(id: string, signIn: boolean): Promise<void> {
  const connectors = await attempt(() => studio().connectors.check(id, { signIn }))
  if (connectors) set({ connectors })
}
