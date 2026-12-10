/** Where messages are written, with the everyday controls one click away. */

import { formatCount, formatTokensShort } from '@shared/format'
import { t } from '@shared/i18n'
import { effortLabel } from '@shared/reasoning'
import type { GenerationParams, LoadTarget, ModelInfo, ReasoningChoice } from '@shared/types'
import clsx from 'clsx'
import { ArrowUp, Lightbulb, Square } from 'lucide-react'
import { type KeyboardEvent, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { tokensInContext } from '../lib/chat'
import {
  paramsFor,
  selectActiveChat,
  sendMessage,
  stopReply,
  togglePanel,
  updateParams,
  useStudio,
} from '../state/store'
import { MenuItem, Popover, StatusDot } from './ui'

const MAX_INPUT_HEIGHT = 220
/** Above this share of the context, the meter turns amber. */
const CONTEXT_NEARLY_FULL = 0.85

/** What was typed in each chat, so that switching chats or languages does not lose it. */
const drafts = new Map<string, string>()

/** Generation settings for a model, recomputed only when they change. */
export function useParams(model: ModelInfo): GenerationParams {
  const settings = useStudio((state) => state.settings)
  return useMemo(() => paramsFor(model, settings), [model, settings])
}

export function Composer({ target }: { target: LoadTarget }) {
  const { model } = target
  const chat = useStudio(selectActiveChat)
  const activeChatId = useStudio((state) => state.activeChatId)
  const stream = useStudio((state) => state.stream)
  const params = useParams(model)

  const streamingHere = stream !== null && stream.chatId === activeChatId
  const busyElsewhere = stream !== null && !streamingHere

  const [text, setText] = useState('')
  const field = useRef<HTMLTextAreaElement>(null)
  const draftKey = activeChatId ?? 'new'

  useEffect(() => {
    setText(drafts.get(draftKey) ?? '')
    field.current?.focus()
  }, [draftKey])

  // biome-ignore lint/correctness/useExhaustiveDependencies: the height follows the text
  useLayoutEffect(() => {
    const element = field.current
    if (!element) return
    element.style.height = 'auto'
    element.style.height = `${Math.min(element.scrollHeight, MAX_INPUT_HEIGHT)}px`
  }, [text])

  const change = (value: string) => {
    setText(value)
    drafts.set(draftKey, value)
  }

  const canSend = text.trim() !== '' && stream === null
  const submit = () => {
    if (!canSend) return
    drafts.delete(draftKey)
    setText('')
    void sendMessage(text)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <div className="rounded-[20px] border border-edge bg-raised shadow-float transition-colors focus-within:border-faint">
      <textarea
        ref={field}
        rows={1}
        dir="auto"
        aria-label={t('composer.label')}
        placeholder={t('composer.placeholder')}
        className="selectable block w-full resize-none bg-transparent px-4 pt-3.5 pb-1 text-[15px] leading-[1.55] outline-none"
        value={text}
        onChange={(event) => change(event.target.value)}
        onKeyDown={onKeyDown}
      />
      <div className="flex items-center gap-1 px-2 pb-2">
        <ModelPill target={target} />
        <ThinkingControl model={model} choice={params.reasoning} />
        <div className="flex-1" />
        <ContextMeter used={tokensInContext(chat?.messages ?? [])} limit={params.contextLength} />
        {streamingHere ? (
          <RoundButton label={t('composer.stop')} onClick={stopReply}>
            <Square size={12} fill="currentColor" />
          </RoundButton>
        ) : (
          <RoundButton
            label={busyElsewhere ? t('composer.busyElsewhere') : t('composer.send')}
            disabled={!canSend}
            onClick={submit}
          >
            <ArrowUp size={17} strokeWidth={2.25} />
          </RoundButton>
        )}
      </div>
    </div>
  )
}

const PILL =
  'flex h-8 min-w-0 items-center gap-1.5 rounded-full px-2.5 text-[13px] transition-colors duration-150 hover:bg-hover'

function ModelPill({ target }: { target: LoadTarget }) {
  return (
    <button
      type="button"
      className={clsx(PILL, 'text-soft hover:text-ink')}
      title={
        target.adapter
          ? t('composer.modelHintWithAdapter', {
              model: target.model.name,
              adapter: target.adapter.name,
            })
          : t('composer.modelHint', { model: target.model.name })
      }
      onClick={togglePanel}
    >
      <span className="max-w-56 truncate">{target.model.name}</span>
      {target.adapter && <StatusDot tone="ok" />}
    </button>
  )
}

function ThinkingControl({ model, choice }: { model: ModelInfo; choice: ReasoningChoice }) {
  const support = model.capabilities.reasoning
  if (!support) return null

  const setChoice = (reasoning: ReasoningChoice) => updateParams(model, { reasoning })
  const label = !choice.enabled
    ? t('composer.thinkingOff')
    : choice.effort
      ? t('composer.thinkingEffort', { effort: effortLabel(choice.effort) })
      : t('composer.thinking')
  const pill = (onClick: () => void, extra: Record<string, unknown>) => (
    <button
      type="button"
      className={clsx(PILL, choice.enabled ? 'text-ink' : 'text-soft hover:text-ink')}
      onClick={onClick}
      {...extra}
    >
      <Lightbulb size={14} className={clsx(!choice.enabled && 'opacity-60')} />
      <span className="whitespace-nowrap">{label}</span>
    </button>
  )

  // With no effort levels there is nothing to pick from: the pill is a switch.
  if (support.efforts.length === 0) {
    if (!support.canDisable) return null
    return pill(() => setChoice({ ...choice, enabled: !choice.enabled }), {
      'aria-pressed': choice.enabled,
      title: t('composer.thinkingHint'),
    })
  }

  return (
    <Popover
      trigger={({ open, toggle }) =>
        pill(toggle, { 'aria-haspopup': 'menu', 'aria-expanded': open })
      }
    >
      {(close) => (
        <div role="menu" aria-label={t('composer.thinking')}>
          {support.canDisable && (
            <MenuItem
              selected={!choice.enabled}
              onSelect={() => {
                setChoice({ ...choice, enabled: false })
                close()
              }}
            >
              {t('composer.thinkingChoiceOff')}
            </MenuItem>
          )}
          {support.efforts.map((effort) => (
            <MenuItem
              key={effort}
              selected={choice.enabled && choice.effort === effort}
              onSelect={() => {
                setChoice({ enabled: true, effort })
                close()
              }}
            >
              {effortLabel(effort)}
            </MenuItem>
          ))}
        </div>
      )}
    </Popover>
  )
}

const RING_RADIUS = 6
const RING_LENGTH = 2 * Math.PI * RING_RADIUS

function ContextMeter({ used, limit }: { used: number | null; limit: number }) {
  const share = Math.min((used ?? 0) / limit, 1)
  const nearlyFull = share > CONTEXT_NEARLY_FULL
  return (
    <div
      className={clsx(
        'me-1.5 flex items-center gap-1.5 text-[12px] tabular-nums',
        nearlyFull ? 'text-warn' : 'text-faint',
      )}
      title={t('composer.contextHint', {
        used: formatCount(used ?? 0),
        limit: formatCount(limit),
      })}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="-rotate-90">
        <circle
          cx="8"
          cy="8"
          r={RING_RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.25"
        />
        <circle
          cx="8"
          cy="8"
          r={RING_RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={RING_LENGTH}
          strokeDashoffset={RING_LENGTH * (1 - share)}
        />
      </svg>
      <span>
        {formatTokensShort(used ?? 0)} / {formatTokensShort(limit)}
      </span>
    </div>
  )
}

interface RoundButtonProps {
  label: string
  disabled?: boolean
  onClick: () => void
  children: React.ReactNode
}

function RoundButton({ label, disabled = false, onClick, children }: RoundButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-opacity duration-150 hover:opacity-85 disabled:opacity-25"
    >
      {children}
    </button>
  )
}
