/** One message in a conversation. */

import { formatCount, formatSeconds } from '@shared/format'
import type { AssistantMessage, ChatMessage, ReplyStats, UserMessage } from '@shared/types'
import clsx from 'clsx'
import { ChevronRight, Pencil, RefreshCw } from 'lucide-react'
import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import { editMessage, regenerateReply, useStudio } from '../state/store'
import { Markdown } from './Markdown'
import { Button, CopyButton, ErrorNote, IconButton } from './ui'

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
  if (editing) return <MessageEditor message={message} onClose={() => setEditing(false)} />
  return (
    <div className="group/message relative flex animate-fade-in flex-col items-end">
      <div className="selectable max-w-[85%] whitespace-pre-wrap break-words rounded-[18px] bg-surface px-4 py-2.5 text-[15px] leading-[1.55]">
        {message.content}
      </div>
      <div className="absolute top-full right-0 flex opacity-0 transition-opacity duration-150 focus-within:opacity-100 group-hover/message:opacity-100">
        <CopyButton text={message.content} />
        <IconButton label="Edit and resend" disabled={!canAsk} onClick={() => setEditing(true)}>
          <Pencil size={14} />
        </IconButton>
      </div>
    </div>
  )
}

function MessageEditor({ message, onClose }: { message: UserMessage; onClose: () => void }) {
  const [text, setText] = useState(message.content)
  const field = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const element = field.current
    if (!element) return
    element.focus()
    element.setSelectionRange(element.value.length, element.value.length)
  }, [])

  const submit = () => {
    if (!text.trim()) return
    onClose()
    void editMessage(message.id, text)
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
    <div className="rounded-2xl border border-edge bg-surface p-3 transition-colors focus-within:border-faint">
      <textarea
        ref={field}
        aria-label="Edit message"
        className="selectable block max-h-60 min-h-16 w-full resize-none bg-transparent text-[15px] leading-[1.55] outline-none"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={onKeyDown}
      />
      <div className="mt-2 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" disabled={!text.trim()} onClick={submit}>
          Send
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
  const stream = useStudio((state) =>
    state.stream?.messageId === message.id ? state.stream : null,
  )
  const live = message.status === 'streaming' && stream !== null
  const waiting = live && message.content === '' && message.reasoning === ''

  return (
    <article className="group/message animate-fade-in">
      {message.reasoning !== '' && (
        <Thinking
          message={message}
          thinkingNow={live && message.content === ''}
          startedAt={stream?.reasoningStartedAt ?? null}
        />
      )}
      {message.content !== '' && <Markdown text={message.content} />}
      {waiting && <Waiting reading={stream.reading} />}
      {message.status === 'failed' && message.error && (
        <ErrorNote error={message.error} className={clsx(message.content !== '' && 'mt-3')} />
      )}
      {!live && (
        <div className="mt-1.5 flex min-h-7 flex-wrap items-center gap-x-2 text-[12px] text-faint">
          <ReplyNote message={message} />
          {message.stats && <SpeedLine stats={message.stats} />}
          <div className="flex opacity-0 transition-opacity duration-150 focus-within:opacity-100 group-hover/message:opacity-100">
            {message.content !== '' && <CopyButton text={message.content} />}
            {isLast && (
              <IconButton
                label="Try again"
                disabled={!canAsk}
                onClick={() => void regenerateReply()}
              >
                <RefreshCw size={14} />
              </IconButton>
            )}
          </div>
        </div>
      )}
    </article>
  )
}

interface ThinkingProps {
  message: AssistantMessage
  thinkingNow: boolean
  /** When thinking began, on the `performance.now()` clock. */
  startedAt: number | null
}

/** The model's reasoning, folded into one line until it is opened. */
function Thinking({ message, thinkingNow, startedAt }: ThinkingProps) {
  const [open, setOpen] = useState(false)
  const elapsed = useElapsedSeconds(thinkingNow ? startedAt : null)
  const label = thinkingNow
    ? elapsed >= 1
      ? `Thinking for ${formatSeconds(elapsed)}`
      : 'Thinking'
    : message.reasoningSeconds !== null
      ? `Thought for ${formatSeconds(message.reasoningSeconds)}`
      : 'Thoughts'

  return (
    <div className="mb-2.5">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="-ml-1 flex h-7 items-center gap-0.5 rounded-md px-1 text-[13px] text-soft transition-colors hover:text-ink"
      >
        <span className={clsx(thinkingNow && 'shimmer')}>{label}</span>
        <ChevronRight
          size={14}
          className={clsx('transition-transform duration-150', open && 'rotate-90')}
        />
      </button>
      {open && (
        <div className="mt-1.5 animate-fade-in border-edge border-l-2 pl-3.5">
          <Markdown text={message.reasoning} quiet />
        </div>
      )}
    </div>
  )
}

/** Shown from sending until the first token arrives. */
function Waiting({ reading }: { reading: { processed: number; total: number } | null }) {
  if (reading && reading.total > 0) {
    return (
      <p className="shimmer text-[13px]">
        Reading the conversation, {formatCount(reading.processed)} of {formatCount(reading.total)}{' '}
        tokens
      </p>
    )
  }
  return (
    <span
      role="status"
      aria-label="Waiting for the model"
      className="caret-blink inline-block size-2.5 rounded-full bg-ink"
    />
  )
}

function ReplyNote({ message }: { message: AssistantMessage }) {
  if (message.status === 'stopped') return <span>Stopped</span>
  if (message.finishReason === 'length') {
    return (
      <span title="Raise “Reply length” in the model panel for longer replies.">
        Reached the reply length limit
      </span>
    )
  }
  return null
}

function SpeedLine({ stats }: { stats: ReplyStats }) {
  const parts = [
    stats.tokensPerSecond !== null ? `${stats.tokensPerSecond.toFixed(1)} tokens/s` : null,
    `${formatSeconds(stats.secondsToFirstToken)} to first token`,
    `${formatCount(stats.replyTokens)} tokens`,
  ].filter(Boolean)
  const prompt =
    stats.promptTokens !== null
      ? `Prompt: ${formatCount(stats.promptTokens)} tokens, ${formatCount(stats.cachedTokens)} reused from the previous turn`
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
