/**
 * Translation of the app's own text.
 *
 * Every string the app shows lives in a catalogue under `messages/`, keyed by
 * name. English is the source: its keys and its `{placeholders}` define what
 * every other language must provide, and the compiler checks each call to `t`
 * against them.
 *
 * The app shows one language at a time, so the active one is module state.
 * Both processes set it at start-up and whenever the setting changes; the
 * interface then redraws itself completely.
 */

import { DEFAULT_LOCALE, type LocaleCode, textDirection } from './locales'
import { MESSAGES } from './messages'
import type { en } from './messages/en'

export type MessageKey = keyof typeof en

/** One language's catalogue: every key, as plain text. */
export type Messages = { readonly [K in MessageKey]: string }

/** The `{names}` inside a message, as a union: `'a {x} b {y}'` gives `'x' | 'y'`. */
type PlaceholderNames<Text extends string> = Text extends `${string}{${infer Name}}${infer Rest}`
  ? Name | PlaceholderNames<Rest>
  : never

type Placeholders<K extends MessageKey> = PlaceholderNames<(typeof en)[K]>

/** `t` takes a values object exactly when the message has placeholders. */
type Values<K extends MessageKey> = [Placeholders<K>] extends [never]
  ? []
  : [values: { [Name in Placeholders<K>]: string | number }]

const FIRST_STRONG_ISOLATE = '\u2068'
const POP_DIRECTIONAL_ISOLATE = '\u2069'

let activeLocale: LocaleCode = DEFAULT_LOCALE

export function setLocale(locale: LocaleCode): void {
  activeLocale = locale
}

export function getLocale(): LocaleCode {
  return activeLocale
}

/** The text for `key` in the active language, with its placeholders filled in. */
export function t<K extends MessageKey>(key: K, ...[values]: Values<K>): string {
  return translate(activeLocale, key, values)
}

/** Like `t`, for a given language. A missing translation falls back to English. */
export function translate(
  locale: LocaleCode,
  key: MessageKey,
  values?: Record<string, string | number>,
): string {
  const text = MESSAGES[locale]?.[key] ?? MESSAGES.en[key]
  if (!values) return text
  const filled: Record<string, string | number> = values
  const rightToLeft = textDirection(locale) === 'rtl'
  return text.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
    const value = String(filled[name] ?? placeholder)
    // A model name or a path inside Arabic text would otherwise be reordered.
    return rightToLeft ? isolate(value) : value
  })
}

/**
 * Wraps text in Unicode isolates, so that it is laid out in its own direction
 * wherever it lands. In left-to-right languages nothing needs this.
 */
export function isolate(text: string): string {
  return `${FIRST_STRONG_ISOLATE}${text}${POP_DIRECTIONAL_ISOLATE}`
}

export * from './locales'
