/**
 * Finding servers on this network without typing an address.
 *
 * Copies of MonstarX Studio that share a model announce themselves with
 * Bonjour, and are found by browsing for them: through macOS's own responder
 * with `dns-sd` on a Mac, and with the app's own mDNS code (mdns.ts) on
 * Windows, which has no `dns-sd`. LM Studio and Ollama announce nothing, so
 * they are found by looking at their usual ports: on this computer always,
 * and on the rest of the local network when asked to.
 */

import { spawn } from 'node:child_process'
import { reverse } from 'node:dns/promises'
import { Socket } from 'node:net'
import { hostname, networkInterfaces } from 'node:os'
import type { FoundServer, ServerKind } from '@shared/types'
import { type Announcement, announceService, browseService } from './mdns'
import { probeAt, ServerError } from './servers'

/** The Bonjour service type a sharing MonstarX Studio announces. */
export const SERVICE_TYPE = '_monstarx._tcp'

/** LM Studio's and Ollama's usual ports. */
const OTHER_APPS: { port: number; kind: ServerKind }[] = [
  { port: 1234, kind: 'lmstudio' },
  { port: 11434, kind: 'ollama' },
]

const BROWSE_MS = 2500
const RESOLVE_MS = 2000
const CONNECT_MS = 400
const SCAN_PARALLEL = 96

/**
 * Whether to use the system's Bonjour through `dns-sd`: on a Mac, outside the
 * Mac App Store's sandbox. Everywhere else the app's own mDNS code does it.
 */
const usesDnsSd = process.platform === 'darwin' && process.mas !== true

/** Announces this computer's shared model, until the announcement is stopped. */
export async function announce(name: string, port: number): Promise<Announcement | null> {
  if (usesDnsSd) {
    const child = spawn('dns-sd', ['-R', name, SERVICE_TYPE, 'local.', String(port), 'path=/v1'], {
      stdio: 'ignore',
    })
    return { stop: () => child.kill() }
  }
  if (process.platform === 'win32' || process.platform === 'darwin') {
    return announceService({
      instance: name,
      service: SERVICE_TYPE,
      host: hostname().replace(/\.local$/i, ''),
      port,
      txt: ['path=/v1'],
    })
  }
  return null
}

/** The computer's name as people know it, such as "Saad's Mac Studio". */
export async function computerName(): Promise<string> {
  if (process.platform === 'darwin') {
    const name = (await output('scutil', ['--get', 'ComputerName'], 2000)).trim()
    if (name) return name
  }
  return hostname().replace(/\.local$/, '')
}

/**
 * Servers on this network. `scan` also looks at the usual ports of every
 * computer on the local network, which takes a few seconds.
 */
export async function findServers(options: { scan: boolean }): Promise<FoundServer[]> {
  const ownAddresses = new Set(localAddresses().map((entry) => entry.address))
  const [announced, here, around] = await Promise.all([
    browseAnnounced(),
    Promise.all(OTHER_APPS.map((app) => identify('127.0.0.1', app.port, app.kind, true))),
    options.scan ? scanNetwork(ownAddresses) : Promise.resolve([]),
  ])
  const found = [...announced, ...here.filter((server) => server !== null), ...around]
  // One entry per address, in the order found.
  return [...new Map(found.map((server) => [server.address, server])).values()]
}

/** Copies of MonstarX Studio announcing a shared model, other than this one. */
async function browseAnnounced(): Promise<FoundServer[]> {
  if (!usesDnsSd && (process.platform === 'win32' || process.platform === 'darwin')) {
    const own = hostname()
      .replace(/\.local$/i, '')
      .toLowerCase()
    const found = await browseService(SERVICE_TYPE, BROWSE_MS)
    return found
      .filter((service) => service.host.toLowerCase() !== own)
      .map((service) => ({
        name: service.instance,
        address: `${service.addresses[0] ?? `${service.host}.local`}:${service.port}`,
        kind: 'monstarx',
        local: false,
      }))
  }
  if (!usesDnsSd) return []
  const listing = await output('dns-sd', ['-B', SERVICE_TYPE, 'local.'], BROWSE_MS)
  const names = new Set<string>()
  for (const line of listing.split('\n')) {
    const match = /\sAdd\s+\d+\s+\d+\s+\S+\s+_monstarx\._tcp\.\s+(.+)$/.exec(line)
    if (match?.[1]) names.add(match[1].trim())
  }
  const own = hostname().toLowerCase()
  const resolved = await Promise.all(
    [...names].map(async (name): Promise<FoundServer | null> => {
      const answer = await output('dns-sd', ['-L', name, SERVICE_TYPE, 'local.'], RESOLVE_MS)
      const match = /can be reached at (\S+?)\.?:(\d+)/.exec(answer)
      if (!match?.[1] || !match[2]) return null
      const host = match[1]
      if (host.toLowerCase() === own) return null
      return { name, address: `${host}:${match[2]}`, kind: 'monstarx', local: false }
    }),
  )
  return resolved.filter((server) => server !== null)
}

/** LM Studio and Ollama on the other computers of each local network this one is on. */
async function scanNetwork(own: Set<string>): Promise<FoundServer[]> {
  const targets: { host: string; port: number; kind: ServerKind }[] = []
  for (const { address } of localAddresses()) {
    if (!isPrivate(address)) continue
    // The 254 neighbours that share the first three numbers of the address.
    const prefix = address.split('.').slice(0, 3).join('.')
    for (let last = 1; last < 255; last += 1) {
      const host = `${prefix}.${last}`
      if (own.has(host)) continue
      for (const app of OTHER_APPS) targets.push({ host, ...app })
    }
  }
  const open: typeof targets = []
  for (let start = 0; start < targets.length; start += SCAN_PARALLEL) {
    const batch = targets.slice(start, start + SCAN_PARALLEL)
    const results = await Promise.all(batch.map((target) => isOpen(target.host, target.port)))
    open.push(...batch.filter((_, index) => results[index]))
  }
  const found = await Promise.all(
    open.map((target) => identify(target.host, target.port, target.kind, false)),
  )
  return found.filter((server) => server !== null)
}

/** Asks what answers at an address; null when it is not a model server. */
async function identify(
  host: string,
  port: number,
  expected: ServerKind,
  local: boolean,
): Promise<FoundServer | null> {
  if (local && !(await isOpen(host, port))) return null
  let kind: ServerKind
  try {
    kind = (await probeAt({ host, port, baseUrl: `http://${host}:${port}/v1` }, null)).kind
  } catch (error) {
    // It wants a key, so it is a model server; its usual port says which.
    if (!(error instanceof ServerError && error.reason === 'unauthorized')) return null
    kind = expected
  }
  const name = local ? hostname().replace(/\.local$/, '') : await nameOf(host)
  return { name, address: `${local ? 'localhost' : host}:${port}`, kind, local }
}

/** A computer's network name, when its address has one. */
async function nameOf(address: string): Promise<string> {
  try {
    const names = await Promise.race([
      reverse(address),
      new Promise<string[]>((resolve) => setTimeout(() => resolve([]), 800)),
    ])
    return names[0]?.replace(/\.$/, '') ?? address
  } catch {
    return address
  }
}

function isOpen(host: string, port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = new Socket()
    const done = (open: boolean) => {
      socket.destroy()
      resolve(open)
    }
    socket.setTimeout(CONNECT_MS, () => done(false))
    socket.once('connect', () => done(true))
    socket.once('error', () => done(false))
    socket.connect(port, host)
  })
}

function localAddresses() {
  return Object.values(networkInterfaces())
    .flatMap((entries) => entries ?? [])
    .filter((entry) => entry.family === 'IPv4' && !entry.internal)
}

/** Only home and office networks are looked through: never a public range. */
function isPrivate(address: string): boolean {
  const [a = 0, b = 0] = address.split('.').map(Number)
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
}

/** Runs a command for at most `ms` and returns what it printed; dns-sd never exits by itself. */
function output(command: string, args: string[], ms: number): Promise<string> {
  return new Promise((resolve) => {
    let text = ''
    const child = spawn(command, args, { stdio: ['ignore', 'pipe', 'ignore'] })
    const timer = setTimeout(() => child.kill(), ms)
    child.stdout?.setEncoding('utf8').on('data', (chunk: string) => {
      text += chunk
    })
    child.once('error', () => {
      clearTimeout(timer)
      resolve('')
    })
    child.once('close', () => {
      clearTimeout(timer)
      resolve(text)
    })
  })
}
