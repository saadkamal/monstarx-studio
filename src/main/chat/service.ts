/**
 * Streams replies from the engine to the interface.
 *
 * The interface never talks to the network. It asks for a reply over IPC and
 * receives `chat:event`s; this service makes the HTTP request to the engine,
 * parses the stream and measures its speed.
 */

import { randomUUID } from 'node:crypto'
import { formatCount } from '@shared/format'
import { t } from '@shared/i18n'
import type {
  AppError,
  ChatRequest,
  ChatStreamEvent,
  EngineState,
  FinishReason,
  ReplyStats,
} from '@shared/types'
import { asNumber, asRecord } from '../files'
import { appHeaders, connectedHeaders } from '../network/identity'
import { buildCompletionBody } from './request'
import { createSseParser } from './sse'

export interface ChatServiceOptions {
  engineState: () => EngineState
  emit: (event: ChatStreamEvent) => void
  /** The access key for a server on another computer, if it has one. */
  serverKey: (baseUrl: string) => string | null
}

/** `: keepalive 512/4096`, sent while the engine reads a long prompt. */
const READING_PROGRESS = /^keepalive (\d+)\/(\d+)$/
/** Engine errors up to this length are plain enough to show as the message itself. */
const SHORT_ERROR = 300
/**
 * How `mlx_server.py` refuses a conversation that does not fit, with both
 * counts written as "9,000". The engine speaks English only, and this is the
 * one error of its own that a user meets in normal use, so it is recognised
 * and told again in the app's language.
 */
const OVER_CONTEXT_LIMIT =
  /^This conversation needs ([\d,]+) tokens but the context limit is ([\d,]+)\./

type StreamEventBody<T = ChatStreamEvent> = T extends unknown ? Omit<T, 'streamId'> : never

/** What an engine reports inside a reply it had already begun. */
class ReplyError extends Error {}

export class ReplyStreams {
  private readonly streams = new Map<string, AbortController>()

  constructor(private readonly emitEvent: (event: ChatStreamEvent) => void) {}

  startStream(
    streamId: string,
    fetchResponse: (signal: AbortSignal) => Promise<Response>,
    source?: { host: string } | 'openrouter',
  ): string {
    if (
      typeof streamId !== 'string' ||
      !/^[a-zA-Z0-9-]{1,64}$/.test(streamId) ||
      this.streams.has(streamId)
    )
      throw new Error('Invalid stream ID.')
    const controller = new AbortController()
    this.streams.set(streamId, controller)
    void this.stream(streamId, fetchResponse, controller.signal, source).finally(() =>
      this.streams.delete(streamId),
    )
    return streamId
  }

  stop(streamId: string): void {
    this.streams.get(streamId)?.abort()
  }

  stopAll(): void {
    for (const controller of this.streams.values()) controller.abort()
  }

  private async stream(
    streamId: string,
    fetchResponse: (signal: AbortSignal) => Promise<Response>,
    signal: AbortSignal,
    source?: { host: string } | 'openrouter',
  ): Promise<void> {
    const emit = (event: StreamEventBody) => this.emitEvent({ streamId, ...event })
    const hosted = source === 'openrouter'
    const host = typeof source === 'object' ? source.host : undefined
    const meter = new ReplyMeter()
    let finishReason: FinishReason | null = null
    try {
      const response = await fetchResponse(signal)
      if (host && (response.status === 401 || response.status === 403)) {
        emit({ type: 'error', error: { message: t('network.error.keyRefused') } })
        return
      }
      if (!response.ok || !response.body) {
        emit({ type: 'error', error: await describeEngineError(response) })
        return
      }

      let completed = false
      const parser = createSseParser((message) => {
        if (message.kind === 'comment') {
          const progress = READING_PROGRESS.exec(message.text)
          if (progress) {
            emit({ type: 'reading', processed: Number(progress[1]), total: Number(progress[2]) })
          }
          return
        }
        if (message.data === '[DONE]') {
          completed = true
          return
        }
        const chunk = parseChunk(message.data)
        if (!chunk) return
        if (chunk.error) throw new ReplyError(chunk.error)
        if (chunk.usage) meter.usage = chunk.usage
        if (chunk.finishReason) finishReason = chunk.finishReason
        if (chunk.content || chunk.reasoning) {
          meter.countToken()
          emit({ type: 'delta', content: chunk.content, reasoning: chunk.reasoning })
        }
      })
      const decoder = new TextDecoder()
      for await (const bytes of response.body) parser.push(decoder.decode(bytes, { stream: true }))
      if (hosted && !completed && !finishReason) throw new Error(t('router.interrupted'))
      emit({ type: 'done', finishReason, stats: meter.stats(hosted) })
    } catch (error) {
      if (signal.aborted) {
        emit({ type: 'done', stopped: true, finishReason: null, stats: meter.stats(hosted) })
      } else if (hosted) {
        emit({
          type: 'error',
          error: { message: error instanceof Error ? error.message : String(error) },
        })
      } else if (error instanceof ReplyError) {
        emit({ type: 'error', error: describeReason(error.message) })
      } else if (host) {
        emit({
          type: 'error',
          error: {
            message: t('network.error.lost', { host }),
            hint: t('network.error.lostHint'),
            details: error instanceof Error ? error.message : String(error),
          },
        })
      } else {
        emit({
          type: 'error',
          error: {
            message: t('chat.error.notResponding.message'),
            hint: t('chat.error.notResponding.hint'),
            details: error instanceof Error ? (error.stack ?? error.message) : String(error),
          },
        })
      }
    }
  }
}

export class ChatService extends ReplyStreams {
  constructor(private readonly options: ChatServiceOptions) {
    super(options.emit)
  }

  /** Register before fetching so an immediate Stop always has a destination. */
  start(request: ChatRequest, streamId: string = randomUUID()): string {
    const engine = this.options.engineState()
    if (engine.phase !== 'ready') {
      this.options.emit({
        streamId,
        type: 'error',
        error: { message: t('chat.error.noModel.message'), hint: t('chat.error.noModel.hint') },
      })
      return streamId
    }
    const { remote } = engine.target.model
    const body = buildCompletionBody(request, engine.target.model, engine.api.modelId, {
      images: engine.acceptsImages,
      extensions: !remote || remote.kind === 'monstarx',
    })
    const key = remote ? this.options.serverKey(remote.baseUrl) : null
    return this.startStream(
      streamId,
      (signal) =>
        fetch(`${engine.api.baseUrl}/chat/completions`, {
          method: 'POST',
          signal,
          headers: {
            'content-type': 'application/json',
            ...(remote ? (remote.kind === 'monstarx' ? connectedHeaders() : appHeaders()) : {}),
            ...(key ? { authorization: `Bearer ${key}` } : {}),
          },
          body: JSON.stringify(body),
        }),
      remote ? { host: remote.host } : undefined,
    )
  }
}

interface Usage {
  costUsd?: number
  promptTokens: number
  cachedTokens: number
  replyTokens: number
}

/** Times a reply. Speed excludes the wait for the first token, as engines report it. */
class ReplyMeter {
  usage: Usage | null = null
  private readonly startedAt = performance.now()
  private firstTokenAt: number | null = null
  private lastTokenAt = 0
  private chunks = 0

  countToken(): void {
    this.lastTokenAt = performance.now()
    this.firstTokenAt ??= this.lastTokenAt
    this.chunks += 1
  }

  stats(requireUsage: boolean): ReplyStats | null {
    if (requireUsage && !this.usage) return null
    if (this.firstTokenAt === null) return null
    // A stopped reply has no usage report; one streamed chunk is one token.
    const replyTokens = this.usage?.replyTokens ?? this.chunks
    const seconds = (this.lastTokenAt - this.firstTokenAt) / 1000
    return {
      ...(this.usage?.costUsd !== undefined ? { costUsd: this.usage.costUsd } : {}),
      promptTokens: this.usage?.promptTokens ?? null,
      cachedTokens: this.usage?.cachedTokens ?? 0,
      replyTokens,
      secondsToFirstToken: (this.firstTokenAt - this.startedAt) / 1000,
      tokensPerSecond: replyTokens > 1 && seconds > 0 ? (replyTokens - 1) / seconds : null,
    }
  }
}

interface Chunk {
  error?: string
  content: string
  reasoning: string
  finishReason: FinishReason | null
  usage: Usage | null
}

/** Reads one streamed chunk of an OpenAI-style chat completion. */
export function parseChunk(json: string): Chunk | null {
  let payload: Record<string, unknown>
  try {
    payload = asRecord(JSON.parse(json))
  } catch {
    return null
  }
  const choice = asRecord(Array.isArray(payload.choices) ? payload.choices[0] : null)
  const delta = asRecord(choice.delta)
  const usage = asRecord(payload.usage)
  const promptTokens = asNumber(usage.prompt_tokens)
  const replyTokens = asNumber(usage.completion_tokens)
  const reason = choice.finish_reason
  const problem = payload.error ?? choice.error
  const detail = typeof problem === 'string' ? problem : asRecord(problem).message
  const cost = asNumber(usage.cost)
  return {
    ...(problem || reason === 'error' || reason === 'content_filter'
      ? { error: typeof detail === 'string' ? detail : t('router.interrupted') }
      : {}),
    content: typeof delta.content === 'string' ? delta.content : '',
    // mlx-lm calls it `reasoning`; other servers use `reasoning_content`.
    reasoning:
      typeof delta.reasoning === 'string'
        ? delta.reasoning
        : typeof delta.reasoning_content === 'string'
          ? delta.reasoning_content
          : '',
    finishReason: reason === 'stop' || reason === 'length' ? reason : null,
    usage:
      promptTokens !== null && replyTokens !== null
        ? {
            ...(cost !== null && cost >= 0 ? { costUsd: cost } : {}),
            promptTokens,
            replyTokens,
            cachedTokens: asNumber(asRecord(usage.prompt_tokens_details).cached_tokens) ?? 0,
          }
        : null,
  }
}

async function describeEngineError(response: Response): Promise<AppError> {
  const text = await response.text().catch(() => '')
  let reason = text
  try {
    const error = asRecord(JSON.parse(text)).error
    if (typeof error === 'string') reason = error
    else if (typeof asRecord(error).message === 'string') reason = String(asRecord(error).message)
  } catch {
    // Not JSON; show the text as it is.
  }
  return describeReason(reason.trim(), response.status)
}

/** What the harness and Node say when nothing answers at an address. */
const NO_ANSWER =
  /^(?:Connection error|fetch failed|terminated|Request timed out)|ECONNREFUSED|ECONNRESET/

/** Why the agent's model did not answer, in the words of the other chats. */
export function describeAgentError(reason: string, source: { host: string } | null): AppError {
  if (!NO_ANSWER.test(reason)) return describeReason(reason)
  return source
    ? {
        message: t('network.error.lost', source),
        hint: t('network.error.lostHint'),
        details: reason,
      }
    : {
        message: t('chat.error.notResponding.message'),
        hint: t('chat.error.notResponding.hint'),
        details: reason,
      }
}

/** Shows a short reason as it is, and a long one as details. */
function describeReason(reason: string, status?: number): AppError {
  const overLimit = OVER_CONTEXT_LIMIT.exec(reason)
  if (overLimit) {
    const [, needed = '', limit = ''] = overLimit
    return {
      message: t('chat.error.overContextLimit', {
        needed: formatCount(parseCount(needed)),
        limit: formatCount(parseCount(limit)),
      }),
    }
  }
  if (reason && reason.length <= SHORT_ERROR && !reason.includes('\n')) return { message: reason }
  return {
    message: t('chat.error.noAnswer.message'),
    hint: t('chat.error.noAnswer.hint'),
    details: reason || `HTTP ${status}`,
  }
}

/** "9,000" → 9000. */
function parseCount(text: string): number {
  return Number(text.replaceAll(',', ''))
}
