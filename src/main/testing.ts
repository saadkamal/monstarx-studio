/** Helpers for tests: temporary folders and model files small enough to write by hand. */

import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterEach } from 'vitest'
import type { TensorEntry } from './models/safetensors'

const folders: string[] = []

afterEach(async () => {
  await Promise.all(folders.splice(0).map((folder) => rm(folder, { recursive: true, force: true })))
})

/** A temporary folder that is removed when the test ends. */
export async function temporaryFolder(): Promise<string> {
  const folder = await mkdtemp(join(tmpdir(), 'monstarx-studio-test-'))
  folders.push(folder)
  return folder
}

/** Writes files into a folder, creating it; objects are written as JSON. */
export async function writeFiles(
  folder: string,
  files: Record<string, string | Buffer | object>,
): Promise<string> {
  for (const [name, content] of Object.entries(files)) {
    const file = join(folder, name)
    await mkdir(dirname(file), { recursive: true })
    const data =
      typeof content === 'string' || Buffer.isBuffer(content) ? content : JSON.stringify(content)
    await writeFile(file, data)
  }
  return folder
}

/** A safetensors file with a real header and no weights, which is all inspection reads. */
export function safetensors(
  tensors: Record<string, [dtype: string, shape: number[]]>,
  metadata: Record<string, string> = { format: 'mlx' },
): Buffer {
  const header: Record<string, unknown> = { __metadata__: metadata }
  for (const [name, [dtype, shape]] of Object.entries(tensors)) {
    header[name] = { dtype, shape, data_offsets: [0, 0] }
  }
  const json = Buffer.from(JSON.stringify(header), 'utf8')
  const length = Buffer.alloc(8)
  length.writeBigUInt64LE(BigInt(json.length))
  return Buffer.concat([length, json])
}

export function tensorMap(
  tensors: Record<string, [dtype: string, shape: number[]]>,
): Map<string, TensorEntry> {
  return new Map(
    Object.entries(tensors).map(([name, [dtype, shape]]) => [name, { dtype, shape }] as const),
  )
}

/** A GGUF metadata value: a string, a number of the given type, a flag, or an array. */
export type GgufTestValue =
  | string
  | boolean
  | { u32: number }
  | { u64: number }
  | { f32: number }
  | { strings: string[] }
  | { u32s: number[] }

/**
 * A GGUF file with a real header and no tensor data, which is all inspection
 * reads. `tensorCount` is only written into the header.
 */
export function gguf(metadata: Record<string, GgufTestValue>, tensorCount = 0): Buffer {
  const parts: Buffer[] = []
  const u32 = (value: number) => {
    const buffer = Buffer.alloc(4)
    buffer.writeUInt32LE(value)
    parts.push(buffer)
  }
  const u64 = (value: number) => {
    const buffer = Buffer.alloc(8)
    buffer.writeBigUInt64LE(BigInt(value))
    parts.push(buffer)
  }
  const text = (value: string) => {
    const bytes = Buffer.from(value, 'utf8')
    u64(bytes.length)
    parts.push(bytes)
  }
  parts.push(Buffer.from('GGUF', 'latin1'))
  u32(3)
  u64(tensorCount)
  u64(Object.keys(metadata).length)
  for (const [key, value] of Object.entries(metadata)) {
    text(key)
    if (typeof value === 'string') {
      u32(8)
      text(value)
    } else if (typeof value === 'boolean') {
      u32(7)
      parts.push(Buffer.from([value ? 1 : 0]))
    } else if ('u32' in value) {
      u32(4)
      u32(value.u32)
    } else if ('u64' in value) {
      u32(10)
      u64(value.u64)
    } else if ('f32' in value) {
      u32(6)
      const buffer = Buffer.alloc(4)
      buffer.writeFloatLE(value.f32)
      parts.push(buffer)
    } else if ('strings' in value) {
      u32(9)
      u32(8)
      u64(value.strings.length)
      for (const item of value.strings) text(item)
    } else {
      u32(9)
      u32(4)
      u64(value.u32s.length)
      for (const item of value.u32s) u32(item)
    }
  }
  return Buffer.concat(parts)
}
