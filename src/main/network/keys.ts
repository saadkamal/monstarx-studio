/**
 * Access keys: the one other computers need to use the model shared from
 * here, and the ones typed in to reach servers elsewhere. They stay in the
 * app core. On disk they are encrypted with the system keychain when
 * Electron can, so the file alone gives nothing away.
 */

import { createHash, randomInt, timingSafeEqual } from 'node:crypto'
import { asRecord, readJsonFile, writeJsonFile } from '../files'

/** Encrypts text for the disk; Electron's `safeStorage`, or a stand-in in tests. */
export interface SecretCodec {
  available(): boolean
  encrypt(text: string): string
  decrypt(data: string): string
}

/** Letters and digits that cannot be mistaken for one another: no 0, 1, I or O. */
const KEY_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
const KEY_GROUPS = 4
const KEY_GROUP_LENGTH = 5

/**
 * A new sharing key: four groups of five characters, about 100 bits of
 * chance, easy to read out and type on another device.
 */
export function makeShareKey(): string {
  return Array.from({ length: KEY_GROUPS }, () =>
    Array.from(
      { length: KEY_GROUP_LENGTH },
      () => KEY_ALPHABET[randomInt(KEY_ALPHABET.length)],
    ).join(''),
  ).join('-')
}

/** A key as typed: case, spaces and dashes do not matter. */
export function normalizeShareKey(key: string): string {
  return key.toUpperCase().replace(/[\s-]/g, '')
}

/** Compares keys in a time that does not depend on how much of them matches. */
export function keysMatch(given: string, expected: string): boolean {
  const digest = (key: string) => createHash('sha256').update(normalizeShareKey(key)).digest()
  return timingSafeEqual(digest(given), digest(expected))
}

export class AccessKeys {
  private share: string | null = null
  /** Keys for servers elsewhere, by origin: `http://192.168.1.20:8090`. */
  private servers = new Map<string, string>()
  private writes: Promise<void> = Promise.resolve()

  constructor(
    private readonly file: string,
    private readonly codec: SecretCodec,
  ) {}

  async load(): Promise<void> {
    const record = asRecord(await readJsonFile(this.file))
    const encrypted = record.encrypted === true
    const open = (value: unknown): string | null => {
      if (typeof value !== 'string' || value === '') return null
      if (!encrypted) return value
      try {
        return this.codec.decrypt(value)
      } catch {
        return null // written on another computer, or the keychain entry is gone
      }
    }
    this.share = open(record.share)
    for (const [origin, value] of Object.entries(asRecord(record.servers))) {
      const key = open(value)
      if (key) this.servers.set(origin, key)
    }
  }

  /** The key for the model shared from here, made the first time it is asked for. */
  shareKey(): string {
    if (!this.share) {
      this.share = makeShareKey()
      this.save()
    }
    return this.share
  }

  /** Replaces the sharing key; computers that had the old one have to be given the new one. */
  newShareKey(): string {
    this.share = makeShareKey()
    this.save()
    return this.share
  }

  serverKey(origin: string): string | null {
    return this.servers.get(origin) ?? null
  }

  setServerKey(origin: string, key: string | null): void {
    if (key) this.servers.set(origin, key)
    else this.servers.delete(origin)
    this.save()
  }

  /** Resolves once every change is on disk. */
  flush(): Promise<void> {
    return this.writes
  }

  private save(): void {
    const encrypted = this.codec.available()
    const seal = (key: string) => (encrypted ? this.codec.encrypt(key) : key)
    const snapshot = {
      encrypted,
      share: this.share ? seal(this.share) : null,
      servers: Object.fromEntries([...this.servers].map(([origin, key]) => [origin, seal(key)])),
    }
    this.writes = this.writes
      .then(() => writeJsonFile(this.file, snapshot))
      .catch((error) => console.error('Access keys could not be saved:', error))
  }
}
