/** The list of chats, with New chat on top and Models and Settings at the bottom. */

import { t } from '@shared/i18n'
import type { ChatSummary } from '@shared/types'
import clsx from 'clsx'
import { Box, Cloud, Columns2, Folder, PanelLeft, Settings, SquarePen, Trash2 } from 'lucide-react'
import { type ReactNode, useEffect, useMemo, useState } from 'react'
import { groupByDay } from '../lib/chat'
import { selectIsAsking } from '../state/agent'
import {
  deleteChat,
  installUpdate,
  newChat,
  openChat,
  selectStreamingChatId,
  setModelViewOpen,
  setRouterOpen,
  setSettingsOpen,
  toggleSidebar,
  useStudio,
} from '../state/store'
import { Button, IconButton } from './ui'

export const SIDEBAR_WIDTH = 248

export function Sidebar() {
  const open = useStudio((state) => state.settings.sidebarOpen)
  const chats = useStudio((state) => state.chats)
  const activeChatId = useStudio((state) => state.activeChatId)
  const streamingChatId = useStudio(selectStreamingChatId)
  const asking = useStudio(selectIsAsking)
  const isMac = useStudio((state) => state.app?.platform === 'darwin')
  const groups = useMemo(() => groupByDay(chats, new Date()), [chats])

  return (
    <aside
      aria-label={t('sidebar.label')}
      aria-hidden={!open}
      inert={!open}
      style={{ width: open ? SIDEBAR_WIDTH : 0 }}
      className="shrink-0 overflow-hidden bg-sidebar transition-[width] duration-200 ease-out"
    >
      <div className="flex h-full flex-col" style={{ width: SIDEBAR_WIDTH }}>
        {/* The window buttons sit in this strip on a Mac. */}
        <div className="drag flex h-12 shrink-0 items-center justify-end px-2.5">
          {isMac && (
            <IconButton label={t('sidebar.hide')} onClick={toggleSidebar}>
              <PanelLeft size={16} className="rtl:-scale-x-100" />
            </IconButton>
          )}
        </div>

        <div className="px-2.5">
          <NavButton
            icon={<SquarePen size={15} />}
            onClick={newChat}
            hint={isMac ? '⌘N' : 'Ctrl N'}
          >
            {t('sidebar.newChat')}
          </NavButton>
          <NavButton icon={<Cloud size={15} />} onClick={() => setRouterOpen(true)}>
            OpenRouter
          </NavButton>
        </div>

        <nav className="mt-3 min-h-0 flex-1 overflow-y-auto px-2.5 pb-2">
          {groups.length === 0 && <p className="px-2.5 pt-1 text-faint">{t('sidebar.empty')}</p>}
          {groups.map((group) => (
            <section key={group.label} className="mb-4">
              <h2 className="mb-1 px-2.5 font-medium text-[11.5px] text-faint">{group.label}</h2>
              {group.chats.map((chat) => (
                <ChatRow
                  key={chat.id}
                  chat={chat}
                  active={chat.id === activeChatId}
                  streaming={chat.id === streamingChatId}
                  asking={asking && chat.id === streamingChatId}
                />
              ))}
            </section>
          ))}
        </nav>

        <UpdateNotice />

        <div className="flex flex-col gap-0.5 px-2.5 pb-2.5">
          <NavButton icon={<Box size={15} />} onClick={() => setModelViewOpen(true)}>
            {t('sidebar.models')}
          </NavButton>
          <NavButton icon={<Settings size={15} />} onClick={() => setSettingsOpen(true)}>
            {t('sidebar.settings')}
          </NavButton>
        </div>
      </div>
    </aside>
  )
}

/** Appears only when a new version is waiting for the user. */
function UpdateNotice() {
  const updates = useStudio((state) => state.updates)
  if (updates.phase !== 'ready' && updates.phase !== 'available') return null
  const ready = updates.phase === 'ready'
  return (
    <div className="mx-2.5 mb-2 flex animate-fade-in items-center gap-2 rounded-xl border border-edge bg-raised py-2 pe-2 ps-3">
      <p className="min-w-0 flex-1 leading-snug">
        <span className="block font-medium">
          {ready ? t('sidebar.updateReady') : t('sidebar.updateAvailable')}
        </span>
        <span className="block truncate text-soft">
          {t('sidebar.updateVersion', { version: updates.version })}
        </span>
      </p>
      <Button variant="primary" onClick={installUpdate}>
        {ready ? t('sidebar.updateRestart') : t('sidebar.updateDownload')}
      </Button>
    </div>
  )
}

interface NavButtonProps {
  icon: ReactNode
  hint?: string
  onClick: () => void
  children: ReactNode
}

function NavButton({ icon, hint, onClick, children }: NavButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex h-8 w-full items-center gap-2.5 rounded-lg px-2.5 text-start text-ink transition-colors duration-150 hover:bg-hover"
    >
      <span className="text-soft group-hover:text-ink">{icon}</span>
      <span className="flex-1">{children}</span>
      {hint && (
        <span className="text-[11.5px] text-faint opacity-0 group-hover:opacity-100">{hint}</span>
      )}
    </button>
  )
}

const CONFIRM_DELETE_FOR_MS = 3000

function ChatRow({
  chat,
  active,
  streaming,
  asking,
}: {
  chat: ChatSummary
  active: boolean
  streaming: boolean
  /** Its agent waits for the user. */
  asking: boolean
}) {
  // Deleting takes two clicks; the second must come while "Delete" is showing.
  const [confirming, setConfirming] = useState(false)
  useEffect(() => {
    if (!confirming) return
    const timer = setTimeout(() => setConfirming(false), CONFIRM_DELETE_FOR_MS)
    return () => clearTimeout(timer)
  }, [confirming])

  return (
    <div
      className={clsx(
        'group relative flex h-8 items-center rounded-lg transition-colors duration-150',
        active ? 'bg-hover' : 'hover:bg-hover',
      )}
    >
      <button
        type="button"
        aria-current={active ? 'page' : undefined}
        onClick={() => void openChat(chat.id)}
        className="flex h-full min-w-0 flex-1 items-center gap-2 rounded-lg pe-1 ps-2.5 text-start"
      >
        {chat.destination === 'openrouter' && (
          <Cloud size={13} aria-hidden="true" className="shrink-0 text-faint" />
        )}
        {chat.destination === 'comparison' && (
          <Columns2 size={13} aria-hidden="true" className="shrink-0 text-faint" />
        )}
        {chat.folder && <Folder size={13} aria-hidden="true" className="shrink-0 text-faint" />}
        <span dir="auto" className="truncate">
          {chat.title || t('sidebar.untitledChat')}
        </span>
        {streaming && !asking && (
          <span className="size-1.5 shrink-0 animate-pulse rounded-full bg-ink" />
        )}
        {asking && (
          <span
            role="img"
            aria-label={t('agent.status.asking')}
            title={t('agent.status.asking')}
            className="size-2 shrink-0 rounded-full bg-warn"
          />
        )}
      </button>
      {confirming ? (
        <button
          type="button"
          onClick={() => void deleteChat(chat.id)}
          className="me-1 h-6 shrink-0 rounded-md px-1.5 font-medium text-[12px] text-danger hover:bg-danger/10"
        >
          {t('sidebar.confirmDelete')}
        </button>
      ) : (
        <IconButton
          label={t('sidebar.deleteChat')}
          className="me-0.5 size-6! opacity-0 focus-visible:opacity-100 group-hover:opacity-100"
          onClick={() => setConfirming(true)}
        >
          <Trash2 size={13} />
        </IconButton>
      )}
    </div>
  )
}
