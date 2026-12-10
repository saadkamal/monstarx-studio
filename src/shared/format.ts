/**
 * Human-readable numbers for the interface and for messages.
 *
 * Decimal and thousands separators follow the app's language. Digits stay
 * Latin in every language, as they do in the technical values around them.
 */

import { getLocale, isolate, textDirection } from './i18n'

const BYTE_UNITS = ['B', 'KB', 'MB', 'GB', 'TB'] as const

const formatters = new Map<string, Intl.NumberFormat>()

/** `value` with at most `maxDecimals` decimals, or exactly that many when `fixed`. */
function formatNumber(value: number, maxDecimals: number, fixed = false): string {
  const locale = getLocale()
  const cacheKey = `${locale}:${maxDecimals}:${fixed}`
  let formatter = formatters.get(cacheKey)
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      numberingSystem: 'latn',
      minimumFractionDigits: fixed ? maxDecimals : 0,
      maximumFractionDigits: maxDecimals,
    })
    formatters.set(cacheKey, formatter)
  }
  return formatter.format(value)
}

/**
 * A number with its unit, such as "32.1 GB". In a right-to-left language the
 * pair is isolated, or it would be shown as "GB 32.1".
 */
function withUnit(text: string): string {
  return textDirection(getLocale()) === 'rtl' ? isolate(text) : text
}

/** Decimal units, as Finder and Explorer show them: 32135506387 → "32.1 GB". */
export function formatBytes(bytes: number): string {
  let value = Math.max(0, bytes)
  let unit = 0
  while (value >= 1000 && unit < BYTE_UNITS.length - 1) {
    value /= 1000
    unit += 1
  }
  const decimals = unit === 0 || value >= 100 ? 0 : 1
  return withUnit(`${formatNumber(value, decimals, true)} ${BYTE_UNITS[unit]}`)
}

/**
 * Compact token counts for tight spaces: 2140 → "2.1k". Context sizes are
 * multiples of 1024 and read the way people say them: 8192 → "8k", 1048576 → "1M".
 */
export function formatTokensShort(tokens: number): string {
  if (tokens < 1000) return String(tokens)
  if (tokens % 1024 === 0) {
    const k = tokens / 1024
    return withUnit(k % 1024 === 0 ? `${k / 1024}M` : `${k}k`)
  }
  if (tokens < 1_000_000) {
    const k = tokens / 1000
    return withUnit(`${formatNumber(k, k < 10 ? 1 : 0)}k`)
  }
  return withUnit(`${formatNumber(tokens / 1_000_000, 1)}M`)
}

/** Exact counts with thousands separators: 16384 → "16,384". */
export function formatCount(value: number): string {
  return formatNumber(Math.round(value), 0)
}

/** One decimal, for rates: 52.13 → "52.1". */
export function formatRate(value: number): string {
  return formatNumber(value, 1, true)
}

/** A fixed number of decimals, for settings shown beside a slider: 0.7 → "0.70". */
export function formatFixed(value: number, decimals: number): string {
  return formatNumber(value, decimals, true)
}

/** 0.42 → "0.42 s", 6.4 → "6.4 s", 72 → "1 min 12 s". */
export function formatSeconds(seconds: number): string {
  if (seconds < 1) return withUnit(`${formatNumber(seconds, 2, true)} s`)
  if (seconds < 10) return withUnit(`${formatNumber(seconds, 1)} s`)
  const whole = Math.round(seconds)
  if (whole < 60) return withUnit(`${whole} s`)
  const minutes = Math.floor(whole / 60)
  const rest = whole % 60
  return withUnit(rest === 0 ? `${minutes} min` : `${minutes} min ${rest} s`)
}
