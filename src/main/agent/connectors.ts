/**
 * The connectors the user set up: services and programs that give the agent
 * more tools through the Model Context Protocol.
 *
 * Their secrets, such as an access key or a sign-in, stay in the app core.
 * On disk they are encrypted with the system's keychain.
 */

import { randomUUID } from 'node:crypto'
import { t } from '@shared/i18n'
import type { Connector, ConnectorCheck, ConnectorDraft } from '@shared/types'
import { asRecord, readJsonFile, writeJsonFile } from '../files'
import type { SecretCodec } from '../network/keys'
import type { ConnectorLaunch } from './protocol'

const MAX_CONNECTORS = 50
const MAX_NAME = 60
const MAX_TEXT = 10_000
const MAX_LIST = 100
/**
 * Every tool's description takes room in the conversation, so with more than
 * this many the model searches for the tools it needs instead.
 */
const MAX_DIRECT_TOOLS = 25

interface Saved extends Omit<Connector, 'secrets'> {
  /** The values, encrypted, by name. */
  secrets: Record<string, string>
}

export class ConnectorStore {
  private saved: Saved[] = []
  /** Sign-ins, as the agent's process keeps them. */
  private signedIn = ''
  private writes: Promise<void> = Promise.resolve()

  constructor(
    private readonly file: string,
    private readonly codec: SecretCodec,
  ) {}

  async load(): Promise<void> {
    const record = asRecord(await readJsonFile(this.file))
    if (Array.isArray(record.connectors)) {
      this.saved = record.connectors.flatMap((raw) => {
        const { id, name, enabled, secrets, check } = asRecord(raw)
        const target = toTarget(asRecord(raw).target)
        if (typeof id !== 'string' || typeof name !== 'string' || !target) return []
        const sealed = Object.entries(asRecord(secrets)).filter(
          (entry): entry is [string, string] => typeof entry[1] === 'string',
        )
        return [
          {
            id,
            name,
            enabled: enabled === true,
            target,
            secrets: Object.fromEntries(sealed),
            check: toCheck(check),
          },
        ]
      })
    }
    this.signedIn = this.open(record.signIns) ?? ''
  }

  list(): Connector[] {
    return this.saved.map(({ secrets, ...connector }) => ({
      ...connector,
      secrets: Object.keys(secrets),
    }))
  }

  get(id: unknown): Connector {
    const connector = this.list().find((each) => each.id === id)
    if (!connector) throw new Error('There is no such connector.')
    return connector
  }

  /** The program a draft would start, with its arguments, when it is not the one saved already. */
  newProgram(raw: unknown): string[] | null {
    const { id, target } = toDraft(raw)
    if (target.type !== 'program') return null
    const before = this.saved.find((each) => each.id === id)?.target
    const command = [target.command, ...target.args]
    const same =
      before?.type === 'program' &&
      JSON.stringify([before.command, ...before.args]) === JSON.stringify(command)
    return same ? null : command
  }

  /** Adds a connector or changes one, and returns its id. */
  save(raw: unknown): string {
    const draft = toDraft(raw)
    const before = this.saved.find((each) => each.id === draft.id)
    if (!before && this.saved.length >= MAX_CONNECTORS) {
      throw new Error(`There can be ${MAX_CONNECTORS} connectors at most.`)
    }
    if (draft.secrets.some(({ value }) => value !== null) && !this.codec.available()) {
      throw new Error(t('router.keyStorage'))
    }
    const secrets: Record<string, string> = {}
    // A secret is only kept for the place it was given for.
    const same = before !== undefined && sameTarget(before.target, draft.target)
    for (const { name, value } of draft.secrets) {
      if (value !== null) secrets[name] = this.codec.encrypt(value)
      else if (same && before.secrets[name] !== undefined) secrets[name] = before.secrets[name]
    }
    const next: Saved = {
      id: before?.id ?? randomUUID(),
      name: draft.name,
      enabled: before?.enabled ?? true,
      target: draft.target,
      secrets,
      check: null,
    }
    this.saved = before
      ? this.saved.map((each) => (each === before ? next : each))
      : [...this.saved, next]
    this.write()
    return next.id
  }

  enable(id: unknown, enabled: boolean): void {
    this.change(this.get(id).id, { enabled })
  }

  setCheck(id: string, check: ConnectorCheck): void {
    this.change(id, { check })
  }

  delete(id: unknown): void {
    this.saved = this.saved.filter((each) => each.id !== id)
    const kept = Object.entries(this.signInsById()).filter(([key]) => !key.startsWith(`${id}|`))
    this.signedIn = kept.length > 0 ? JSON.stringify(Object.fromEntries(kept)) : ''
    this.write()
  }

  signIns(): string {
    return this.signedIn
  }

  /** Notes a sign-in, by the connector's id and address. Null forgets it. */
  setSignIn(key: string, state: unknown): void {
    // One may end while an agent still uses it.
    if (!this.saved.some(({ id }) => key.startsWith(`${id}|`))) return
    const { [key]: _before, ...others } = this.signInsById()
    const next = state === null ? others : { ...others, [key]: state }
    this.signedIn = Object.keys(next).length > 0 ? JSON.stringify(next) : ''
    this.write()
  }

  /** The connectors for the agent to use, with their secrets, or only the one asked for. */
  launches(only?: string): ConnectorLaunch[] {
    const chosen = this.saved.filter((each) => (only ? each.id === only : each.enabled))
    const names = new Set<string>()
    // Those with few tools first, as many as fit without searching.
    const direct = new Set<string>()
    let tools = 0
    const counted = chosen
      .flatMap(({ id, check }) =>
        check?.state === 'connected' ? [[id, check.tools.length] as const] : [],
      )
      .sort(([, a], [, b]) => a - b)
    for (const [id, count] of counted) {
      tools += count
      if (tools <= MAX_DIRECT_TOOLS) direct.add(id)
    }
    return chosen.map(({ id, name, target, secrets }) => ({
      id,
      name: uniqueName(name, names),
      title: name,
      target,
      secrets: Object.fromEntries(
        Object.entries(secrets).flatMap(([key, sealed]) => {
          const value = this.open(sealed)
          return value === null ? [] : [[key, value]]
        }),
      ),
      direct: only !== undefined || direct.has(id),
    }))
  }

  /** Resolves once every change is on disk. */
  flush(): Promise<void> {
    return this.writes
  }

  /** The agent's process names each after the connector's id and address. */
  private signInsById(): Record<string, unknown> {
    try {
      return asRecord(JSON.parse(this.signedIn || '{}'))
    } catch {
      return {}
    }
  }

  private change(id: string, patch: Partial<Saved>): void {
    this.saved = this.saved.map((each) => (each.id === id ? { ...each, ...patch } : each))
    this.write()
  }

  private open(sealed: unknown): string | null {
    if (typeof sealed !== 'string' || !sealed) return null
    try {
      return this.codec.decrypt(sealed)
    } catch {
      return null // written on another computer, or the keychain entry is gone
    }
  }

  private write(): void {
    const snapshot = {
      connectors: this.saved,
      // Kept in memory only where nothing can encrypt it.
      ...(this.signedIn && this.codec.available()
        ? { signIns: this.codec.encrypt(this.signedIn) }
        : {}),
    }
    this.writes = this.writes
      .then(() => writeJsonFile(this.file, snapshot))
      .catch((error) => console.error('The connectors could not be saved:', error))
  }
}

/** A name of letters, digits and `_` for the tools' names, unlike the others. */
function uniqueName(name: string, taken: Set<string>): string {
  const base =
    name
      .normalize('NFKD')
      .replace(/[^A-Za-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .toLowerCase()
      .slice(0, 30) || 'connector'
  let unique = base
  for (let count = 2; taken.has(unique); count += 1) unique = `${base}_${count}`
  taken.add(unique)
  return unique
}

function sameTarget(a: Connector['target'], b: Connector['target']): boolean {
  if (a.type === 'web' && b.type === 'web') return new URL(a.url).origin === new URL(b.url).origin
  return a.type === 'program' && b.type === 'program' && a.command === b.command
}

const isText = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= MAX_TEXT && !value.includes('\0')

function toTarget(raw: unknown): Connector['target'] | null {
  const { type, url, command, args } = asRecord(raw)
  if (type === 'web' && isText(url)) {
    return isWebAddress(url.trim()) ? { type, url: url.trim() } : null
  }
  if (type === 'program' && isText(command) && command.trim() && Array.isArray(args)) {
    if (args.length > MAX_LIST || !args.every(isText)) return null
    return { type, command: command.trim(), args }
  }
  return null
}

/** `https`, or `http` for a server on this computer or the local network. */
function isWebAddress(text: string): boolean {
  try {
    const { protocol, hostname, username, password } = new URL(text)
    if (username || password) return false
    if (protocol === 'https:') return true
    return protocol === 'http:' && LOCAL_HOST.test(hostname)
  } catch {
    return false
  }
}

const LOCAL_HOST =
  /^(?:localhost|[^.:[\]]+|.+\.local|127\..+|10\..+|192\.168\..+|172\.(?:1[6-9]|2\d|3[01])\..+|169\.254\..+|\[(?:::1|f[cde].*)\])$/i

function toDraft(raw: unknown): ConnectorDraft {
  const { id, name, target: rawTarget, secrets } = asRecord(raw)
  const target = toTarget(rawTarget)
  if (!target) {
    throw new Error(
      asRecord(rawTarget).type === 'web'
        ? t('connectors.error.address')
        : t('connectors.error.program'),
    )
  }
  if (typeof name !== 'string' || !name.trim()) throw new Error(t('connectors.error.name'))
  if (!Array.isArray(secrets) || secrets.length > MAX_LIST) {
    throw new Error('A connector needs its secrets.')
  }
  return {
    id: typeof id === 'string' ? id : null,
    name: name.trim().slice(0, MAX_NAME),
    target,
    secrets: secrets.flatMap((entry) => {
      const { name: key, value } = asRecord(entry)
      if (typeof key !== 'string' || !key.trim()) return []
      const allowed =
        target.type === 'web' ? /^[A-Za-z0-9-]{1,100}$/ : /^[A-Za-z_][A-Za-z0-9_]{0,99}$/
      if (
        !allowed.test(key.trim()) ||
        !(value === null || (isText(value) && !/[\r\n]/.test(value)))
      ) {
        throw new Error(t('connectors.error.secret', { name: key.trim() }))
      }
      return [{ name: key.trim(), value }]
    }),
  }
}

function toCheck(raw: unknown): ConnectorCheck | null {
  const { state, tools, reason } = asRecord(raw)
  if (state === 'connected' && Array.isArray(tools)) {
    return { state, tools: tools.filter((tool): tool is string => typeof tool === 'string') }
  }
  if (state === 'sign-in') return { state }
  if (state === 'failed' && typeof reason === 'string') return { state, reason }
  return null
}
