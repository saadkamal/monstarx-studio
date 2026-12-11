/** The open chat: its messages, and the composer underneath. */

import { t } from '@shared/i18n'
import type { EngineState } from '@shared/types'
import { ArrowDown } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { selectActiveChat, setModelViewOpen, useStudio } from '../state/store'
import { DropZone } from './Attachments'
import { Composer } from './Composer'
import { Message } from './Message'
import { Button, Spinner } from './ui'

/** Within this distance of the end, new text keeps the view pinned to the bottom. */
const STICK_DISTANCE = 64

export function Conversation() {
  const chat = useStudio(selectActiveChat)
  const engine = useStudio((state) => state.engine)
  const streaming = useStudio((state) => state.stream !== null)
  const messages = chat?.messages ?? []
  const canAsk = engine.phase === 'ready' && !streaming

  const scroller = useRef<HTMLDivElement>(null)
  const pinned = useRef(true)
  const [atBottom, setAtBottom] = useState(true)

  const onScroll = () => {
    const element = scroller.current
    if (!element) return
    const distance = element.scrollHeight - element.scrollTop - element.clientHeight
    pinned.current = distance < STICK_DISTANCE
    setAtBottom(pinned.current)
  }
  const scrollToBottom = (smooth: boolean) => {
    const element = scroller.current
    if (!element) return
    pinned.current = true
    element.scrollTo({ top: element.scrollHeight, behavior: smooth ? 'smooth' : 'instant' })
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: a different chat opens at its end
  useEffect(() => scrollToBottom(false), [chat?.id])
  // biome-ignore lint/correctness/useExhaustiveDependencies: follows the text as a reply streams in
  useLayoutEffect(() => {
    if (pinned.current) scrollToBottom(false)
  }, [messages])

  return (
    <DropZone enabled={engine.phase === 'ready'}>
      <div ref={scroller} onScroll={onScroll} className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <EmptyChat engine={engine} />
        ) : (
          <div className="mx-auto flex w-full max-w-[760px] flex-col gap-7 px-6 pt-4 pb-10">
            {messages.map((message, index) => (
              <Message
                key={message.id}
                message={message}
                isLast={index === messages.length - 1}
                canAsk={canAsk}
              />
            ))}
          </div>
        )}
      </div>

      <div className="relative mx-auto w-full max-w-[760px] px-6 pb-5">
        {!atBottom && (
          <button
            type="button"
            aria-label={t('conversation.scrollToLatest')}
            onClick={() => scrollToBottom(true)}
            className="-top-11 -translate-x-1/2 absolute left-1/2 flex size-8 animate-fade-in items-center justify-center rounded-full border border-edge bg-raised text-soft shadow-float hover:text-ink"
          >
            <ArrowDown size={15} />
          </button>
        )}
        {engine.phase === 'ready' ? (
          <Composer target={engine.target} />
        ) : (
          <NoModelBar engine={engine} />
        )}
      </div>
    </DropZone>
  )
}

function EmptyChat({ engine }: { engine: EngineState }) {
  if (engine.phase !== 'ready') return null
  const { model, adapter } = engine.target
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 pb-10 text-center">
      <h1 className="font-semibold text-[26px] tracking-[-0.02em]">
        {t('conversation.emptyTitle')}
      </h1>
      <p className="mt-2 max-w-md text-[14px] text-soft">
        {model.remote
          ? t('conversation.emptyBodyRemote', { model: model.name, host: model.remote.host })
          : adapter
            ? t('conversation.emptyBodyWithAdapter', { model: model.name, adapter: adapter.name })
            : t('conversation.emptyBody', { model: model.name })}
      </p>
    </div>
  )
}

/** Stands in for the composer while no model can answer. */
function NoModelBar({ engine }: { engine: EngineState }) {
  const loading = engine.phase === 'loading'
  return (
    <div className="flex h-14 items-center gap-3 rounded-[20px] border border-edge bg-surface pe-3 ps-4">
      {loading && <Spinner />}
      <p className="min-w-0 flex-1 truncate text-[14px] text-soft">
        {loading
          ? t('conversation.loadingModel', { model: engine.target.model.name })
          : t('conversation.noModel')}
      </p>
      <Button variant={loading ? 'secondary' : 'primary'} onClick={() => setModelViewOpen(true)}>
        {loading ? t('conversation.showLoading') : t('conversation.chooseModel')}
      </Button>
    </div>
  )
}
