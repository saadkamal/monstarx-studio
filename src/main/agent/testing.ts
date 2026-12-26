/** A stand-in for a model's server, which answers with what a test tells it to. */

import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'

export interface Turn {
  thinking?: string
  text?: string
  /** `id` stands in for one of its own, which a server should never use twice. */
  calls?: { name: string; input: Record<string, unknown>; id?: string }[]
  finish?: string
  /** An HTTP error instead of an answer. */
  error?: { status: number; message: string }
  /** Comments the engine sends first. */
  notes?: string[]
  /** What it says the turn cost, as OpenRouter does. */
  cost?: number
  /** What it says it has read: 100 tokens if not given. */
  promptTokens?: number
  /** Never finishes, until the client goes away. */
  hangs?: boolean
  /** The connection is lost after what it said so far. */
  breaks?: boolean
}

export interface FakeRequest {
  model: string
  messages: { role: string; content: unknown; tool_calls?: unknown[] }[]
  tools?: { function: { name: string; description: string } }[]
  [field: string]: unknown
}

export class FakeModel {
  readonly requests: FakeRequest[] = []
  readonly headers: Record<string, unknown>[] = []
  private turns: Turn[] = []
  private server: Server | null = null
  baseUrl = ''

  async start(): Promise<void> {
    const server = createServer(async (request, response) => {
      const chunks: Buffer[] = []
      for await (const chunk of request) chunks.push(chunk as Buffer)
      const body = Buffer.concat(chunks).toString('utf8')
      this.requests.push(JSON.parse(body))
      this.headers.push(request.headers)
      const turn = this.turns.shift() ?? { text: 'Nothing more was planned.' }
      if (turn.error) {
        response.writeHead(turn.error.status, { 'content-type': 'application/json' })
        response.end(JSON.stringify({ error: { message: turn.error.message } }))
        return
      }
      response.writeHead(200, { 'content-type': 'text/event-stream' })
      const send = (delta: object, finish: string | null = null) =>
        response.write(
          `data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', model: 'fake', choices: [{ index: 0, delta, finish_reason: finish }] })}\n\n`,
        )
      for (const note of turn.notes ?? []) response.write(`: ${note}\n\n`)
      if (turn.thinking) send({ reasoning: turn.thinking })
      for (const word of turn.text?.match(/\S+\s*/g) ?? []) send({ content: word })
      if (turn.hangs) return
      turn.calls?.forEach((call, index) => {
        send({
          tool_calls: [
            {
              index,
              id: call.id ?? `call-${this.requests.length}-${index}`,
              type: 'function',
              function: { name: call.name, arguments: JSON.stringify(call.input) },
            },
          ],
        })
      })
      if (turn.breaks) {
        setTimeout(() => response.destroy(), 100)
        return
      }
      send({}, turn.finish ?? (turn.calls ? 'tool_calls' : 'stop'))
      response.write(
        `data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', model: 'fake', choices: [], usage: usage(turn) })}\n\n`,
      )
      response.end('data: [DONE]\n\n')
    })
    this.server = server
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
    this.baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}/v1`
  }

  plan(...turns: Turn[]): void {
    this.turns = turns
  }

  stop(): void {
    this.server?.closeAllConnections()
    this.server?.close()
  }
}

const usage = ({ promptTokens: read = 100, cost }: Turn, wrote = 10) => ({
  prompt_tokens: read,
  completion_tokens: wrote,
  total_tokens: read + wrote,
  ...(cost === undefined ? {} : { cost, is_byok: false }),
})

/** A stand-in for a service that offers tools, with or without a sign-in. */
export class FakeConnector {
  readonly calls: { name: string; arguments: unknown }[] = []
  /** The `Authorization` headers and other headers of every request. */
  readonly headers: Record<string, unknown>[] = []
  /** What clients called themselves when they registered. */
  readonly clients: Record<string, unknown>[] = []
  /** Takes requests, and answers none of them. */
  silent = false
  private server: Server | null = null
  url = ''

  constructor(private readonly needsSignIn = false) {}

  async start(): Promise<void> {
    const server = createServer(async (request, response) => {
      const chunks: Buffer[] = []
      for await (const chunk of request) chunks.push(chunk as Buffer)
      const body = Buffer.concat(chunks).toString('utf8')
      const origin = new URL(this.url).origin
      const address = new URL(request.url ?? '/', origin)
      const reply = (value: unknown, status = 200, headers: Record<string, string> = {}) => {
        response.writeHead(status, { 'content-type': 'application/json', ...headers })
        response.end(JSON.stringify(value))
      }
      if (address.pathname.startsWith('/.well-known/oauth-protected-resource')) {
        reply({ resource: this.url, authorization_servers: [origin] })
        return
      }
      if (address.pathname.startsWith('/.well-known/')) {
        reply({
          issuer: origin,
          authorization_endpoint: `${origin}/authorize`,
          token_endpoint: `${origin}/token`,
          registration_endpoint: `${origin}/register`,
          response_types_supported: ['code'],
          grant_types_supported: ['authorization_code', 'refresh_token'],
          code_challenge_methods_supported: ['S256'],
          token_endpoint_auth_methods_supported: ['none'],
        })
        return
      }
      if (address.pathname === '/register') {
        const client = JSON.parse(body)
        this.clients.push(client)
        reply({ ...client, client_id: 'client-1' }, 201)
        return
      }
      if (address.pathname === '/token') {
        reply({ access_token: 'token-1', token_type: 'Bearer', expires_in: 3600 })
        return
      }
      this.headers.push(request.headers)
      if (this.silent) return
      if (this.needsSignIn && request.headers.authorization !== 'Bearer token-1') {
        reply({ error: 'unauthorized' }, 401, {
          'www-authenticate': `Bearer resource_metadata="${origin}/.well-known/oauth-protected-resource"`,
        })
        return
      }
      if (request.method !== 'POST') {
        response.writeHead(405).end()
        return
      }
      const { id, method, params } = JSON.parse(body)
      if (id === undefined) {
        response.writeHead(202).end()
        return
      }
      const result = this.answer(method, params)
      reply(
        result
          ? { jsonrpc: '2.0', id, result }
          : { jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } },
      )
    })
    this.server = server
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
    this.url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/mcp`
  }

  /** The browser's part of a sign-in: the page says yes at once. */
  async signIn(page: string): Promise<string> {
    const asked = new URL(page).searchParams
    const back = new URL(asked.get('redirect_uri') ?? '')
    back.searchParams.set('code', 'code-1')
    back.searchParams.set('state', asked.get('state') ?? '')
    return (await fetch(back)).text()
  }

  stop(): void {
    this.server?.closeAllConnections()
    this.server?.close()
  }

  private answer(method: string, params: { name: string; arguments: unknown }): unknown {
    const empty = { type: 'object', properties: {} }
    switch (method) {
      case 'initialize':
        return {
          protocolVersion: '2025-06-18',
          capabilities: { tools: {}, resources: {} },
          serverInfo: { name: 'fake', version: '1' },
        }
      case 'tools/list':
        return {
          tools: [
            {
              name: 'find_note',
              description: 'Finds a note.',
              inputSchema: empty,
              annotations: { readOnlyHint: true },
            },
            { name: 'send_note', description: 'Sends a note.', inputSchema: empty },
          ],
        }
      case 'resources/list':
        return { resources: [{ uri: 'note://1', name: 'The first note' }] }
      case 'resources/read':
        return { contents: [{ uri: 'note://1', text: `A note from ${this.url}` }] }
      case 'tools/call':
        this.calls.push(params)
        return { content: [{ type: 'text', text: `Result of ${params.name}` }] }
      default:
        return null
    }
  }
}
