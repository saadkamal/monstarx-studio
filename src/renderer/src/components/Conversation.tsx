/** The open chat: its messages, and the composer underneath. */

import { t } from '@shared/i18n'
import { hostedModel, matchesLocal } from '@shared/openrouter'
import type {
  AgentSetup,
  AssistantMessage,
  Chat,
  EngineState,
  ModelInfo,
  OpenRouterChat,
} from '@shared/types'
import {
  ArrowDown,
  ArrowLeftRight,
  Cloud,
  Columns2,
  CornerDownRight,
  Laptop,
  Square,
} from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  canSendInChat,
  openAnswer,
  openModel,
  selectActiveChat,
  selectIsStreamingHere,
  selectStreamingChatId,
  setModelViewOpen,
  setRouterOpen,
  stopAnswer,
  stopReply,
  useStudio,
} from '../state/store'
import { EmptyAgentChat } from './AgentControls'
import { DropZone } from './Attachments'
import { Composer, RoundButton, useParams } from './Composer'
import { Message } from './Message'
import { Button, IconButton, Spinner } from './ui'

/** Within this distance of the end, new text keeps the view pinned to the bottom. */
const STICK_DISTANCE = 64

export function Conversation() {
  const chat = useStudio(selectActiveChat)
  const engine = useStudio((state) => state.engine)
  const streaming = useStudio(selectStreamingChatId) !== null
  const ready = useStudio(canSendInChat)
  const connected = useStudio((state) => state.routerConnected)
  const route = chat?.openRouter
  const target = route
    ? { model: hostedModel(route.model), adapter: null }
    : engine.phase === 'ready'
      ? engine.target
      : null
  const messages = chat?.messages ?? []
  // A greeting alone is no conversation yet.
  const newAgentChat = chat?.agent && !messages.some((message) => message.role === 'user')
  const canAsk = ready && !streaming

  const scroller = useRef<HTMLDivElement>(null)
  const pinned = useRef(true)
  const size = useRef('')
  const [atBottom, setAtBottom] = useState(true)

  const onScroll = () => {
    const element = scroller.current
    // While the window is being resized the text moves by itself. The observer below follows that.
    if (!element || size.current !== `${element.clientWidth}x${element.clientHeight}`) return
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
  // Stays at the end when the window is resized: a question from the agent must not slip out of view.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the function reads only references
  useEffect(() => {
    const element = scroller.current
    if (!element) return
    const observer = new ResizeObserver(() => {
      size.current = `${element.clientWidth}x${element.clientHeight}`
      if (pinned.current) scrollToBottom(false)
      else onScroll()
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <DropZone enabled={ready}>
      {/* Positioned, so that labels for screen readers in it scroll along and do not stretch the window. */}
      <div ref={scroller} onScroll={onScroll} className="relative flex-1 overflow-y-auto">
        {newAgentChat && chat.agent && target ? (
          <NewAgentChat setup={chat.agent} model={target.model} />
        ) : messages.length === 0 ? (
          route ? (
            <div className="m-auto flex h-full max-w-lg flex-col items-center justify-center gap-2 px-6 pb-10 text-center">
              {route.local ? (
                <Columns2 size={24} className="mb-2 text-soft" />
              ) : (
                <Cloud size={24} className="mb-2 text-soft" />
              )}
              <h1 className="font-semibold text-[23px]">
                {route.local ? t('router.compare') : route.model.name}
              </h1>
              <p className="text-[14px] text-soft">
                {route.local ? t('router.pairedHint') : t('router.notice')}
              </p>
              {route.local && (
                <p className="text-[13px] text-soft">
                  {route.local.name} + {route.model.name}
                </p>
              )}
            </div>
          ) : (
            <EmptyChat engine={engine} />
          )
        ) : (
          chat && (
            <div
              className={
                '@container mx-auto flex w-full flex-col gap-7 px-6 pt-4 pb-10 ' +
                (route?.local ? 'max-w-[1320px]' : 'max-w-[760px]')
              }
            >
              <ChatMessages
                chat={chat}
                canAsk={canAsk}
                busy={streaming}
                engine={engine}
                connected={connected}
              />
            </div>
          )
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
        {ready && target ? (
          <Composer target={target} />
        ) : route ? (
          <div className="flex items-center gap-3 rounded-xl border border-edge p-3">
            <p className="min-w-0 flex-1 text-soft">
              {!connected
                ? t('router.needKey')
                : t('router.loadLocal', { model: route.local?.name ?? '' })}
            </p>
            <Button
              onClick={() =>
                !connected
                  ? setRouterOpen(true, 'reconnect')
                  : route.local && void openModel(route.local.path, route.local.adapter)
              }
            >
              {!connected ? t('connect.connect') : t('conversation.chooseModel')}
            </Button>
            <StopButton />
          </div>
        ) : (
          <NoModelBar engine={engine} />
        )}
      </div>
    </DropZone>
  )
}

function NewAgentChat({ setup, model }: { setup: AgentSetup; model: ModelInfo }) {
  return <EmptyAgentChat setup={setup} model={model} params={useParams(model)} />
}

function ChatMessages({
  chat,
  canAsk,
  busy,
  engine,
  connected,
}: {
  chat: Chat
  canAsk: boolean
  busy: boolean
  engine: EngineState
  connected: boolean
}) {
  const route = chat.openRouter
  const lastPrompt = chat.messages.findLastIndex((m) => m.role === 'user')
  return chat.messages.map((message, index) => {
    if (!route || message.role === 'user')
      return (
        <Message
          key={message.id}
          message={message}
          isLast={index === chat.messages.length - 1}
          canAsk={canAsk}
        />
      )
    // Assistant messages following one prompt form a single row, including saved partial turns.
    if (chat.messages[index - 1]?.role === 'assistant') return null
    const replies: AssistantMessage[] = []
    for (let i = index; i < chat.messages.length; i++) {
      const next = chat.messages[i]
      if (next?.role !== 'assistant') break
      replies.push(next)
    }
    return (
      <div
        key={message.id}
        className={route.local ? 'grid grid-cols-1 gap-3 @min-[640px]:grid-cols-2' : ''}
      >
        {replies.map((reply) => (
          <ReplyCard
            key={reply.id}
            route={route}
            reply={reply}
            last={index > lastPrompt}
            busy={busy}
            canAsk={
              !busy &&
              (reply.lane === 'local'
                ? !!route.local && matchesLocal(engine, route.local)
                : connected)
            }
          />
        ))}
      </div>
    )
  })
}

function ReplyCard({
  route,
  reply,
  last,
  busy,
  canAsk,
}: {
  route: OpenRouterChat
  reply: AssistantMessage
  last: boolean
  busy: boolean
  canAsk: boolean
}) {
  const local = reply.lane === 'local'
  return (
    <section
      aria-label={local ? route.local?.name : route.model.name}
      className={route.local ? 'min-w-0 rounded-xl border border-edge bg-surface p-4' : 'min-w-0'}
    >
      <div className="mb-3 flex min-w-0 items-center gap-2 text-[12px] text-soft">
        {local ? <Laptop size={15} /> : <Cloud size={15} />}
        <span className="truncate font-medium" title={local ? route.local?.name : route.model.id}>
          {local ? route.local?.name : route.model.name}
        </span>
        <span className="ms-auto shrink-0 text-faint">
          {local ? t('connect.thisComputer') : 'OpenRouter'}
        </span>
        {route.local && reply.status === 'streaming' && (
          <IconButton
            className="size-6!"
            label={t('common.cancel')}
            onClick={() => stopAnswer(reply.id)}
          >
            <Square size={11} />
          </IconButton>
        )}
      </div>
      <Message message={reply} isLast={last} canAsk={canAsk} />
      {route.local && reply.content && !busy && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 border-edge border-t pt-2.5 text-[12px] text-soft">
          <button
            type="button"
            onClick={() => openAnswer(reply.id, 'follow')}
            className="flex items-center gap-1 hover:text-ink"
          >
            <CornerDownRight size={13} />
            {t('router.follow')}
          </button>
          <button
            type="button"
            onClick={() => openAnswer(reply.id, 'review')}
            className="flex items-center gap-1 hover:text-ink"
          >
            <ArrowLeftRight size={13} />
            {t('router.review')}
          </button>
        </div>
      )}
    </section>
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
      <StopButton />
    </div>
  )
}

/** An agent can still be at work, on a long command for one, when its model has gone. */
function StopButton() {
  const working = useStudio(selectIsStreamingHere)
  if (!working) return null
  return (
    <RoundButton label={t('composer.stop')} onClick={stopReply}>
      <Square size={12} fill="currentColor" />
    </RoundButton>
  )
}
