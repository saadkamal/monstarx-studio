/**
 * Reads the header of a GGUF file: the key/value metadata llama.cpp writes
 * ahead of the weights, such as the architecture, the context length and the
 * chat template.
 *
 * Only the header is read, so describing a 20 GB model costs a few megabytes
 * of I/O, most of them the tokenizer's vocabulary, which is skipped rather
 * than kept. Arrays are never kept: nothing the app shows comes from one.
 *
 * The layout (version 2 and 3): the magic `GGUF`, a version, the tensor and
 * key counts, then each key as a string, a type tag and a value. Strings are
 * a 64-bit length and UTF-8 bytes. All numbers are little-endian.
 */

import { type FileHandle, open } from 'node:fs/promises'

/** A metadata value. Arrays are left out; see `GgufHeader.arrays`. */
export type GgufValue = string | number | boolean

export interface GgufHeader {
  version: number
  tensorCount: number
  /** Every key that holds a single value. */
  metadata: Map<string, GgufValue>
  /** Keys that hold an array, with the number of items in each. */
  arrays: Map<string, number>
}

/** The file is not a GGUF file, or not one this reader understands. */
export class GgufError extends Error {}

const MAGIC = 'GGUF'
const SUPPORTED_VERSIONS = new Set([2, 3])

/** Value types, as the format numbers them. */
enum Type {
  Uint8 = 0,
  Int8 = 1,
  Uint16 = 2,
  Int16 = 3,
  Uint32 = 4,
  Int32 = 5,
  Float32 = 6,
  Bool = 7,
  String = 8,
  Array = 9,
  Uint64 = 10,
  Int64 = 11,
  Float64 = 12,
}

/** Byte widths of the fixed-size types. */
const WIDTH: Partial<Record<Type, number>> = {
  [Type.Uint8]: 1,
  [Type.Int8]: 1,
  [Type.Bool]: 1,
  [Type.Uint16]: 2,
  [Type.Int16]: 2,
  [Type.Uint32]: 4,
  [Type.Int32]: 4,
  [Type.Float32]: 4,
  [Type.Uint64]: 8,
  [Type.Int64]: 8,
  [Type.Float64]: 8,
}

/** Limits that keep a damaged or hostile file from costing much to read. */
const MAX_KEYS = 100_000
const MAX_KEY_BYTES = 64 * 1024
/** Chat templates run to tens of kilobytes; nothing kept is longer than this. */
const MAX_STRING_BYTES = 4 * 1024 * 1024
const MAX_HEADER_BYTES = 256 * 1024 * 1024
const CHUNK_BYTES = 1024 * 1024

export async function readGgufHeader(path: string): Promise<GgufHeader> {
  const file = await open(path, 'r')
  try {
    const reader = new Reader(file)
    if ((await reader.bytes(4)).toString('latin1') !== MAGIC) {
      throw new GgufError('This is not a GGUF file.')
    }
    const version = await reader.uint32()
    if (!SUPPORTED_VERSIONS.has(version)) {
      throw new GgufError(`GGUF version ${version} is not supported.`)
    }
    const tensorCount = await reader.count()
    const keyCount = await reader.count()
    if (keyCount > MAX_KEYS) throw new GgufError('The GGUF header has too many keys.')

    const metadata = new Map<string, GgufValue>()
    const arrays = new Map<string, number>()
    for (let index = 0; index < keyCount; index += 1) {
      const key = await reader.string(MAX_KEY_BYTES)
      const type = (await reader.uint32()) as Type
      if (type === Type.Array) {
        arrays.set(key, await reader.skipArray())
      } else {
        metadata.set(key, await reader.value(type))
      }
    }
    return { version, tensorCount, metadata, arrays }
  } finally {
    await file.close()
  }
}

/** Reads a file front to back through a buffer, never holding more than one chunk. */
class Reader {
  private buffer = Buffer.alloc(0)
  /** Offset in the file of the buffer's first byte. */
  private bufferStart = 0
  /** Offset in the buffer of the next byte to read. */
  private position = 0

  constructor(private readonly file: FileHandle) {}

  private get offset(): number {
    return this.bufferStart + this.position
  }

  async bytes(length: number): Promise<Buffer> {
    await this.fill(length)
    const slice = this.buffer.subarray(this.position, this.position + length)
    this.position += length
    return slice
  }

  async uint32(): Promise<number> {
    return (await this.bytes(4)).readUInt32LE(0)
  }

  /** A 64-bit count or length, refused when it could not be real. */
  async count(): Promise<number> {
    const value = (await this.bytes(8)).readBigUInt64LE(0)
    if (value > BigInt(Number.MAX_SAFE_INTEGER)) throw new GgufError('The GGUF header is damaged.')
    return Number(value)
  }

  async string(maxBytes: number): Promise<string> {
    const length = await this.count()
    if (length > maxBytes) {
      await this.skip(length)
      return ''
    }
    return (await this.bytes(length)).toString('utf8')
  }

  async value(type: Type): Promise<GgufValue> {
    if (type === Type.String) return this.string(MAX_STRING_BYTES)
    const width = WIDTH[type]
    if (width === undefined)
      throw new GgufError(`The GGUF header has an unknown value type ${type}.`)
    const data = await this.bytes(width)
    switch (type) {
      case Type.Uint8:
        return data.readUInt8(0)
      case Type.Int8:
        return data.readInt8(0)
      case Type.Bool:
        return data.readUInt8(0) !== 0
      case Type.Uint16:
        return data.readUInt16LE(0)
      case Type.Int16:
        return data.readInt16LE(0)
      case Type.Uint32:
        return data.readUInt32LE(0)
      case Type.Int32:
        return data.readInt32LE(0)
      case Type.Float32:
        return data.readFloatLE(0)
      case Type.Uint64:
        return Number(data.readBigUInt64LE(0))
      case Type.Int64:
        return Number(data.readBigInt64LE(0))
      default:
        return data.readDoubleLE(0)
    }
  }

  /** Steps over an array, nested or not, and returns its length. */
  async skipArray(): Promise<number> {
    const type = (await this.uint32()) as Type
    const length = await this.count()
    if (type === Type.String) {
      for (let index = 0; index < length; index += 1) await this.skip(await this.count())
    } else if (type === Type.Array) {
      for (let index = 0; index < length; index += 1) await this.skipArray()
    } else {
      const width = WIDTH[type]
      if (width === undefined) {
        throw new GgufError(`The GGUF header has an unknown value type ${type}.`)
      }
      await this.skip(length * width)
    }
    return length
  }

  async skip(length: number): Promise<void> {
    const available = this.buffer.length - this.position
    if (length <= available) {
      this.position += length
      return
    }
    // Jump past the buffer rather than reading what is skipped.
    const target = this.offset + length
    this.guard(target)
    this.buffer = Buffer.alloc(0)
    this.bufferStart = target
    this.position = 0
  }

  /** Makes sure the next `length` bytes are in the buffer. */
  private async fill(length: number): Promise<void> {
    if (this.position + length <= this.buffer.length) return
    this.guard(this.offset + length)
    const keep = this.buffer.subarray(this.position)
    const wanted = Math.max(length, CHUNK_BYTES)
    const fresh = Buffer.alloc(wanted - keep.length)
    const { bytesRead } = await this.file.read(fresh, 0, fresh.length, this.offset + keep.length)
    this.bufferStart = this.offset
    this.buffer = Buffer.concat([keep, fresh.subarray(0, bytesRead)])
    this.position = 0
    if (this.buffer.length < length) throw new GgufError('The GGUF file ends inside its header.')
  }

  private guard(end: number): void {
    if (end > MAX_HEADER_BYTES) throw new GgufError('The GGUF header is too large to be real.')
  }
}

// --- What the metadata says ----------------------------------------------------

/** What a GGUF file holds, from `general.type`. Files from before that key are models. */
export type GgufKind = 'model' | 'adapter' | 'projector'

export function ggufKind(header: GgufHeader): GgufKind {
  const type = header.metadata.get('general.type')
  if (type === 'adapter') return 'adapter'
  if (type === 'mmproj' || header.metadata.get('general.architecture') === 'clip') {
    return 'projector'
  }
  return 'model'
}

export function ggufString(header: GgufHeader, key: string): string | null {
  const value = header.metadata.get(key)
  return typeof value === 'string' && value !== '' ? value : null
}

export function ggufNumber(header: GgufHeader, key: string): number | null {
  const value = header.metadata.get(key)
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

/**
 * The quantization of a model file, from `general.file_type`: its name, as
 * llama.cpp's tools and file names spell it, and roughly how many bits each
 * weight takes. Types added after this list fall back to the file's name.
 */
const FILE_TYPES: Record<number, { name: string; bits: number }> = {
  0: { name: 'F32', bits: 32 },
  1: { name: 'F16', bits: 16 },
  2: { name: 'Q4_0', bits: 4 },
  3: { name: 'Q4_1', bits: 4 },
  7: { name: 'Q8_0', bits: 8 },
  8: { name: 'Q5_0', bits: 5 },
  9: { name: 'Q5_1', bits: 5 },
  10: { name: 'Q2_K', bits: 2 },
  11: { name: 'Q3_K_S', bits: 3 },
  12: { name: 'Q3_K_M', bits: 3 },
  13: { name: 'Q3_K_L', bits: 3 },
  14: { name: 'Q4_K_S', bits: 4 },
  15: { name: 'Q4_K_M', bits: 4 },
  16: { name: 'Q5_K_S', bits: 5 },
  17: { name: 'Q5_K_M', bits: 5 },
  18: { name: 'Q6_K', bits: 6 },
  19: { name: 'IQ2_XXS', bits: 2 },
  20: { name: 'IQ2_XS', bits: 2 },
  21: { name: 'Q2_K_S', bits: 2 },
  22: { name: 'IQ3_XS', bits: 3 },
  23: { name: 'IQ3_XXS', bits: 3 },
  24: { name: 'IQ1_S', bits: 1 },
  25: { name: 'IQ4_NL', bits: 4 },
  26: { name: 'IQ3_S', bits: 3 },
  27: { name: 'IQ3_M', bits: 3 },
  28: { name: 'IQ2_S', bits: 2 },
  29: { name: 'IQ2_M', bits: 2 },
  30: { name: 'IQ4_XS', bits: 4 },
  31: { name: 'IQ1_M', bits: 1 },
  32: { name: 'BF16', bits: 16 },
  36: { name: 'TQ1_0', bits: 2 },
  37: { name: 'TQ2_0', bits: 2 },
  38: { name: 'MXFP4', bits: 4 },
}

/** `Q4_K_M`, `IQ3_XXS`, `UD-Q4_K_XL`, `BF16` and the like, as they appear in file names. */
const QUANT_IN_NAME =
  /(?:^|[-_.])((?:UD-)?(?:I?Q\d(?:_[A-Z0-9]+)*|BF16|F16|F32|MXFP4|NVFP4))(?=[-_.]|$)/i

export function ggufQuantization(
  header: GgufHeader,
  fileName: string,
): { name: string; bits: number } | null {
  const fileType = ggufNumber(header, 'general.file_type')
  const known = fileType === null ? undefined : FILE_TYPES[fileType]
  // The name in the file name is the one people chose and recognise, such as
  // a dynamic `UD-Q4_K_XL` that the metadata calls plain `Q4_K_M`.
  const named = QUANT_IN_NAME.exec(fileName.replace(/\.gguf$/i, ''))?.[1]?.toUpperCase()
  if (!named) return known ?? null
  const digits = /\d+/.exec(named.replace(/^UD-/, ''))?.[0]
  return { name: named, bits: known?.bits ?? (digits ? Number(digits) : 4) }
}

/** `name-00001-of-00003.gguf`: one part of a model split across several files. */
const SPLIT_PART = /^(.*)-(\d{5})-of-(\d{5})\.gguf$/i

export interface SplitName {
  stem: string
  part: number
  parts: number
}

export function splitName(fileName: string): SplitName | null {
  const match = SPLIT_PART.exec(fileName)
  if (!match) return null
  return { stem: match[1] ?? '', part: Number(match[2]), parts: Number(match[3]) }
}

/** The file name of each part of a split model, in order. */
export function splitPartNames(split: SplitName): string[] {
  const width = 5
  const total = String(split.parts).padStart(width, '0')
  return Array.from(
    { length: split.parts },
    (_, index) => `${split.stem}-${String(index + 1).padStart(width, '0')}-of-${total}.gguf`,
  )
}
