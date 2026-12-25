/** The composer's control for agent chats: which folder the model works in, and when it asks. */

import { comfortableContext, folderName } from '@shared/agent'
import { formatTokensShort } from '@shared/format'
import { t } from '@shared/i18n'
import type { AgentMode, AgentSetup, GenerationParams, ModelInfo } from '@shared/types'
import clsx from 'clsx'
import { Check, Folder, FolderOpen, FolderPlus, Plug, PowerOff } from 'lucide-react'
import { type ReactNode, useEffect, useState } from 'react'
import { tildePath } from '../lib/describe'
import {
  chooseAgentFolder,
  makeAgentFolder,
  recentFolders,
  selectAgentsAvailable,
  setAgentMode,
  turnAgentOff,
  workIn,
} from '../state/agent'
import {
  agentModel,
  reloadModel,
  selectActiveChat,
  selectIsStreamingHere,
  setSettingsOpen,
  updateParams,
  useStudio,
} from '../state/store'
import { Button, Popover } from './ui'

export function AgentPill({ className }: { className: string }) {
  const chat = useStudio(selectActiveChat)
  const available = useStudio(selectAgentsAvailable)
  const working = useStudio(selectIsStreamingHere)
  // Two models answer side by side in a comparison, and cannot share a folder.
  if (!available || chat?.openRouter?.local) return null
  const setup = chat?.agent
  return (
    <Popover
      className="min-w-0"
      trigger={({ open, toggle }) => (
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          disabled={working}
          onClick={toggle}
          title={setup?.folder}
          className={clsx(
            className,
            'max-w-full disabled:pointer-events-none',
            setup ? 'text-ink' : 'text-soft hover:text-ink',
          )}
        >
          <Folder size={14} className={clsx('shrink-0', !setup && 'opacity-60')} />
          {setup ? (
            <>
              <span className="min-w-0 max-w-36 truncate">{folderName(setup.folder)}</span>
              <span className="min-w-0 truncate text-soft">· {modeLabel(setup.mode)}</span>
            </>
          ) : (
            <span className="whitespace-nowrap">{t('agent.pill')}</span>
          )}
        </button>
      )}
    >
      {(close) => <AgentMenu setup={setup} close={close} />}
    </Popover>
  )
}

function modeLabel(mode: AgentMode): string {
  return mode === 'auto' ? t('agent.mode.auto') : t('agent.mode.ask')
}

function AgentMenu({ setup, close }: { setup: AgentSetup | undefined; close: () => void }) {
  const model = useStudio((state) => agentModel(state, selectActiveChat(state))?.name)
  const able = useStudio((state) => agentModel(state, selectActiveChat(state))?.able ?? false)
  const sentTo = useStudio((state) => agentModel(state, selectActiveChat(state))?.sentTo)
  const home = useStudio((state) => state.app?.homeDir ?? '')
  const sandboxed = useStudio((state) => state.app?.platform === 'darwin')
  const [recent, setRecent] = useState<string[]>([])
  useEffect(() => {
    void recentFolders().then(setRecent)
  }, [])
  const others = recent.filter((folder) => folder !== setup?.folder).slice(0, 4)
  const then = (action: () => void) => () => {
    close()
    action()
  }

  return (
    <div role="menu" aria-label={t('agent.pill')} className="w-80">
      {setup ? (
        <>
          <p
            dir="ltr"
            title={setup.folder}
            className="selectable truncate px-2.5 pt-1.5 pb-1 text-[12px] text-soft"
          >
            {tildePath(setup.folder, home)}
          </p>
          {/* biome-ignore lint/a11y/useSemanticElements: a group inside a menu, not a form */}
          <div role="group" aria-label={t('agent.mode.label')}>
            <ModeItem mode="ask" setup={setup} hint={t('agent.mode.askHint')} onSelect={close} />
            <ModeItem
              mode="auto"
              setup={setup}
              hint={sandboxed ? t('agent.mode.autoHint') : t('agent.mode.autoHintCommands')}
              onSelect={close}
            />
          </div>
          <Divider />
        </>
      ) : (
        <div className="px-2.5 pt-1.5 pb-2 leading-snug">
          <p className="font-medium">{t('agent.menuTitle')}</p>
          <p className="mt-0.5 text-[12.5px] text-soft">
            {able || !model ? t('agent.menuBody') : t('agent.noTools', { model })}
          </p>
          {able && sentTo && (
            <p className="mt-1 text-[12.5px] text-soft">{t('agent.sentTo', { place: sentTo })}</p>
          )}
        </div>
      )}
      {(setup || able) && (
        <>
          <Item icon={<FolderOpen size={14} />} onSelect={then(() => void chooseAgentFolder())}>
            {t('agent.chooseFolder')}
          </Item>
          <Item icon={<FolderPlus size={14} />} onSelect={then(() => void makeAgentFolder())}>
            {t('agent.newFolder')}
          </Item>
          {others.length > 0 && (
            <>
              <p className="px-2.5 pt-2 pb-1 text-[11.5px] text-faint">
                {t('agent.recentFolders')}
              </p>
              {others.map((folder) => (
                <Item
                  key={folder}
                  icon={<Folder size={14} />}
                  title={folder}
                  onSelect={then(() => workIn(folder))}
                >
                  {folderName(folder)}
                </Item>
              ))}
            </>
          )}
          <Divider />
          <Item icon={<Plug size={14} />} onSelect={then(() => setSettingsOpen(true))}>
            {t('agent.connectors')}
          </Item>
        </>
      )}
      {setup && (
        <Item icon={<PowerOff size={14} />} onSelect={then(turnAgentOff)}>
          {t('agent.turnOff')}
        </Item>
      )}
    </div>
  )
}

function Divider() {
  return <div className="mx-2.5 my-1 border-edge border-t" />
}

function Item({
  icon,
  title,
  onSelect,
  children,
}: {
  icon: ReactNode
  title?: string
  onSelect: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      role="menuitem"
      title={title}
      onClick={onSelect}
      className="flex h-8 w-full items-center gap-2.5 rounded-lg px-2.5 text-start text-[13px] text-ink hover:bg-hover"
    >
      <span className="shrink-0 text-soft">{icon}</span>
      <span className="truncate">{children}</span>
    </button>
  )
}

function ModeItem({
  mode,
  setup,
  hint,
  onSelect,
}: {
  mode: AgentMode
  setup: AgentSetup
  hint: string
  onSelect: () => void
}) {
  const selected = setup.mode === mode
  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={selected}
      onClick={() => {
        setAgentMode(mode)
        onSelect()
      }}
      className="flex w-full items-start gap-2 rounded-lg px-2.5 py-1.5 text-start hover:bg-hover"
    >
      <span className="min-w-0 flex-1">
        <span className="block text-[13px]">{modeLabel(mode)}</span>
        <span className="block text-[12px] text-soft leading-snug">{hint}</span>
      </span>
      {selected && <Check size={14} className="mt-0.5 shrink-0 text-soft" />}
    </button>
  )
}

/** An agent chat before its first message. */
export function EmptyAgentChat({
  setup,
  model,
  params,
}: {
  setup: AgentSetup
  model: ModelInfo
  params: GenerationParams
}) {
  const sentTo = useStudio((state) => agentModel(state, selectActiveChat(state))?.sentTo)
  const runsLlama = useStudio((state) => state.app?.engine === 'llama')
  const better = comfortableContext(params, model.contextWindow)
  const raise = (contextLength: number) => {
    updateParams(model, { contextLength })
    // llama.cpp sets the context aside as it loads.
    if (runsLlama && !model.remote && !model.path.startsWith('openrouter:')) void reloadModel()
  }
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 pb-10 text-center">
      <h1 className="font-semibold text-[26px] tracking-[-0.02em]">{t('agent.empty.title')}</h1>
      <p className="mt-2 max-w-md text-[14px] text-soft">
        {t('agent.empty.body', { model: model.name, folder: folderName(setup.folder) })}
        {sentTo && ` ${t('agent.sentTo', { place: sentTo })}`}
      </p>
      {better !== null && (
        <div className="mt-6 flex max-w-md items-center gap-3 rounded-xl border border-edge px-3.5 py-2.5 text-start text-[13px]">
          <p className="min-w-0 flex-1 text-soft">
            {t('agent.empty.context', { count: formatTokensShort(params.contextLength) })}
          </p>
          <Button onClick={() => raise(better)}>
            {t('agent.empty.raise', { count: formatTokensShort(better) })}
          </Button>
        </div>
      )}
    </div>
  )
}
