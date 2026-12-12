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

export function formatUsd(value: number): string {
  const locale = getLocale()
  const key = `${locale}:usd`
  let formatter = formatters.get(key)
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumSignificantDigits: 5,
    })
    formatters.set(key, formatter)
  }
  return formatter.format(value)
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

const percentFormatters = new Map<string, Intl.NumberFormat>()

/** A share as a whole percentage, the way the app's language writes it: 0.456 → "45%", or "45 %" in French. */
export function formatPercent(fraction: number): string {
  const locale = getLocale()
  let formatter = percentFormatters.get(locale)
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      style: 'percent',
      numberingSystem: 'latn',
      maximumFractionDigits: 0,
    })
    percentFormatters.set(locale, formatter)
  }
  return formatter.format(Math.min(1, Math.max(0, Math.floor(fraction * 100) / 100)))
}

/** A rough time still to go, rounded up so it never promises too little: 40 → "1 min", 3700 → "1 h 2 min". */
export function formatTimeLeft(seconds: number): string {
  if (seconds < 60) return withUnit(`${Math.max(1, Math.ceil(seconds))} s`)
  const minutes = Math.ceil(seconds / 60)
  if (minutes < 60) return withUnit(`${minutes} min`)
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return withUnit(rest === 0 ? `${hours} h` : `${hours} h ${rest} min`)
}

const relativeFormatters = new Map<string, Intl.RelativeTimeFormat>()

/** How long ago something happened, the way the app's language says it: 180 → "3 minutes ago". */
export function formatTimeAgo(seconds: number): string {
  const locale = getLocale()
  let formatter = relativeFormatters.get(locale)
  if (!formatter) {
    // Latin digits, as everywhere else in the app; the option is set through the locale here.
    formatter = new Intl.RelativeTimeFormat(`${locale}-u-nu-latn`, { numeric: 'auto' })
    relativeFormatters.set(locale, formatter)
  }
  if (seconds < 60) return formatter.format(-Math.max(0, Math.floor(seconds)), 'second')
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return formatter.format(-minutes, 'minute')
  return formatter.format(-Math.floor(minutes / 60), 'hour')
}

const dateFormatters = new Map<string, Intl.DateTimeFormat>()

/** A calendar date the way the app's language writes it: "2026-12-03" → "3 Dec 2026". */
export function formatDate(isoDate: string): string {
  const [year = 1970, month = 1, day = 1] = isoDate.split('-').map(Number)
  const locale = getLocale()
  let formatter = dateFormatters.get(locale)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      timeZone: 'UTC',
      numberingSystem: 'latn',
    })
    dateFormatters.set(locale, formatter)
  }
  return formatter.format(Date.UTC(year, month - 1, day))
}

/** A parameter count in billions: 35 → "35B", 1.2 → "1.2B". */
export function formatBillions(billions: number): string {
  return withUnit(`${formatNumber(billions, billions < 10 ? 1 : 0)}B`)
}
