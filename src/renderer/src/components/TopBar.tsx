/** The window's title bar: the chat's name and the model's status at a glance. */

import { formatBytes } from '@shared/format'
import { t } from '@shared/i18n'
import type { EngineState } from '@shared/types'
import clsx from 'clsx'
import { PanelLeft, PanelRight } from 'lucide-react'
import { describeTarget } from '../lib/describe'
import {
  selectActiveChat,
  selectWindowButtonsAtStart,
  setModelViewOpen,
  togglePanel,
  toggleSidebar,
  useStudio,
} from '../state/store'
import { ConnectionsButton } from './Connections'
import { IconButton, StatusDot, type Tone } from './ui'

/** Room for the Mac window buttons when they sit over this bar. */
const WINDOW_BUTTONS_WIDTH = 72

export function TopBar() {
  const chat = useStudio(selectActiveChat)
  const engine = useStudio((state) => state.engine)
  const sidebarOpen = useStudio((state) => state.settings.sidebarOpen)
  const panelOpen = useStudio((state) => state.panelOpen)
  const isMac = useStudio((state) => state.app?.platform === 'darwin')
  const buttonsAtStart = useStudio(selectWindowButtonsAtStart)
  // The buttons sit over the sidebar when it is open on their side. Otherwise
  // they sit over this bar, at its start or at its end.
  const roomAtStart = isMac && buttonsAtStart && !sidebarOpen
  const roomAtEnd = isMac && !buttonsAtStart

  return (
    <header
      className="drag flex h-12 shrink-0 items-center gap-2 px-3"
      style={{ paddingInlineEnd: roomAtEnd ? WINDOW_BUTTONS_WIDTH + 8 : undefined }}
    >
      {(!sidebarOpen || !isMac) && (
        <div
          className="flex shrink-0 items-center justify-end"
          style={{ width: roomAtStart ? WINDOW_BUTTONS_WIDTH + 28 : undefined }}
        >
          <IconButton
            label={sidebarOpen ? t('sidebar.hide') : t('sidebar.show')}
            onClick={toggleSidebar}
          >
            <PanelLeft size={16} className="rtl:-scale-x-100" />
          </IconButton>
        </div>
      )}
      <p dir="auto" className="min-w-0 flex-1 truncate px-1 text-soft">
        {chat?.title}
      </p>
      <ConnectionsButton />
      <ModelStatus engine={engine} />
      <IconButton
        label={panelOpen ? t('topBar.hideModelSettings') : t('topBar.showModelSettings')}
        aria-pressed={panelOpen}
        className={clsx(panelOpen && 'bg-hover text-ink')}
        onClick={togglePanel}
      >
        <PanelRight size={16} className="rtl:-scale-x-100" />
      </IconButton>
    </header>
  )
}

function ModelStatus({ engine }: { engine: EngineState }) {
  const status = describeStatus(engine)
  return (
    <button
      type="button"
      onClick={engine.phase === 'ready' ? togglePanel : () => setModelViewOpen(true)}
      className="no-drag flex h-7 min-w-0 max-w-[60%] items-center gap-2 rounded-md px-2 text-soft transition-colors duration-150 hover:bg-hover hover:text-ink"
    >
      <StatusDot tone={status.tone} pulse={engine.phase === 'loading'} />
      <span className={clsx('truncate', engine.phase === 'loading' && 'shimmer')}>
        {status.text}
      </span>
    </button>
  )
}

function describeStatus(engine: EngineState): { tone: Tone; text: string } {
  switch (engine.phase) {
    case 'ready':
      return {
        tone: 'ok',
        text: engine.target.model.remote
          ? t('topBar.remoteReady', {
              model: describeTarget(engine.target),
              host: engine.target.model.remote.host,
            })
          : t('topBar.modelReady', {
              model: describeTarget(engine.target),
              size: formatBytes(engine.target.model.sizeBytes),
            }),
      }
    case 'loading':
      return {
        tone: 'warn',
        text: t('topBar.modelLoading', { model: describeTarget(engine.target) }),
      }
    case 'failed':
      return {
        tone: 'danger',
        text: t('topBar.modelFailed', { model: engine.target.model.name }),
      }
    case 'idle':
      return { tone: 'idle', text: t('topBar.noModel') }
  }
}
