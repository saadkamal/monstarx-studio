/**
 * The engine server reports what it is doing as one-line JSON events on
 * stdout, each prefixed with `@@mxs ` (see `resources/engine/mlx_server.py`).
 * Everything else it prints is ordinary log output.
 */

import { asNumber, asRecord } from '../files'

const PREFIX = '@@mxs '

export type EngineEvent =
  | { event: 'loading' }
  /** Whether it is getting the draft model for Memory Saver, before the model itself. */
  | { event: 'preparing'; draft: boolean }
  | {
      event: 'loaded'
      seconds: number
      memoryBytes: number | null
      contextBytesPerToken: number | null
      acceptsImages: boolean
      /** The context the engine set aside, for an engine that cannot grow it later (llama.cpp). */
      contextSize?: number
    }
  | { event: 'load_failed'; error: string }
  | { event: 'port_in_use' }
  /** What the engine process takes now, as Activity Monitor counts it. */
  | { event: 'memory'; bytes: number }

/** Parses an event line; returns null for log output and for events the app does not act on. */
export function parseEngineEvent(line: string): EngineEvent | null {
  if (!line.startsWith(PREFIX)) return null
  let payload: Record<string, unknown>
  try {
    payload = asRecord(JSON.parse(line.slice(PREFIX.length)))
  } catch {
    return null
  }
  switch (payload.event) {
    case 'loading':
      return { event: 'loading' }
    case 'preparing':
      return { event: 'preparing', draft: payload.draft === true }
    case 'loaded':
      return {
        event: 'loaded',
        seconds: asNumber(payload.seconds) ?? 0,
        memoryBytes: asNumber(payload.active_memory),
        contextBytesPerToken: asNumber(payload.context_bytes_per_token),
        acceptsImages: payload.images === true,
      }
    case 'load_failed':
      return { event: 'load_failed', error: String(payload.error ?? 'Unknown error') }
    case 'port_in_use':
      return { event: 'port_in_use' }
    case 'memory': {
      const bytes = asNumber(payload.bytes)
      return bytes !== null && bytes > 0 ? { event: 'memory', bytes } : null
    }
    default:
      return null
  }
}

/** True for any `@@mxs ` line, whether or not the app acts on it. */
export function isEngineEventLine(line: string): boolean {
  return line.startsWith(PREFIX)
}
