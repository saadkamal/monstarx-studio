/**
 * Reads the header of a safetensors file: tensor names, types and shapes.
 *
 * A file starts with an 8-byte little-endian length, then that many bytes of
 * JSON. The weights that follow are never read here, so inspecting a 30 GB
 * model costs a few kilobytes of I/O.
 */

import { open } from 'node:fs/promises'

export interface TensorEntry {
  dtype: string
  shape: number[]
}

export interface SafetensorsHeader {
  /** Free-form string pairs; MLX conversions carry `format: "mlx"`. */
  metadata: Record<string, string>
  tensors: Map<string, TensorEntry>
}

/** The format allows headers up to 100 MB; a larger length means a different kind of file. */
const MAX_HEADER_BYTES = 100 * 1024 * 1024
const LENGTH_PREFIX_BYTES = 8

export async function readSafetensorsHeader(file: string): Promise<SafetensorsHeader> {
  const handle = await open(file, 'r')
  try {
    const prefix = Buffer.alloc(LENGTH_PREFIX_BYTES)
    const { bytesRead } = await handle.read(prefix, 0, LENGTH_PREFIX_BYTES, 0)
    if (bytesRead < LENGTH_PREFIX_BYTES) throw new Error('The file is too short.')

    const length = prefix.readBigUInt64LE(0)
    if (length === 0n || length > BigInt(MAX_HEADER_BYTES)) {
      throw new Error('The file does not start with a safetensors header.')
    }

    const body = Buffer.alloc(Number(length))
    const read = await handle.read(body, 0, body.length, LENGTH_PREFIX_BYTES)
    if (read.bytesRead < body.length) throw new Error('The header is cut short.')

    return parseHeader(body.toString('utf8'))
  } finally {
    await handle.close()
  }
}

export function parseHeader(json: string): SafetensorsHeader {
  const raw: unknown = JSON.parse(json)
  if (!isRecord(raw)) throw new Error('The safetensors header is not an object.')

  const metadata: Record<string, string> = {}
  const tensors = new Map<string, TensorEntry>()
  for (const [name, value] of Object.entries(raw)) {
    if (!isRecord(value)) continue
    if (name === '__metadata__') {
      for (const [key, text] of Object.entries(value)) {
        if (typeof text === 'string') metadata[key] = text
      }
    } else if (typeof value.dtype === 'string' && isShape(value.shape)) {
      tensors.set(name, { dtype: value.dtype, shape: value.shape })
    }
  }
  return { metadata, tensors }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isShape(value: unknown): value is number[] {
  return Array.isArray(value) && value.every((dim) => Number.isInteger(dim) && dim >= 0)
}
