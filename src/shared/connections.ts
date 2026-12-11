/** How the computers using the shared model are described, alike in the window and the menu bar. */

import { formatTimeAgo } from './format'
import { t } from './i18n'
import type { ShareClient } from './types'

/** Below this, a request counts as happening now. */
const ACTIVE_NOW_MS = 60_000

/** "No computers connected", "1 computer connected", "3 computers connected". */
export function describeConnections(count: number): string {
  if (count === 0) return t('connections.none')
  return count === 1 ? t('connections.one') : t('connections.many', { count })
}

/** What a computer is called: the name it gave, or its address. */
export function clientLabel(client: ShareClient): string {
  return client.name ?? client.address
}

/** What a computer is doing: writing a reply, connected, or when it last asked for something. */
export function describeClientStatus(client: ShareClient, now: number): string {
  if (client.replying > 0) return t('connections.replying')
  if (client.present) return t('connections.present')
  const elapsed = now - client.lastSeenAt
  if (elapsed < ACTIVE_NOW_MS) return t('connections.activeNow')
  return t('connections.lastSeen', { time: formatTimeAgo(elapsed / 1000) })
}

/** Whether a computer counts as active: getting a reply, connected, or asking within the minute. */
export function isClientActive(client: ShareClient, now: number): boolean {
  return client.replying > 0 || client.present || now - client.lastSeenAt < ACTIVE_NOW_MS
}
