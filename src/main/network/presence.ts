/**
 * Telling another MonstarX Studio that this computer uses its model.
 *
 * While this app is connected to a model another copy of the app shares, it
 * holds a presence stream open there (see `share.ts`). The other computer
 * lists this one for as long as the stream is open, and sees it close the
 * moment this app disconnects or quits. A stream the network drops is opened
 * again, after a wait that grows while the server stays out of reach.
 */

import { setTimeout as sleep } from 'node:timers/promises'
import { connectedHeaders } from './identity'
import { PRESENCE_PATH } from './share'

/** The first wait before opening a dropped stream again, and the longest. */
const FIRST_RETRY_MS = 2000
const LAST_RETRY_MS = 60_000
/** A stream open this long was a working connection, so a drop after it is retried quickly. */
const STEADY_MS = 30_000

export class Presence {
  private controller: AbortController | null = null
  private url: string | null = null

  /** `firstRetryMs` is shortened in tests. */
  constructor(private readonly firstRetryMs = FIRST_RETRY_MS) {}

  /** Holds a stream open at the server behind `baseUrl` until `leave`, in place of any other. */
  join(baseUrl: string, key: string | null): void {
    const url = new URL(PRESENCE_PATH, baseUrl).toString()
    if (url === this.url) return
    this.leave()
    const controller = new AbortController()
    this.controller = controller
    this.url = url
    void this.stay(url, key, controller.signal)
  }

  leave(): void {
    this.controller?.abort()
    this.controller = null
    this.url = null
  }

  private async stay(url: string, key: string | null, signal: AbortSignal): Promise<void> {
    let wait = this.firstRetryMs
    while (!signal.aborted) {
      const openedAt = Date.now()
      try {
        const response = await fetch(url, {
          headers: { ...connectedHeaders(), ...(key ? { authorization: `Bearer ${key}` } : {}) },
          signal,
          redirect: 'error',
        })
        // A copy of the app from before presence streams has no such route,
        // and a key that stopped working will not start working by itself.
        if (response.status === 404 || response.status === 401 || response.status === 403) {
          await response.body?.cancel()
          return
        }
        // The stream carries nothing worth reading. It is read to the end so
        // the connection stays open, and it ends when either side closes it.
        await response.body?.pipeTo(new WritableStream())
      } catch {
        // Out of reach, dropped, or left on purpose.
      }
      if (signal.aborted) return
      if (Date.now() - openedAt >= STEADY_MS) wait = this.firstRetryMs
      await sleep(wait, undefined, { signal }).catch(() => undefined)
      wait = Math.min(wait * 2, LAST_RETRY_MS)
    }
  }
}
