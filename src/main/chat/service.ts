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

export class ChatService {
  private readonly streams = new Map<string, AbortController>()

  constructor(private readonly options: ChatServiceOptions) {}

  /** Starts a reply and returns the id its events carry. */
  start(request: ChatRequest): string {
    const streamId = randomUUID()
    const controller = new AbortController()
    this.streams.set(streamId, controller)
    void this.stream(streamId, request, controller.signal).finally(() =>
      this.streams.delete(streamId),
    )
    return streamId
  }

  /** Stops a reply; the engine stops generating when the connection closes. */
  stop(streamId: string): void {
    this.streams.get(streamId)?.abort()
  }

  stopAll(): void {
    for (const controller of this.streams.values()) controller.abort()
  }

  private async stream(streamId: string, request: ChatRequest, signal: AbortSignal): Promise<void> {
    const emit = (event: StreamEventBody) => this.options.emit({ streamId, ...event })
    const engine = this.options.engineState()
    if (engine.phase !== 'ready') {
      emit({
        type: 'error',
        error: { message: t('chat.error.noModel.message'), hint: t('chat.error.noModel.hint') },
      })
      return
    }

    const meter = new ReplyMeter()
    let finishReason: FinishReason | null = null
    const { remote } = engine.target.model
    try {
      const body = buildCompletionBody(request, engine.target.model, engine.api.modelId, {
        images: engine.acceptsImages,
        extensions: !remote || remote.kind === 'monstarx',
      })
      const key = remote ? this.options.serverKey(remote.baseUrl) : null
      const response = await fetch(`${engine.api.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          // Another MonstarX Studio shows its owner which computer is chatting.
          ...(remote ? (remote.kind === 'monstarx' ? connectedHeaders() : appHeaders()) : {}),
          ...(key ? { authorization: `Bearer ${key}` } : {}),
        },
        body: JSON.stringify(body),
        signal,
      })
      if (remote && (response.status === 401 || response.status === 403)) {
        emit({ type: 'error', error: { message: t('network.error.keyRefused') } })
        return
      }
      if (!response.ok || !response.body) {
        emit({ type: 'error', error: await describeEngineError(response) })
        return
      }

      const parser = createSseParser((message) => {
        if (message.kind === 'comment') {
          const progress = READING_PROGRESS.exec(message.text)
          if (progress) {
            emit({ type: 'reading', processed: Number(progress[1]), total: Number(progress[2]) })
          }
          return
        }
        if (message.data === '[DONE]') return
        const chunk = parseChunk(message.data)
        if (!chunk) return
        if (chunk.usage) meter.usage = chunk.usage
        if (chunk.finishReason) finishReason = chunk.finishReason
        if (chunk.content || chunk.reasoning) {
          meter.countToken()
          emit({ type: 'delta', content: chunk.content, reasoning: chunk.reasoning })
        }
      })
      const decoder = new TextDecoder()
      for await (const bytes of response.body) parser.push(decoder.decode(bytes, { stream: true }))
      emit({ type: 'done', finishReason, stats: meter.stats() })
    } catch (error) {
      if (signal.aborted) {
        emit({ type: 'done', finishReason: null, stats: meter.stats() })
      } else if (remote) {
        emit({
          type: 'error',
          error: {
            message: t('network.error.lost', { host: remote.host }),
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

interface Usage {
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

  stats(): ReplyStats | null {
    if (this.firstTokenAt === null) return null
    // A stopped reply has no usage report; one streamed chunk is one token.
    const replyTokens = this.usage?.replyTokens ?? this.chunks
    const seconds = (this.lastTokenAt - this.firstTokenAt) / 1000
    return {
      promptTokens: this.usage?.promptTokens ?? null,
      cachedTokens: this.usage?.cachedTokens ?? 0,
      replyTokens,
      secondsToFirstToken: (this.firstTokenAt - this.startedAt) / 1000,
      tokensPerSecond: replyTokens > 1 && seconds > 0 ? (replyTokens - 1) / seconds : null,
    }
  }
}

interface Chunk {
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
  return {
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
  reason = reason.trim()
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
    details: reason || `HTTP ${response.status}`,
  }
}

/** "9,000" → 9000. */
function parseCount(text: string): number {
  return Number(text.replaceAll(',', ''))
}
