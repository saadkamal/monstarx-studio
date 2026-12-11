/**
 * The computers using the model shared from here, for showing who is connected.
 *
 * HTTP keeps no lasting connection to count, so a computer counts as connected
 * while it shows signs of using the model:
 *
 * - Another MonstarX Studio keeps a presence stream open for as long as it
 *   uses the model here, and closes it when it disconnects or quits. It is
 *   listed while the stream is open, and for a few seconds after, in case
 *   the network dropped it and it reconnects. Its other requests, such as a
 *   look at the model list before connecting, do not list it.
 * - Any other app is listed for a few minutes after its last request.
 *
 * Either way, a computer is listed while a reply is being written for it.
 * One entry stands for one address, so two apps on one computer count once.
 */

import type { ShareClient } from '@shared/types'
import { isFromThisApp } from './identity'

/** How long an app without a presence stream counts as connected after its last request. */
export const RECENT_MS = 5 * 60_000
/** How long a computer whose presence stream closed stays listed, in case it reconnects. */
export const RECONNECT_MS = 15_000
/** More than any home or office network holds. Past it, the longest idle are forgotten. */
const MAX_CLIENTS = 256
/** Long enough for any computer name. */
const MAX_NAME_LENGTH = 64

/** What a request with the access key says about who sent it. */
export interface ClientRequest {
  /** The address the request came from, as the socket gives it. */
  address: string | undefined
  userAgent: string | undefined
  /** The `x-monstarx-name` header: a computer name, encoded as a URI component. */
  name: string | undefined
}

interface Tracked {
  address: string
  name: string | null
  app: string | null
  /** Open presence streams. */
  streams: number
  /** It says when it leaves, with a presence stream: another MonstarX Studio. */
  announces: boolean
  replying: number
  lastSeenAt: number
}

export interface ShareClientsOptions {
  onChange: (clients: ShareClient[]) => void
  now?: () => number
}

export class ShareClients {
  private readonly clients = new Map<string, Tracked>()
  private listed: ShareClient[] = []
  private timer: ReturnType<typeof setTimeout> | null = null
  private readonly now: () => number

  constructor(private readonly options: ShareClientsOptions) {
    this.now = options.now ?? Date.now
  }

  /** The computers connected now, in the order they connected. */
  list(): ShareClient[] {
    return this.listed
  }

  /** A request with the access key that writes no reply, such as a look at the model list. */
  seen(request: ClientRequest): void {
    const address = clientAddress(request.address)
    // A copy of this app is listed by its presence stream, not by a look around.
    if (isFromThisApp(request.userAgent) && !this.clients.has(address)) return
    this.touch(address, request)
    this.update()
  }

  /** A reply being written. Call the function it returns when the reply is done. */
  replying(request: ClientRequest): () => void {
    const client = this.touch(clientAddress(request.address), request)
    client.replying += 1
    this.update()
    return once(() => {
      client.replying -= 1
      client.lastSeenAt = this.now()
      this.update()
    })
  }

  /** An open presence stream. Call the function it returns when the stream closes. */
  present(request: ClientRequest): () => void {
    const client = this.touch(clientAddress(request.address), request)
    client.streams += 1
    client.announces = true
    this.update()
    return once(() => {
      client.streams -= 1
      client.lastSeenAt = this.now()
      this.update()
    })
  }

  /** Forgets everyone, as sharing stops. */
  clear(): void {
    this.clients.clear()
    this.update()
  }

  private touch(address: string, request: ClientRequest): Tracked {
    let client = this.clients.get(address)
    if (!client) {
      client = {
        address,
        name: null,
        app: null,
        streams: 0,
        announces: false,
        replying: 0,
        lastSeenAt: 0,
      }
      this.clients.set(address, client)
      if (this.clients.size > MAX_CLIENTS) this.forgetLongestIdle()
    }
    client.lastSeenAt = this.now()
    client.name = computerName(request.name) ?? client.name
    client.app = describeApp(request.userAgent) ?? client.app
    if (isFromThisApp(request.userAgent)) client.announces = true
    return client
  }

  private forgetLongestIdle(): void {
    let oldest: Tracked | null = null
    for (const client of this.clients.values()) {
      if (client.streams > 0 || client.replying > 0) continue
      if (!oldest || client.lastSeenAt < oldest.lastSeenAt) oldest = client
    }
    if (oldest) this.clients.delete(oldest.address)
  }

  /** Forgets computers that left, reports a changed list and plans the next check. */
  private update(): void {
    const now = this.now()
    let nextCheck: number | null = null
    for (const client of this.clients.values()) {
      if (client.streams > 0 || client.replying > 0) continue
      const until = client.lastSeenAt + (client.announces ? RECONNECT_MS : RECENT_MS)
      if (until <= now) this.clients.delete(client.address)
      else nextCheck = Math.min(nextCheck ?? until, until)
    }

    if (this.timer) clearTimeout(this.timer)
    this.timer = null
    if (nextCheck !== null) {
      this.timer = setTimeout(() => this.update(), nextCheck - now)
      this.timer.unref?.()
    }

    const listed = [...this.clients.values()].map(
      (client): ShareClient => ({
        address: client.address,
        name: client.name,
        app: client.app,
        present: client.streams > 0,
        replying: client.replying,
        lastSeenAt: client.lastSeenAt,
      }),
    )
    if (JSON.stringify(listed) === JSON.stringify(this.listed)) return
    this.listed = listed
    this.options.onChange(listed)
  }
}

/** An IPv4 address the way people write it: the socket gives `::ffff:192.168.1.23`. */
export function clientAddress(address: string | undefined): string {
  if (!address) return 'unknown'
  return address.startsWith('::ffff:') ? address.slice('::ffff:'.length) : address
}

/** The name another MonstarX Studio sends, cleaned up for showing. */
export function computerName(header: string | undefined): string | null {
  if (!header) return null
  let name: string
  try {
    name = decodeURIComponent(header)
  } catch {
    return null
  }
  // No control or formatting characters: a name cannot reorder the text around it.
  name = name
    .replace(/[\p{Cc}\p{Cf}]/gu, '')
    .trim()
    .slice(0, MAX_NAME_LENGTH)
  return name || null
}

/** Apps whose user agents say little at a glance, by what they start with. */
const KNOWN_APPS: [RegExp, string][] = [
  [/^MonstarXStudio\//, 'MonstarX Studio'],
  [/^OpenAI\/Python/i, 'OpenAI Python'],
  [/^OpenAI\/JS/i, 'OpenAI JavaScript'],
  [/^(Python\/|python-requests|python-httpx|Python-urllib|aiohttp)/i, 'Python'],
  [/^(node|undici)\b/i, 'Node.js'],
  [/^Go-http-client\//, 'Go'],
]

/** The app a request comes from, in a word or two, from its user agent. */
export function describeApp(userAgent: string | undefined): string | null {
  if (!userAgent) return null
  for (const [pattern, name] of KNOWN_APPS) if (pattern.test(userAgent)) return name
  // Otherwise the first product it names, such as "curl" in "curl/8.7.1".
  return /^[A-Za-z][\w.-]{0,39}/.exec(userAgent)?.[0] ?? null
}

function once(action: () => void): () => void {
  let done = false
  return () => {
    if (done) return
    done = true
    action()
  }
}
