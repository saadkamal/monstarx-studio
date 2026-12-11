/**
 * Sharing the loaded model with other computers on this network.
 *
 * It is off unless the user turns it on. While on, an HTTP server on every
 * network interface answers the OpenAI API for the model loaded here, to
 * anyone with the access key, by passing requests to the engine, which itself
 * listens only on this computer. Its `/v1/models` describes the model in full,
 * so another MonstarX Studio can offer the same controls, and Bonjour
 * announces it, so other copies of the app find it without an address.
 *
 * It also keeps track of who uses the model (see `clients.ts`). Another
 * MonstarX Studio holds a presence stream open at `PRESENCE_PATH` while it is
 * connected, so it is listed for exactly as long as it is.
 */

import type { ChildProcess } from 'node:child_process'
import {
  createServer,
  request as httpRequest,
  type IncomingMessage,
  type OutgoingHttpHeaders,
  type Server,
  type ServerResponse,
} from 'node:http'
import type { AddressInfo } from 'node:net'
import { hostname, networkInterfaces } from 'node:os'
import type { AppError, EngineState, ShareState } from '@shared/types'
import { type ClientRequest, ShareClients } from './clients'
import { NAME_HEADER } from './identity'
import { keysMatch } from './keys'
import type { PeerModelDetails } from './servers'

export interface ShareOptions {
  /** The port to share on; 0 picks a free one, for tests. */
  port: number
  engine: () => EngineState
  key: () => string
  /** What the error is called in the app's language, when the port cannot be opened. */
  describeFailure: (error: unknown) => AppError
  onState: (state: ShareState) => void
  /** Announces the service on the network; returns the process doing it, if any. */
  announce?: (port: number) => Promise<ChildProcess | null>
}

/** Requests larger than this are refused: a conversation with a few large images fits easily. */
const MAX_BODY_BYTES = 64 * 1024 * 1024
/** The engine's routes another computer may use. */
const PASSED = new Set(['/v1/chat/completions', '/v1/completions'])
/** Where another MonstarX Studio keeps a stream open for as long as it is connected. */
export const PRESENCE_PATH = '/monstarx/presence'
/** A presence stream carries a comment this often, so a computer that vanished is noticed. */
const PRESENCE_PING_MS = 25_000

type ReadyState = Extract<EngineState, { phase: 'ready' }>

export class NetworkShare {
  private server: Server | null = null
  private announcement: ChildProcess | null = null
  private state: ShareState = { phase: 'off' }
  private readonly clients = new ShareClients({
    onChange: (clients) => {
      if (this.state.phase === 'on') this.setState({ ...this.state, clients })
    },
  })

  constructor(private readonly options: ShareOptions) {}

  getState(): ShareState {
    return this.state
  }

  async start(): Promise<void> {
    if (this.server) return
    const server = createServer((request, response) => this.handle(request, response))
    try {
      await new Promise<void>((resolve, reject) => {
        server.once('error', reject)
        server.listen(this.options.port, '0.0.0.0', () => {
          server.off('error', reject)
          resolve()
        })
      })
    } catch (error) {
      this.setState({ phase: 'failed', error: this.options.describeFailure(error) })
      return
    }
    this.server = server
    const { port } = server.address() as AddressInfo
    this.setState({
      phase: 'on',
      port,
      addresses: networkAddresses(port),
      clients: this.clients.list(),
    })
    this.announcement = (await this.options.announce?.(port).catch(() => null)) ?? null
    // Stopped while the announcement started.
    if (this.server !== server) this.stopAnnouncing()
  }

  async stop(): Promise<void> {
    this.stopAnnouncing()
    const server = this.server
    this.server = null
    if (server) {
      server.closeAllConnections()
      await new Promise<void>((resolve) => server.close(() => resolve()))
    }
    this.clients.clear()
    this.setState({ phase: 'off' })
  }

  private stopAnnouncing(): void {
    this.announcement?.kill()
    this.announcement = null
  }

  private setState(state: ShareState): void {
    this.state = state
    this.options.onState(state)
  }

  private handle(request: IncomingMessage, response: ServerResponse): void {
    // No CORS headers: a web page in someone's browser cannot read the answers.
    const given = /^Bearer\s+(.+)$/i.exec(request.headers.authorization ?? '')?.[1] ?? ''
    if (!keysMatch(given, this.options.key())) {
      reply(response, 401, 'This model is shared with an access key. Send it as a Bearer token.', {
        'www-authenticate': 'Bearer',
      })
      return
    }
    const client = describeClient(request)
    const path = new URL(request.url ?? '/', 'http://share').pathname
    if (request.method === 'GET' && path === PRESENCE_PATH) {
      this.keepPresence(response, client)
      return
    }
    const engine = this.options.engine()
    // A model this app uses from elsewhere is not passed on.
    if (engine.phase !== 'ready' || engine.target.model.remote) {
      this.clients.seen(client)
      reply(response, 503, 'No model is loaded on this computer right now.')
      return
    }
    if (request.method === 'POST' && PASSED.has(path)) {
      response.once('close', this.clients.replying(client))
      void this.forward(request, response, engine, path)
      return
    }
    this.clients.seen(client)
    if (request.method === 'GET' && path === '/v1/models') json(response, 200, modelList(engine))
    else reply(response, 404, 'Not found.')
  }

  /**
   * Holds a stream open for another MonstarX Studio for as long as it is
   * connected. It carries nothing but a comment now and then; when the other
   * computer disconnects, quits or drops off the network, it closes.
   */
  private keepPresence(response: ServerResponse, client: ClientRequest): void {
    response.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' })
    response.write(': connected\n\n')
    const left = this.clients.present(client)
    const ping = setInterval(() => response.write(': ping\n\n'), PRESENCE_PING_MS)
    response.once('close', () => {
      clearInterval(ping)
      left()
    })
  }

  /**
   * Hands a request to the engine and streams its answer back. The body is
   * read whole first: the engine needs its length up front.
   */
  private async forward(
    request: IncomingMessage,
    response: ServerResponse,
    engine: ReadyState,
    path: string,
  ): Promise<void> {
    const chunks: Buffer[] = []
    let size = 0
    try {
      for await (const chunk of request) {
        size += (chunk as Buffer).length
        if (size > MAX_BODY_BYTES) {
          reply(response, 413, 'The request is too large.')
          request.destroy()
          return
        }
        chunks.push(chunk as Buffer)
      }
    } catch {
      return // the other computer went away
    }
    const body = Buffer.concat(chunks)
    const target = new URL(engine.api.baseUrl)
    const upstream = httpRequest(
      {
        host: target.hostname,
        port: target.port,
        method: 'POST',
        path,
        headers: {
          'content-type': request.headers['content-type'] ?? 'application/json',
          'content-length': body.length,
          accept: request.headers.accept ?? '*/*',
        },
      },
      (answer) => {
        const headers: OutgoingHttpHeaders = {}
        for (const name of ['content-type', 'cache-control']) {
          const value = answer.headers[name]
          if (value !== undefined) headers[name] = value
        }
        response.writeHead(answer.statusCode ?? 502, headers)
        answer.pipe(response)
      },
    )
    upstream.on('error', () => {
      if (!response.headersSent) reply(response, 502, 'The engine on this computer did not answer.')
      else response.destroy()
    })
    // When the other computer stops reading, the engine stops writing.
    response.on('close', () => upstream.destroy())
    upstream.end(body)
  }
}

/** Who sent a request, as far as it says. */
function describeClient(request: IncomingMessage): ClientRequest {
  const name = request.headers[NAME_HEADER]
  return {
    address: request.socket.remoteAddress,
    userAgent: request.headers['user-agent'],
    name: typeof name === 'string' ? name : undefined,
  }
}

/** The loaded model, described the way `readPeerDetails` in servers.ts reads it. */
function modelList(engine: ReadyState): unknown {
  const { model, adapter } = engine.target
  const details: PeerModelDetails = {
    name: adapter ? `${model.name} + ${adapter.name}` : model.name,
    architecture: model.architecture,
    contextWindow: model.contextWindow,
    reasoning: model.capabilities.reasoning,
    tools: model.capabilities.tools,
    acceptsImages: engine.acceptsImages,
    temperature: model.sampling.temperature,
    topP: model.sampling.topP,
    sizeBytes: model.sizeBytes,
  }
  return {
    object: 'list',
    data: [
      { id: engine.api.modelId, object: 'model', owned_by: 'monstarx-studio', monstarx: details },
    ],
  }
}

/** Where other computers reach this one: its network name first, then its addresses. */
export function networkAddresses(port: number): string[] {
  const addresses: string[] = []
  const name = hostname()
  if (name.endsWith('.local')) addresses.push(`http://${name}:${port}`)
  for (const entries of Object.values(networkInterfaces())) {
    for (const entry of entries ?? []) {
      if (entry.family === 'IPv4' && !entry.internal) {
        addresses.push(`http://${entry.address}:${port}`)
      }
    }
  }
  return addresses
}

function json(response: ServerResponse, status: number, body: unknown): void {
  const text = JSON.stringify(body)
  response.writeHead(status, {
    'content-type': 'application/json',
    'content-length': Buffer.byteLength(text),
  })
  response.end(text)
}

function reply(
  response: ServerResponse,
  status: number,
  message: string,
  headers: OutgoingHttpHeaders = {},
): void {
  if (response.headersSent) {
    response.destroy()
    return
  }
  const text = JSON.stringify({ error: { message } })
  response.writeHead(status, {
    ...headers,
    'content-type': 'application/json',
    'content-length': Buffer.byteLength(text),
  })
  response.end(text)
}
