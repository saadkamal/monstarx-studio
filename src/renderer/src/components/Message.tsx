/** One message in a conversation. */

import { ABOUT } from '@shared/about'
import { formatCount, formatRate, formatSeconds, formatUsd } from '@shared/format'
import { t } from '@shared/i18n'
import { describeTarget } from '@shared/models'
import { buildReport, reportText } from '@shared/report'
import type { AssistantMessage, ChatMessage, ReplyStats, UserMessage } from '@shared/types'
import clsx from 'clsx'
import { ChevronRight, Flag, Pencil, RefreshCw } from 'lucide-react'
import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { isOpen } from '../lib/agent'
import {
  continueReply,
  editMessage,
  regenerateReply,
  selectStreamingChatId,
  sendReport,
  useStudio,
} from '../state/store'
import { AgentItems, ChangedFiles } from './AgentSteps'
import { MessageAttachments } from './Attachments'
import { Markdown } from './Markdown'
import { Button, CopyButton, Dialog, ErrorNote, IconButton, useCopy } from './ui'

interface MessageProps {
  message: ChatMessage
  /** The last message can be regenerated. */
  isLast: boolean
  /** A model is loaded and idle, so edits and retries can run. */
  canAsk: boolean
}

export function Message({ message, isLast, canAsk }: MessageProps) {
  return message.role === 'user' ? (
    <UserBubble message={message} canAsk={canAsk} />
  ) : (
    <AssistantReply message={message} isLast={isLast} canAsk={canAsk} />
  )
}

// --- The user's messages --------------------------------------------------------

function UserBubble({ message, canAsk }: { message: UserMessage; canAsk: boolean }) {
  const [editing, setEditing] = useState(false)
  return (
    <div className="group/message relative flex animate-fade-in flex-col items-end gap-2">
      {message.attachments && <MessageAttachments attachments={message.attachments} />}
      {editing ? (
        <MessageEditor message={message} onClose={() => setEditing(false)} />
      ) : (
        <UserText message={message} canAsk={canAsk} onEdit={() => setEditing(true)} />
      )}
    </div>
  )
}

function UserText({
  message,
  canAsk,
  onEdit,
}: {
  message: UserMessage
  canAsk: boolean
  onEdit: () => void
}) {
  return (
    <>
      {message.content !== '' && (
        <div
          // A message is read in the direction of its own language, whatever the app's.
          dir="auto"
          className="selectable max-w-[85%] whitespace-pre-wrap break-words rounded-[18px] bg-surface px-4 py-2.5 text-[15px] leading-[1.55]"
        >
          {message.content}
        </div>
      )}
      <div className="absolute top-full end-0 flex opacity-0 transition-opacity duration-150 focus-within:opacity-100 group-hover/message:opacity-100">
        {message.content !== '' && <CopyButton text={message.content} />}
        <IconButton label={t('message.edit')} disabled={!canAsk} onClick={onEdit}>
          <Pencil size={14} />
        </IconButton>
      </div>
    </>
  )
}

function MessageEditor({ message, onClose }: { message: UserMessage; onClose: () => void }) {
  const [text, setText] = useState(message.content)
  const field = useRef<HTMLTextAreaElement>(null)
  // A message with files can be sent again without words.
  const canSend = text.trim() !== '' || (message.attachments?.length ?? 0) > 0

  useEffect(() => {
    const element = field.current
    if (!element) return
    element.focus()
    element.setSelectionRange(element.value.length, element.value.length)
  }, [])

  const submit = () => {
    if (canSend && editMessage(message.id, text)) onClose()
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
    } else if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <div className="w-full rounded-2xl border border-edge bg-surface p-3 transition-colors focus-within:border-faint">
      <textarea
        ref={field}
        dir="auto"
        aria-label={t('message.editField')}
        className="selectable block max-h-60 min-h-16 w-full resize-none bg-transparent text-[15px] leading-[1.55] outline-none"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={onKeyDown}
      />
      <div className="mt-2 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          {t('common.cancel')}
        </Button>
        <Button variant="primary" disabled={!canSend} onClick={submit}>
          {t('message.sendEdit')}
        </Button>
      </div>
    </div>
  )
}

// --- The model's replies --------------------------------------------------------

function AssistantReply({
  message,
  isLast,
  canAsk,
}: Omit<MessageProps, 'message'> & { message: AssistantMessage }) {
  const stream = useStudio(
    (state) => Object.values(state.streams).find((s) => s.messageId === message.id) ?? null,
  )
  const sourceName = useStudio((state) => {
    const route = state.activeChatId ? state.openChats[state.activeChatId]?.openRouter : null
    return message.lane === 'local'
      ? route?.local?.name
      : message.lane === 'openrouter'
        ? route?.model.name
        : undefined
  })
  const live = message.status === 'streaming' && stream !== null
  // While a step of an agent shows that it runs or waits, nothing else has to.
  const stepShows = isOpen(message.agent?.items.at(-1))
  const waiting = live && message.content === '' && message.reasoning === '' && !stepShows
  const busy = useStudio((state) => selectStreamingChatId(state) !== null)
  // Continuing a reply is this app's own; other servers on the network cannot.
  const canContinue = useStudio(
    (state) =>
      state.engine.phase !== 'ready' ||
      !state.engine.target.model.remote ||
      state.engine.target.model.remote.kind === 'monstarx',
  )

  return (
    <article className="group/message animate-fade-in">
      {message.agent && (
        <AgentItems
          message={message}
          thinking={(text, seconds) => (
            <Thinking text={text} seconds={seconds} thinkingNow={false} startedAt={null} />
          )}
        />
      )}
      {message.reasoning !== '' && (
        <Thinking
          text={message.reasoning}
          seconds={message.reasoningSeconds}
          thinkingNow={live && message.content === ''}
          startedAt={stream?.reasoningStartedAt ?? null}
        />
      )}
      {message.content !== '' && <Markdown text={message.content} />}
      {waiting && <Waiting reading={stream.reading} writing={stream.writing} />}
      {message.status === 'failed' && message.error && (
        <ErrorNote error={message.error} className={clsx(message.content !== '' && 'mt-3')} />
      )}
      {!live && <ChangedFiles message={message} busy={busy} />}
      {!live && (
        <div className="mt-1.5 flex min-h-7 flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-faint">
          {isLast &&
            canContinue &&
            !message.lane &&
            !message.greeting &&
            !message.agent &&
            message.finishReason === 'length' &&
            message.content !== '' && (
              <Button className="me-1" disabled={!canAsk} onClick={() => void continueReply()}>
                {t('message.continue')}
              </Button>
            )}
          <ReplyNote message={message} />
          {message.stats && <SpeedLine stats={message.stats} />}
          <div className="flex opacity-0 transition-opacity duration-150 focus-within:opacity-100 group-hover/message:opacity-100">
            {message.content !== '' && <CopyButton text={message.content} />}
            {isLast && !message.greeting && (
              <IconButton
                label={t('message.retry')}
                disabled={!canAsk}
                onClick={() => void regenerateReply(message.id)}
              >
                <RefreshCw size={14} />
              </IconButton>
            )}
            {message.content !== '' && (
              <ReportButton
                source={sourceName}
                reply={message.content}
                address={ABOUT.supportEmail}
              />
            )}
          </div>
        </div>
      )}
    </article>
  )
}

/**
 * Reporting a reply that is harmful or offensive. The report is an email the
 * user sends from their own email app (src/shared/report.ts).
 */
function ReportButton({
  reply,
  address,
  source,
}: {
  reply: string
  address: string
  source?: string
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <IconButton label={t('report.open')} onClick={() => setOpen(true)}>
        <Flag size={14} />
      </IconButton>
      {/* Outside the buttons, which fade out when the pointer leaves the reply. */}
      {open &&
        createPortal(
          <ReportDialog
            source={source}
            reply={reply}
            address={address}
            onClose={() => setOpen(false)}
          />,
          document.body,
        )}
    </>
  )
}

function ReportDialog({
  source,
  reply,
  address,
  onClose,
}: {
  reply: string
  address: string
  onClose: () => void
  source?: string
}) {
  const app = useStudio((state) => state.app)
  const model = useStudio((state) =>
    state.engine.phase === 'idle' ? null : describeTarget(state.engine.target),
  )
  const [copied, copy] = useCopy()
  const report = buildReport({
    prompt: t('report.prompt'),
    model: source ?? model,
    version: app?.version ?? '',
    platform: app?.platform ?? 'darwin',
    store: app?.store ?? null,
    reply,
  })
  return (
    <Dialog
      title={t('report.title')}
      onClose={onClose}
      footer={
        <>
          <Button onClick={() => copy(reportText(address, report))}>
            {copied ? t('common.copied') : t('report.copy')}
          </Button>
          <span className="flex-1" />
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button
            variant="primary"
            onClick={() => {
              sendReport(report)
              onClose()
            }}
          >
            {t('report.send')}
          </Button>
        </>
      }
    >
      <div className="space-y-3 px-5 py-4 text-[14px] leading-relaxed">
        <p>{t('report.intro', { email: address })}</p>
        <p className="text-soft">{t('report.contents')}</p>
      </div>
    </Dialog>
  )
}

interface ThinkingProps {
  text: string
  seconds: number | null
  thinkingNow: boolean
  /** When thinking began, on the `performance.now()` clock. */
  startedAt: number | null
}

/** The model's reasoning, folded into one line until it is opened. */
function Thinking({ text, seconds, thinkingNow, startedAt }: ThinkingProps) {
  const [open, setOpen] = useState(false)
  const elapsed = useElapsedSeconds(thinkingNow ? startedAt : null)
  const label = thinkingNow
    ? elapsed >= 1
      ? t('message.thinkingFor', { duration: formatSeconds(elapsed) })
      : t('message.thinking')
    : seconds !== null
      ? t('message.thoughtFor', { duration: formatSeconds(seconds) })
      : t('message.thoughts')

  return (
    <div className="mb-2.5">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="-ms-1 flex h-7 items-center gap-0.5 rounded-md px-1 text-[13px] text-soft transition-colors hover:text-ink"
      >
        <span className={clsx(thinkingNow && 'shimmer')}>{label}</span>
        <ChevronRight
          size={14}
          className={clsx(
            'transition-transform duration-150',
            open ? 'rotate-90' : 'rtl:rotate-180',
          )}
        />
      </button>
      {open && (
        <div className="mt-1.5 animate-fade-in border-edge border-s-2 ps-3.5">
          <Markdown text={text} quiet />
        </div>
      )}
    </div>
  )
}

/** Shown from sending until the first token arrives. */
function Waiting({
  reading,
  writing,
}: {
  reading: { processed: number; total: number } | null
  writing: number | null
}) {
  if (writing !== null) {
    return (
      <p className="shimmer text-[13px]">{t('agent.writing', { count: formatCount(writing) })}</p>
    )
  }
  if (reading && reading.total > 0) {
    return (
      <p className="shimmer text-[13px]">
        {t('message.reading', {
          processed: formatCount(reading.processed),
          total: formatCount(reading.total),
        })}
      </p>
    )
  }
  return (
    <span
      role="status"
      aria-label={t('message.waiting')}
      className="caret-blink inline-block size-2.5 rounded-full bg-ink"
    />
  )
}

function ReplyNote({ message }: { message: AssistantMessage }) {
  if (message.status === 'stopped') return <span>{t('message.stopped')}</span>
  if (message.finishReason === 'length') {
    return (
      <span title={t('message.lengthLimitHint', { setting: t('modelPanel.replyLength') })}>
        {t('message.lengthLimit')}
      </span>
    )
  }
  return null
}

function SpeedLine({ stats }: { stats: ReplyStats }) {
  const parts = [
    stats.tokensPerSecond !== null
      ? t('message.speed', { rate: formatRate(stats.tokensPerSecond) })
      : null,
    t('message.timeToFirstToken', { duration: formatSeconds(stats.secondsToFirstToken) }),
    t('message.replyTokens', { count: formatCount(stats.replyTokens) }),
    stats.costUsd !== undefined ? formatUsd(stats.costUsd) : null,
  ].filter(Boolean)
  const prompt =
    stats.promptTokens !== null
      ? t('message.promptTokens', {
          prompt: formatCount(stats.promptTokens),
          cached: formatCount(stats.cachedTokens),
        })
      : undefined
  return (
    <span className="tabular-nums" title={prompt}>
      {parts.join(' · ')}
    </span>
  )
}

/** Seconds since `startedAt`, updated while it is not null. */
function useElapsedSeconds(startedAt: number | null): number {
  const [now, setNow] = useState(() => performance.now())
  useEffect(() => {
    if (startedAt === null) return
    setNow(performance.now())
    const timer = setInterval(() => setNow(performance.now()), 500)
    return () => clearInterval(timer)
  }, [startedAt])
  return startedAt === null ? 0 : Math.max(0, (now - startedAt) / 1000)
}
