/** The window's layout: sidebar, title bar, the main view and the model panel. */

import { t } from '@shared/i18n'
import { Fragment, useEffect } from 'react'
import { AboutDialog } from './components/AboutDialog'
import { ConnectDialog } from './components/ConnectDialog'
import { Conversation } from './components/Conversation'
import { EngineSetup } from './components/EngineSetup'
import { FirstLaunch } from './components/FirstLaunch'
import { ModelPanel } from './components/ModelPanel'
import { ModelView } from './components/ModelView'
import { OpenRouterDialog } from './components/OpenRouterDialog'
import { SettingsDialog } from './components/SettingsDialog'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import {
  selectActiveChat,
  selectNeedsWelcome,
  startStudio,
  stopReply,
  useStudio,
} from './state/store'

export function App() {
  const started = useStudio((state) => state.started)
  const platform = useStudio((state) => state.app?.platform)
  const locale = useStudio((state) => state.locale)
  const needsWelcome = useStudio(selectNeedsWelcome)
  const dialogOpen = useStudio(
    (state) =>
      state.settingsOpen || !!state.routerOpen || state.connectOpen || state.aboutPage !== null,
  )

  useEffect(() => {
    // The subscription outlives a start that was cancelled before it finished.
    let cancelled = false
    let unsubscribe: (() => void) | undefined
    void startStudio().then((stop) => {
      if (cancelled) stop()
      else unsubscribe = stop
    })
    return () => {
      cancelled = true
      unsubscribe?.()
    }
  }, [])

  useEffect(() => {
    if (platform) document.body.dataset.platform = platform
  }, [platform])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // While a dialog is open, Escape closes the dialog and nothing else.
      const { settingsOpen, connectOpen, routerOpen, aboutPage } = useStudio.getState()
      if (
        event.key === 'Escape' &&
        !settingsOpen &&
        !connectOpen &&
        !routerOpen &&
        aboutPage === null
      ) {
        stopReply()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  if (!started) return null
  return (
    // Keyed by language: a change redraws everything, so no text is left in the old one.
    <Fragment key={locale}>
      <div className="flex h-full" inert={dialogOpen || needsWelcome}>
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col border-edge border-s bg-ground">
          <TopBar />
          <div className="flex min-h-0 flex-1">
            <MainView />
            <ModelPanel />
          </div>
        </div>
      </div>
      <SettingsDialog />
      <ConnectDialog />
      <OpenRouterDialog />
      <AboutDialog />
      {needsWelcome && <FirstLaunch />}
      <Notice />
    </Fragment>
  )
}

/** Shows the chat, or the steps toward having a model to chat with. */
function MainView() {
  const supported = useStudio((state) => state.app?.supported ?? true)
  const environmentReady = useStudio((state) => state.environment.phase === 'ready')
  const modelReady = useStudio((state) => state.engine.phase === 'ready')
  const modelViewOpen = useStudio((state) => state.modelViewOpen)
  const hasMessages = useStudio((state) => (selectActiveChat(state)?.messages.length ?? 0) > 0)

  const hosted = useStudio((state) => !!selectActiveChat(state)?.openRouter)
  if (hosted && !modelViewOpen) return <Conversation />
  if (!supported) return <Unsupported />
  if (modelViewOpen || (!modelReady && !hasMessages)) {
    return environmentReady ? <ModelView /> : <EngineSetup />
  }
  return <Conversation />
}

function Unsupported() {
  return (
    <div className="flex min-w-0 flex-1 items-center justify-center p-10 text-center">
      <div className="max-w-sm">
        <h1 className="font-semibold text-[22px] tracking-[-0.02em]">{t('unsupported.title')}</h1>
        <p className="mt-2 text-[14px] text-soft">{t('unsupported.body')}</p>
      </div>
    </div>
  )
}

function Notice() {
  const notice = useStudio((state) => state.notice)
  if (!notice) return null
  return (
    <div
      role="status"
      className="-translate-x-1/2 selectable fixed bottom-6 left-1/2 z-50 max-w-[80%] animate-fade-in rounded-xl bg-ink px-4 py-2.5 text-[13px] text-ground shadow-float"
    >
      {notice}
    </div>
  )
}
