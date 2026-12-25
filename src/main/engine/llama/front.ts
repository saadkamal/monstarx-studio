/**
 * The local API in front of llama-server.
 *
 * llama-server listens on a private port, behind a key only this front knows,
 * so no web page or other program can use it directly. The front serves the
 * same API as the MLX engine on the Mac: one model, under the name the app
 * gives it, whatever name a request asks for, and the app's extensions to a
 * chat request, which it turns into llama-server's own fields:
 *
 * - `context_length`: the most tokens the conversation and the reply may use.
 *   The oldest turns that no longer fit are left out, and the reply is capped,
 *   as `mlx_server.py` does. The context llama.cpp set aside when it loaded
 *   the model is the upper bound.
 * - `thinking_budget`: becomes llama.cpp's own budget, with the same
 *   hand-over note the MLX engine writes when thinking runs out. A request
 *   without one gets the default the model was loaded with, as with MLX. The
 *   default lives here rather than in llama-server, where a request could
 *   not turn it off.
 * - `keep_all_turns`: refuses a conversation that does not fit instead of
 *   leaving out its oldest turns. An agent shortens its conversation itself,
 *   and would lose track of its work without them.
 * - `continue_last_message`: llama.cpp always continues a final assistant
 *   message, so it is simply dropped.
 *
 * While llama.cpp reads a long prompt, the front reports its progress as
 * `: keepalive <done>/<total>` comments, the way mlx-lm does. Everything
 * that uses the engine, the chat window, other apps and other computers
 * through sharing, gets the same behaviour.
 */

import {
  createServer,
  request as httpRequest,
  type IncomingMessage,
  type Server,
  type ServerResponse,
} from 'node:http'
import type { AddressInfo } from 'node:net'
import { asNumber, asRecord } from '../../files'

export interface FrontOptions {
  /** llama-server's private address, such as `http://127.0.0.1:52311`. */
  upstream: string
  /** The key llama-server was started with. */
  apiKey: string
  /** The name the model is served under. */
  modelId: string
  acceptsImages: boolean
  /** The context llama.cpp allocated, which no request can go beyond. */
  contextSize: number
  /** The reply length for a request that does not ask for one. */
  replyLength: number
  /** The thinking limit for a request that does not set one; 0 for none. */
  thinkingBudget: number
}

/**
 * Written for the model when its thinking budget runs out, just before the
 * end of its thinking; the same words as `_THINKING_LIMIT_NOTE` in
 * `mlx_server.py`, where the reasons for them are.
 */
export const THINKING_LIMIT_NOTE =
  "\n\nI've reached my thinking limit, so I'll stop here and answer the question now.\n"

const MAX_BODY_BYTES = 64 * 1024 * 1024
/** Roles that stay however long a conversation gets. */
const FIXED_ROLES = new Set(['system', 'developer'])

type Message = Record<string, unknown> & { role?: unknown }

/** A request the front refuses, with the status and message the client gets. */
class Refusal extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message)
  }
}

/** In the words the MLX engine uses, which the app recognises. */
function tooLong(needed: number, limit: number): Refusal {
  return new Refusal(
    400,
    `This conversation needs ${needed.toLocaleString('en-US')} tokens but the context limit is ${limit.toLocaleString('en-US')}. Start a new chat, shorten the message or raise the context limit.`,
  )
}

export class LlamaFront {
  private server: Server | null = null
  private readonly created = Math.floor(Date.now() / 1000)

  constructor(private readonly options: FrontOptions) {}

  /** Starts serving on 127.0.0.1 at `port`. Rejects when the port is taken. */
  listen(port: number, host = '127.0.0.1'): Promise<number> {
    const server = createServer((request, response) => void this.handle(request, response))
    this.server = server
    return new Promise((resolve, reject) => {
      server.once('error', reject)
      server.listen({ port, host, exclusive: true }, () => {
        server.off('error', reject)
        resolve((server.address() as AddressInfo).port)
      })
    })
  }

  close(): Promise<void> {
    const server = this.server
    this.server = null
    if (!server) return Promise.resolve()
    return new Promise((resolve) => {
      server.close(() => resolve())
      // Replies in progress end with the engine.
      server.closeAllConnections()
    })
  }

  private async handle(request: IncomingMessage, response: ServerResponse): Promise<void> {
    setCorsHeaders(response)
    const path = new URL(request.url ?? '/', 'http://localhost').pathname
    try {
      if (request.method === 'OPTIONS') {
        response.writeHead(204).end()
      } else if (request.method === 'GET' && path === '/health') {
        sendJson(response, 200, { status: 'ok' })
      } else if (request.method === 'GET' && path === '/v1/models') {
        sendJson(response, 200, {
          object: 'list',
          data: [
            {
              id: this.options.modelId,
              object: 'model',
              created: this.created,
              owned_by: 'monstarx-studio',
              capabilities: { vision: this.options.acceptsImages },
            },
          ],
        })
      } else if (request.method === 'POST' && path === '/v1/chat/completions') {
        const body = await readJson(request)
        await this.chat(body, request, response)
      } else if (request.method === 'POST' && path === '/v1/completions') {
        const body = await readJson(request)
        this.forward('/v1/completions', body, request, response, { progress: false })
      } else {
        sendError(response, 404, 'Not found.')
      }
    } catch (error) {
      if (response.headersSent) {
        response.destroy()
      } else if (error instanceof Refusal) {
        sendError(response, error.status, error.message)
      } else {
        sendError(response, 500, error instanceof Error ? error.message : String(error))
      }
    }
  }

  private async chat(
    body: Record<string, unknown>,
    request: IncomingMessage,
    response: ServerResponse,
  ): Promise<void> {
    const {
      context_length: contextLength,
      thinking_budget: thinkingBudget,
      continue_last_message: _continue,
      keep_all_turns: keepAllTurns,
      ...rest
    } = body
    const upstream: Record<string, unknown> = { ...rest, model: this.options.modelId }

    // 0 means no limit. llama.cpp reads 0 as "stop thinking now", so then
    // nothing is sent.
    const budget = asWholeNumber(thinkingBudget) ?? this.options.thinkingBudget
    if (budget > 0) {
      upstream.thinking_budget_tokens = budget
      upstream.reasoning_budget_message = THINKING_LIMIT_NOTE
    }

    const requested = asWholeNumber(contextLength)
    const limit = Math.min(
      requested !== null && requested > 0 ? requested : this.options.contextSize,
      this.options.contextSize,
    )
    if (Array.isArray(upstream.messages))
      await this.fitContext(upstream, limit, keepAllTurns === true)

    const wantsProgress = upstream.return_progress === true
    if (upstream.stream === true) upstream.return_progress = true
    this.forward('/v1/chat/completions', upstream, request, response, {
      progress: upstream.stream === true,
      clientWantsProgress: wantsProgress,
    })
  }

  /**
   * Leaves out the oldest turns until the conversation and room for a useful
   * reply fit the limit, then caps the reply to what is left. Room is the
   * requested reply length or a quarter of the limit, whichever is less, and
   * at least 256 tokens. Mirrors `_tokenize_within_limit` in mlx_server.py.
   */
  private async fitContext(
    body: Record<string, unknown>,
    limit: number,
    keepAllTurns: boolean,
  ): Promise<void> {
    let messages = body.messages as Message[]
    const reply =
      asWholeNumber(body.max_tokens) ??
      asWholeNumber(body.max_completion_tokens) ??
      this.options.replyLength
    const room = Math.min(reply, Math.max(256, Math.floor(limit / 4)))

    let count = await this.countTokens(body, messages)
    // Counting failed, for example on a template the engine cannot apply
    // without images; the engine still refuses what does not fit.
    if (count === null) return
    if (keepAllTurns && count + room > limit) throw tooLong(count + room, limit)
    let dropped = 0
    while (count + room > limit) {
      const shorter = withoutOldestTurn(messages)
      if (!shorter) break
      dropped += messages.length - shorter.length
      messages = shorter
      const recount = await this.countTokens(body, messages)
      if (recount === null) break
      count = recount
    }
    if (count >= limit) throw tooLong(count, limit)
    if (dropped > 0) body.messages = messages
    body.max_tokens = Math.min(reply, limit - count)
    delete body.max_completion_tokens
  }

  /**
   * The prompt's length in tokens, as llama-server counts it for the same
   * request: its template, its tokenizer, and the tokens of any images.
   */
  private async countTokens(
    body: Record<string, unknown>,
    messages: Message[],
  ): Promise<number | null> {
    const { stream: _stream, stream_options: _options, ...request } = body
    const counted = await this.call('/v1/chat/completions/input_tokens', { ...request, messages })
    return asNumber(asRecord(counted).input_tokens)
  }

  /** A small request to llama-server; null when it fails. */
  private async call(path: string, body: unknown): Promise<unknown> {
    try {
      const response = await fetch(`${this.options.upstream}${path}`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${this.options.apiKey}`,
        },
        body: JSON.stringify(body),
      })
      return response.ok ? await response.json() : null
    } catch {
      return null
    }
  }

  /**
   * Sends a request on to llama-server and streams its answer back. A
   * client that stops reading stops the engine writing.
   */
  private forward(
    path: string,
    body: unknown,
    request: IncomingMessage,
    response: ServerResponse,
    stream: { progress: boolean; clientWantsProgress?: boolean },
  ): void {
    const payload = Buffer.from(JSON.stringify(body))
    const target = new URL(this.options.upstream)
    const upstream = httpRequest(
      {
        host: target.hostname,
        port: target.port,
        method: 'POST',
        path,
        headers: {
          'content-type': 'application/json',
          'content-length': payload.length,
          accept: request.headers.accept ?? '*/*',
          authorization: `Bearer ${this.options.apiKey}`,
        },
      },
      (answer) => {
        const status = answer.statusCode ?? 502
        if (status !== 200) {
          void relayError(answer, status, response)
          return
        }
        const isStream = String(answer.headers['content-type']).includes('text/event-stream')
        response.writeHead(200, {
          'content-type': String(answer.headers['content-type'] ?? 'application/json'),
          'cache-control': 'no-cache',
        })
        if (!isStream || !stream.progress) {
          answer.pipe(response)
          return
        }
        const events = new EventSplitter((event) => {
          const rewritten = rewriteEvent(event, stream.clientWantsProgress === true)
          if (rewritten) response.write(rewritten)
        })
        answer.setEncoding('utf8')
        answer.on('data', (chunk: string) => events.push(chunk))
        answer.on('end', () => {
          events.flush()
          response.end()
        })
      },
    )
    upstream.on('error', () => {
      if (!response.headersSent) sendError(response, 502, 'The engine did not answer.')
      else response.destroy()
    })
    response.on('close', () => upstream.destroy())
    upstream.end(payload)
  }
}

/**
 * Rewrites one event of a streamed reply. A chunk that reports how far
 * llama.cpp has read the prompt becomes a `: keepalive done/total` comment,
 * and is passed on as well only to a client that asked for progress itself.
 */
export function rewriteEvent(event: string, clientWantsProgress: boolean): string | null {
  const data = /^data: ?(.*)$/ms.exec(event)?.[1]
  if (!data || data === '[DONE]') return `${event}\n\n`
  let chunk: Record<string, unknown>
  try {
    chunk = asRecord(JSON.parse(data))
  } catch {
    return `${event}\n\n`
  }
  const progress = asRecord(chunk.prompt_progress)
  const done = asNumber(progress.processed)
  const total = asNumber(progress.total)
  if (done === null || total === null) return `${event}\n\n`
  const comment = `: keepalive ${done}/${total}\n\n`
  return clientWantsProgress ? `${comment}${event}\n\n` : comment
}

/** Splits a stream of server-sent events at the blank lines between them. */
class EventSplitter {
  private pending = ''

  constructor(private readonly onEvent: (event: string) => void) {}

  push(chunk: string): void {
    this.pending += chunk.replaceAll('\r\n', '\n')
    let index = this.pending.indexOf('\n\n')
    while (index !== -1) {
      const event = this.pending.slice(0, index)
      this.pending = this.pending.slice(index + 2)
      if (event.trim() !== '') this.onEvent(event)
      index = this.pending.indexOf('\n\n')
    }
  }

  flush(): void {
    if (this.pending.trim() !== '') this.onEvent(this.pending.trimEnd())
    this.pending = ''
  }
}

/**
 * The conversation without its oldest turn: the oldest message that is not
 * a system message and not the last, and the replies that followed it, so
 * the conversation still starts with a user message. Null when nothing can go.
 */
export function withoutOldestTurn(messages: Message[]): Message[] | null {
  const index = messages.findIndex(
    (message, position) => position < messages.length - 1 && !FIXED_ROLES.has(String(message.role)),
  )
  if (index === -1) return null
  let end = index + 1
  while (
    end < messages.length - 1 &&
    !['user', ...FIXED_ROLES].includes(String(messages[end]?.role))
  ) {
    end += 1
  }
  return [...messages.slice(0, index), ...messages.slice(end)]
}

/**
 * Passes on an error from llama-server, with one about a conversation that is
 * too long in the app's own words.
 */
async function relayError(
  answer: IncomingMessage,
  status: number,
  response: ServerResponse,
): Promise<void> {
  const chunks: Buffer[] = []
  for await (const chunk of answer) chunks.push(chunk as Buffer)
  const text = Buffer.concat(chunks).toString('utf8')
  const error = asRecord(asRecord(safeParse(text)).error)
  if (error.type === 'exceed_context_size_error') {
    const needed = asNumber(error.n_prompt_tokens)
    const limit = asNumber(error.n_ctx)
    if (needed !== null && limit !== null) {
      sendError(response, 400, tooLong(needed, limit).message)
      return
    }
  }
  response.writeHead(status, { 'content-type': 'application/json' })
  response.end(text)
}

async function readJson(request: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of request) {
    size += (chunk as Buffer).length
    if (size > MAX_BODY_BYTES) throw new Refusal(413, 'The request is too large.')
    chunks.push(chunk as Buffer)
  }
  const parsed = safeParse(Buffer.concat(chunks).toString('utf8'))
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Refusal(400, 'The request body is not a JSON object.')
  }
  return parsed as Record<string, unknown>
}

function safeParse(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

function asWholeNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 ? value : null
}

/** The same headers mlx_lm.server sends, so tools that call the API from a page work on both. */
function setCorsHeaders(response: ServerResponse): void {
  response.setHeader('Access-Control-Allow-Origin', '*')
  response.setHeader('Access-Control-Allow-Methods', '*')
  response.setHeader('Access-Control-Allow-Headers', '*')
}

function sendJson(response: ServerResponse, status: number, body: unknown): void {
  response.writeHead(status, { 'content-type': 'application/json' })
  response.end(JSON.stringify(body))
}

/** An error in the shape OpenAI clients read, which the app's chat service reads too. */
function sendError(response: ServerResponse, status: number, message: string): void {
  sendJson(response, status, { error: { message, type: 'invalid_request_error', code: status } })
}
