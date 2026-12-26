/**
 * Models on other computers: reaching an OpenAI-compatible server by its
 * address, telling which app serves it, and describing its models.
 *
 * Any server that speaks the OpenAI API works. A few say more about
 * themselves, and the app uses it: another MonstarX Studio describes the
 * model it shares, so its controls work as they do here; LM Studio and Ollama
 * say how much context a model takes, and whether it reads images and calls tools.
 */

import type {
  LoadTarget,
  LocalApi,
  ReasoningSupport,
  RemoteSource,
  ServerKind,
  ServerSummary,
} from '@shared/types'
import { asNumber, asRecord } from '../files'
import { appHeaders } from './identity'

export interface ServerAddress {
  /** The API's base, such as `http://192.168.1.20:8090/v1`. */
  baseUrl: string
  host: string
  /** Null when the address named none, so the usual ports are tried. */
  port: number | null
}

/** What a MonstarX Studio peer says about the model it shares, in its `/v1/models`. */
export interface PeerModelDetails {
  name: string
  architecture: string | null
  contextWindow: number | null
  reasoning: ReasoningSupport | null
  tools: boolean
  acceptsImages: boolean
  temperature: number | null
  topP: number | null
  sizeBytes: number
}

export interface RemoteModelEntry {
  id: string
  name: string
  /** The longest context the server says the model takes, or null. */
  contextWindow: number | null
  acceptsImages: boolean
  /** The server says the model can call tools. */
  tools: boolean
  /** Set for a model shared by another MonstarX Studio. */
  peer: PeerModelDetails | null
}

export interface ServerInfo {
  baseUrl: string
  host: string
  port: number
  kind: ServerKind
  models: RemoteModelEntry[]
}

/** The port MonstarX Studio shares a model on. */
export const SHARE_PORT = 8090

/**
 * Ports tried, in order, when an address names none: MonstarX Studio's shared
 * port, then LM Studio, Ollama and the common default of mlx_lm.server and llama.cpp.
 */
export const USUAL_PORTS = [SHARE_PORT, 1234, 11434, 8080]

const TIMEOUT_MS = 4000

/** Reads what a person typed: a name or IP, with or without a scheme, port and `/v1`. */
export function parseAddress(input: string): ServerAddress {
  const text = input.trim()
  if (!text) throw new AddressError('empty')
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `http://${text}`
  let url: URL
  try {
    url = new URL(withScheme)
  } catch {
    throw new AddressError('invalid')
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new AddressError('invalid')
  if (!url.hostname || url.username || url.password || url.search || url.hash) {
    throw new AddressError('invalid')
  }
  const port = url.port ? Number(url.port) : null
  // `/v1` is the OpenAI API's root; an address may name it or not.
  const path = url.pathname.replace(/\/+$/, '').replace(/\/v1$/, '')
  return { host: url.hostname, port, baseUrl: `${url.protocol}//${url.host}${path}/v1` }
}

/** The same address on another port. */
function onPort(address: ServerAddress, port: number): ServerAddress {
  const url = new URL(address.baseUrl)
  url.port = String(port)
  return { ...address, port, baseUrl: url.toString().replace(/\/$/, '') }
}

/**
 * Finds the server at an address and lists its models. Without a port in the
 * address, the usual ports are tried and the first that answers is used.
 */
export async function probeServer(address: ServerAddress, key: string | null): Promise<ServerInfo> {
  if (address.port !== null) return probeAt(address, key)
  let firstFailure: unknown = null
  for (const port of USUAL_PORTS) {
    try {
      return await probeAt(onPort(address, port), key)
    } catch (error) {
      // A server that answered but refused the key is the right one; say so.
      if (error instanceof ServerError && error.reason === 'unauthorized') throw error
      firstFailure ??= error
    }
  }
  throw firstFailure instanceof ServerError ? firstFailure : new ServerError('unreachable')
}

export async function probeAt(address: ServerAddress, key: string | null): Promise<ServerInfo> {
  const response = await request(`${address.baseUrl}/models`, key)
  if (response.status === 401 || response.status === 403) throw new ServerError('unauthorized')
  if (!response.ok) throw new ServerError('notOpenAi', `HTTP ${response.status}`)
  const body = asRecord(await response.json().catch(() => null))
  if (!Array.isArray(body.data)) throw new ServerError('notOpenAi')
  const listed = body.data
    .map(asRecord)
    .filter((entry): entry is Record<string, unknown> & { id: string } => isText(entry.id))

  const url = new URL(address.baseUrl)
  const port = Number(url.port) || (url.protocol === 'https:' ? 443 : 80)
  const base = { baseUrl: address.baseUrl, host: address.host, port }

  const peers = listed.map((entry) => readPeerDetails(entry.monstarx))
  if (peers.some((peer) => peer !== null)) {
    return {
      ...base,
      kind: 'monstarx',
      models: listed.map((entry, index) => {
        const peer = peers[index] ?? null
        return {
          id: entry.id,
          name: peer?.name ?? entry.id,
          contextWindow: peer?.contextWindow ?? null,
          acceptsImages: peer?.acceptsImages ?? false,
          tools: peer?.tools ?? false,
          peer,
        }
      }),
    }
  }

  // LM Studio's own API says which models chat, which read images and how much context each takes.
  const lmStudio = await request(`${url.origin}/api/v0/models`, key).catch(() => null)
  const native = lmStudio?.ok ? asRecord(await lmStudio.json().catch(() => null)) : {}
  if (Array.isArray(native.data)) {
    const byId = new Map(native.data.map(asRecord).map((entry) => [entry.id, entry]))
    return {
      ...base,
      kind: 'lmstudio',
      models: listed
        .filter((entry) => asRecord(byId.get(entry.id)).type !== 'embeddings')
        .map((entry) => {
          const details = asRecord(byId.get(entry.id))
          return {
            id: entry.id,
            name: entry.id,
            contextWindow: positive(details.max_context_length),
            acceptsImages: details.type === 'vlm',
            // Versions before 0.3.16 do not say, and then it is worth a try.
            tools:
              !Array.isArray(details.capabilities) || details.capabilities.includes('tool_use'),
            peer: null,
          }
        }),
    }
  }

  const ollama = await request(`${url.origin}/api/version`, key).catch(() => null)
  const isOllama =
    ollama?.ok === true && isText(asRecord(await ollama.json().catch(() => null)).version)
  return {
    ...base,
    kind: isOllama ? 'ollama' : 'other',
    models: listed
      // Embedding models answer no chats; they are named after what they do.
      .filter((entry) => !/embed/i.test(entry.id))
      .map((entry) => ({
        id: entry.id,
        name: entry.id,
        contextWindow: null,
        acceptsImages: false,
        tools: false,
        peer: null,
      })),
  }
}

/**
 * Ollama tells what a model can do only when asked about it, so a model is
 * asked about once it is chosen. Returns the entry with what Ollama said.
 */
export async function describeOllamaModel(
  server: ServerInfo,
  entry: RemoteModelEntry,
  key: string | null,
): Promise<RemoteModelEntry> {
  try {
    const origin = new URL(server.baseUrl).origin
    const response = await request(`${origin}/api/show`, key, { model: entry.id })
    if (!response.ok) return entry
    const body = asRecord(await response.json())
    const capabilities = Array.isArray(body.capabilities) ? body.capabilities : []
    const info = asRecord(body.model_info)
    const contextKey = Object.keys(info).find((name) => name.endsWith('.context_length'))
    return {
      ...entry,
      acceptsImages: capabilities.includes('vision'),
      tools: capabilities.includes('tools'),
      contextWindow: contextKey ? positive(info[contextKey]) : entry.contextWindow,
    }
  } catch {
    return entry
  }
}

/** What the interface is shown of a server: no keys, nothing it does not need. */
export function summarize(server: ServerInfo): ServerSummary {
  return {
    baseUrl: server.baseUrl,
    host: server.host,
    kind: server.kind,
    models: server.models.map(({ id, name, contextWindow, acceptsImages }) => ({
      id,
      name,
      contextWindow,
      acceptsImages,
    })),
  }
}

/** Where a remote model is kept in settings and recent models: its address and its id. */
export function remotePath(baseUrl: string, modelId: string): string {
  return `${baseUrl}#${modelId}`
}

/**
 * A model on another computer, described the way a model folder is, so that
 * the rest of the app treats it like any other. What the server does not say
 * is left unknown; a MonstarX Studio peer says nearly everything.
 */
export function remoteTarget(
  server: ServerInfo,
  entry: RemoteModelEntry,
): { target: LoadTarget; api: LocalApi } {
  const remote: RemoteSource = {
    baseUrl: server.baseUrl,
    modelId: entry.id,
    kind: server.kind,
    host: server.host,
  }
  const { peer } = entry
  return {
    target: {
      model: {
        path: remotePath(server.baseUrl, entry.id),
        name: entry.name,
        format: 'remote',
        layout: null,
        architecture: peer?.architecture ?? null,
        quantization: null,
        sizeBytes: peer?.sizeBytes ?? 0,
        contextWindow: entry.contextWindow,
        capabilities: {
          reasoning: peer?.reasoning ?? null,
          tools: entry.tools,
          vision: entry.acceptsImages,
        },
        sampling: { temperature: peer?.temperature ?? null, topP: peer?.topP ?? null },
        memory: null,
        needsEngineSetup: false,
        issues: [],
        remote,
      },
      adapter: null,
    },
    api: {
      baseUrl: server.baseUrl,
      modelId: entry.id,
      port: server.port,
      usingFallbackPort: false,
    },
  }
}

/** Rebuilds a peer's description from known fields; anything else is not a peer's. */
export function readPeerDetails(raw: unknown): PeerModelDetails | null {
  const record = asRecord(raw)
  if (!isText(record.name)) return null
  const reasoning = asRecord(record.reasoning)
  const efforts = Array.isArray(reasoning.efforts) ? reasoning.efforts.filter(isText) : []
  return {
    name: record.name.slice(0, 200),
    architecture: isText(record.architecture) ? record.architecture.slice(0, 100) : null,
    contextWindow: positive(record.contextWindow),
    reasoning:
      typeof reasoning.canDisable === 'boolean'
        ? { canDisable: reasoning.canDisable, efforts: efforts.slice(0, 10) }
        : null,
    tools: record.tools === true,
    acceptsImages: record.acceptsImages === true,
    temperature: asNumber(record.temperature),
    topP: asNumber(record.topP),
    sizeBytes: positive(record.sizeBytes) ?? 0,
  }
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value !== ''
}

function positive(value: unknown): number | null {
  const number = asNumber(value)
  return number !== null && Number.isFinite(number) && number > 0 ? Math.round(number) : null
}

async function request(url: string, key: string | null, body?: unknown): Promise<Response> {
  const headers: Record<string, string> = appHeaders()
  if (key) headers.authorization = `Bearer ${key}`
  if (body !== undefined) headers['content-type'] = 'application/json'
  try {
    return await fetch(url, {
      method: body === undefined ? 'GET' : 'POST',
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      // A server elsewhere has no business sending the app on to another address.
      redirect: 'error',
    })
  } catch (error) {
    throw new ServerError('unreachable', error instanceof Error ? error.message : String(error))
  }
}

export class AddressError extends Error {
  constructor(readonly reason: 'empty' | 'invalid') {
    super(`The address is ${reason}.`)
  }
}

export class ServerError extends Error {
  constructor(
    readonly reason: 'unreachable' | 'unauthorized' | 'notOpenAi' | 'noModels',
    readonly details?: string,
  ) {
    super(details ? `${reason}: ${details}` : reason)
  }
}
