/** Human-readable numbers for the interface and for error messages. */

const BYTE_UNITS = ['bytes', 'KB', 'MB', 'GB', 'TB'] as const

/** Decimal units, as Finder and Explorer show them: 32135506387 → "32.1 GB". */
export function formatBytes(bytes: number): string {
  let value = Math.max(0, bytes)
  let unit = 0
  while (value >= 1000 && unit < BYTE_UNITS.length - 1) {
    value /= 1000
    unit += 1
  }
  const digits = unit === 0 || value >= 100 ? 0 : 1
  return `${value.toFixed(digits)} ${BYTE_UNITS[unit]}`
}

/**
 * Compact token counts for tight spaces: 2140 → "2.1k". Context sizes are
 * multiples of 1024 and read the way people say them: 8192 → "8k", 1048576 → "1M".
 */
export function formatTokensShort(tokens: number): string {
  if (tokens < 1000) return String(tokens)
  if (tokens % 1024 === 0) {
    const k = tokens / 1024
    return k % 1024 === 0 ? `${k / 1024}M` : `${k}k`
  }
  if (tokens < 1_000_000) {
    const k = tokens / 1000
    return `${k < 10 ? trimZero(k.toFixed(1)) : Math.round(k)}k`
  }
  return `${trimZero((tokens / 1_000_000).toFixed(1))}M`
}

/** Exact counts with thousands separators: 16384 → "16,384". */
export function formatCount(value: number): string {
  return Math.round(value).toLocaleString('en-US')
}

/** 0.42 → "0.42 s", 6.4 → "6 s", 72 → "1 min 12 s". */
export function formatSeconds(seconds: number): string {
  if (seconds < 1) return `${seconds.toFixed(2)} s`
  if (seconds < 10) return `${trimZero(seconds.toFixed(1))} s`
  const whole = Math.round(seconds)
  if (whole < 60) return `${whole} s`
  const rest = whole % 60
  return rest === 0 ? `${Math.floor(whole / 60)} min` : `${Math.floor(whole / 60)} min ${rest} s`
}

function trimZero(text: string): string {
  return text.endsWith('.0') ? text.slice(0, -2) : text
}
