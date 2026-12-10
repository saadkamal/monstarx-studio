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
