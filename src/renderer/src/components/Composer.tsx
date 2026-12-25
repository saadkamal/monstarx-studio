/** Where messages are written, with the everyday controls one click away. */

import { formatCount, formatTokensShort } from '@shared/format'
import { t } from '@shared/i18n'
import { effortLabel } from '@shared/reasoning'
import type { GenerationParams, LoadTarget, ModelInfo, ReasoningChoice } from '@shared/types'
import clsx from 'clsx'
import { ArrowUp, Cloud, Columns2, Lightbulb, Paperclip, Square } from 'lucide-react'
import {
  type ClipboardEvent,
  type KeyboardEvent,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react'
import { attachmentTokens } from '../lib/attachments'
import { tokensInContext } from '../lib/chat'
import {
  attachFiles,
  type PendingFile,
  paramsFor,
  selectAcceptsImages,
  selectActiveChat,
  selectAgentProblem,
  selectDraftKey,
  selectStreamingChatId,
  sendMessage,
  setDraft,
  setRouterOpen,
  stopReply,
  togglePanel,
  updateParams,
  useStudio,
} from '../state/store'
import { AgentPill } from './AgentControls'
import { AttachNotes, PendingFiles } from './Attachments'
import { MenuItem, Popover, StatusDot } from './ui'

const MAX_INPUT_HEIGHT = 220
/** Above this share of the context, the meter turns amber. */
const CONTEXT_NEARLY_FULL = 0.85

const NO_FILES: PendingFile[] = []

/** Generation settings for a model, recomputed only when they change. */
export function useParams(model: ModelInfo): GenerationParams {
  const settings = useStudio((state) => state.settings)
  return useMemo(() => paramsFor(model, settings), [model, settings])
}

export function Composer({ target }: { target: LoadTarget }) {
  const { model } = target
  const chat = useStudio(selectActiveChat)
  const activeChatId = useStudio((state) => state.activeChatId)
  const streamingId = useStudio(selectStreamingChatId)
  const route = chat?.openRouter
  const params = useParams(model)

  const streamingHere = streamingId !== null && streamingId === activeChatId
  const busyElsewhere = streamingId !== null && !streamingHere

  const field = useRef<HTMLTextAreaElement>(null)
  const picker = useRef<HTMLInputElement>(null)
  const draftKey = useStudio(selectDraftKey)
  const text = useStudio((state) => state.drafts[draftKey] ?? '')
  const files = useStudio((state) => state.pendingFiles[draftKey]) ?? NO_FILES
  const problems = useStudio((state) => state.attachProblems)
  const acceptsImages = useStudio(selectAcceptsImages)
  const agentProblem = useStudio(selectAgentProblem)
  const reading = files.some((file) => file.attachment === null)
  const imagesNotRead = !acceptsImages && files.some((file) => file.attachment?.kind === 'image')
  const filesTokens = files.reduce(
    (total, file) => total + (file.attachment ? attachmentTokens(file.attachment) : 0),
    0,
  )

  // biome-ignore lint/correctness/useExhaustiveDependencies: focus the composer when its chat opens.
  useEffect(() => {
    field.current?.focus()
  }, [draftKey])

  // biome-ignore lint/correctness/useExhaustiveDependencies: the height follows the text
  useLayoutEffect(() => {
    const element = field.current
    if (!element) return
    element.style.height = 'auto'
    element.style.height = `${Math.min(element.scrollHeight, MAX_INPUT_HEIGHT)}px`
  }, [text])

  const change = (value: string) => setDraft(draftKey, value)

  const canSend =
    (text.trim() !== '' || files.length > 0) &&
    !reading &&
    !imagesNotRead &&
    !agentProblem &&
    streamingId === null
  const submit = () => {
    if (!canSend) return
    void sendMessage(text)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      submit()
    }
  }
  // Pasted files are attached. Text copied from a document can carry a picture
  // of itself as well; then the text is what was meant.
  const onPaste = (event: ClipboardEvent) => {
    const pasted = [...event.clipboardData.files]
    if (pasted.length === 0 || event.clipboardData.types.includes('text/plain')) return
    event.preventDefault()
    attachFiles(pasted)
  }

  return (
    <div className="rounded-[20px] border border-edge bg-raised shadow-float transition-colors focus-within:border-faint">
      <PendingFiles files={files} />
      <AttachNotes problems={problems} imagesNotRead={imagesNotRead} />
      {agentProblem && (
        <p role="status" className="px-4 pt-3 text-[13px] text-warn">
          {agentProblem}
        </p>
      )}
      <textarea
        ref={field}
        rows={1}
        dir="auto"
        aria-label={t('composer.label')}
        placeholder={chat?.agent ? t('agent.placeholder') : t('composer.placeholder')}
        className="selectable block w-full resize-none bg-transparent px-4 pt-3.5 pb-1 text-[15px] leading-[1.55] outline-none"
        value={text}
        onChange={(event) => change(event.target.value)}
        onKeyDown={onKeyDown}
        onPaste={onPaste}
      />
      <div className="flex items-center gap-1 px-2 pb-2">
        <button
          type="button"
          aria-label={t('composer.attach')}
          title={t('composer.attach')}
          onClick={() => picker.current?.click()}
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-soft transition-colors duration-150 hover:bg-hover hover:text-ink"
        >
          <Paperclip size={16} />
        </button>
        <input
          ref={picker}
          type="file"
          multiple
          hidden
          tabIndex={-1}
          onChange={(event) => {
            attachFiles([...(event.target.files ?? [])])
            // Picking the same file again should attach it again.
            event.target.value = ''
          }}
        />
        {route ? (
          <button
            type="button"
            className={`${PILL} text-soft`}
            title={t('router.notice')}
            onClick={() => setRouterOpen(true)}
          >
            {route.local ? <Columns2 size={14} /> : <Cloud size={14} />}
            <span className="truncate">
              {route.local ? `${route.local.name} + OpenRouter` : 'OpenRouter'} · {route.model.name}
            </span>
          </button>
        ) : (
          <>
            <ModelPill target={target} />
            <ThinkingControl model={model} choice={params.reasoning} />
          </>
        )}
        <AgentPill className={PILL} />
        {/* It takes up the slack, and nothing when there is none. */}
        <div className="min-w-0 flex-1" />
        {!route && (
          <ContextMeter
            used={tokensInContext(chat?.messages ?? [])}
            files={filesTokens}
            limit={params.contextLength}
            summarises={chat?.agent !== undefined}
          />
        )}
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

/** How full the context is: the conversation so far, and the files waiting to be sent. */
function ContextMeter({
  used,
  files,
  limit,
  summarises,
}: {
  used: number | null
  files: number
  limit: number
  /** An agent shortens a long conversation, where other chats leave out its beginning. */
  summarises: boolean
}) {
  const total = (used ?? 0) + files
  const share = Math.min(total / limit, 1)
  const nearlyFull = share > CONTEXT_NEARLY_FULL
  const amounts = { used: formatCount(total), limit: formatCount(limit) }
  const hint = summarises ? t('agent.contextHint', amounts) : t('composer.contextHint', amounts)
  return (
    <div
      className={clsx(
        'me-1.5 flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[12px] tabular-nums',
        nearlyFull ? 'text-warn' : 'text-faint',
      )}
      title={
        files > 0
          ? `${hint}\n${t('composer.filesHint', { count: formatTokensShort(files) })}`
          : hint
      }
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
        {formatTokensShort(total)} / {formatTokensShort(limit)}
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

export function RoundButton({ label, disabled = false, onClick, children }: RoundButtonProps) {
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
