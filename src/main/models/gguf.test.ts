import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { gguf, temporaryFolder, writeFiles } from '../testing'
import { inspectAdapter } from './adapter'
import {
  GgufError,
  ggufKind,
  ggufQuantization,
  readGgufHeader,
  splitName,
  splitPartNames,
} from './gguf'
import { inspectModel } from './inspect'
import { findProjector, ggufDisplayName } from './inspect-gguf'

const TEMPLATE =
  "{%- if enable_thinking is defined and enable_thinking is false %}{{ '<think>\\n\\n</think>' }}{%- endif %}{%- if tools %}{{ tools }}{%- endif %}"

/** The header of a small Qwen3 model as llama.cpp's converter writes it. */
function qwen3(extra: Record<string, Parameters<typeof gguf>[0][string]> = {}) {
  return gguf(
    {
      'general.architecture': 'qwen3',
      'general.type': 'model',
      'general.name': 'Qwen3-0.6B',
      'general.file_type': { u32: 15 },
      'qwen3.context_length': { u32: 40_960 },
      'qwen3.block_count': { u32: 28 },
      'tokenizer.ggml.tokens': { strings: ['a', 'b', 'c'] },
      'tokenizer.ggml.token_type': { u32s: [1, 1, 1] },
      'tokenizer.chat_template': TEMPLATE,
      'general.sampling.temp': { f32: 0.6 },
      ...extra,
    },
    310,
  )
}

const HOST = {
  formats: new Set(['gguf'] as const),
  memoryLimitBytes: 12e9,
  memorySpillBytes: 20e9,
  supportedArchitectures: new Set(['qwen3', 'llama']),
}

describe('the GGUF header', () => {
  it('reads values and steps over arrays, the vocabulary included', async () => {
    const folder = await writeFiles(await temporaryFolder(), { 'model.gguf': qwen3() })
    const header = await readGgufHeader(join(folder, 'model.gguf'))
    expect(header.version).toBe(3)
    expect(header.tensorCount).toBe(310)
    expect(header.metadata.get('general.architecture')).toBe('qwen3')
    expect(header.metadata.get('qwen3.context_length')).toBe(40_960)
    expect(header.metadata.get('general.sampling.temp')).toBeCloseTo(0.6)
    expect(header.metadata.get('tokenizer.chat_template')).toBe(TEMPLATE)
    expect(header.arrays.get('tokenizer.ggml.tokens')).toBe(3)
    expect(header.metadata.has('tokenizer.ggml.tokens')).toBe(false)
  })

  it('refuses a file that is not GGUF, or ends inside its header', async () => {
    const whole = qwen3()
    const folder = await writeFiles(await temporaryFolder(), {
      'text.gguf': 'hello, not a model',
      'cut.gguf': whole.subarray(0, whole.length - 10),
    })
    await expect(readGgufHeader(join(folder, 'text.gguf'))).rejects.toThrow(GgufError)
    await expect(readGgufHeader(join(folder, 'cut.gguf'))).rejects.toThrow('ends inside')
  })

  it('tells models, adapters and image encoders apart', async () => {
    const folder = await writeFiles(await temporaryFolder(), {
      'model.gguf': qwen3(),
      'lora.gguf': gguf({ 'general.type': 'adapter', 'general.architecture': 'qwen3' }),
      'mmproj.gguf': gguf({ 'general.type': 'mmproj', 'general.architecture': 'clip' }),
      'old.gguf': gguf({ 'general.architecture': 'llama' }),
    })
    const kind = async (name: string) => ggufKind(await readGgufHeader(join(folder, name)))
    expect(await kind('model.gguf')).toBe('model')
    expect(await kind('lora.gguf')).toBe('adapter')
    expect(await kind('mmproj.gguf')).toBe('projector')
    expect(await kind('old.gguf')).toBe('model')
  })

  it('names the quantization as people know it', async () => {
    const folder = await writeFiles(await temporaryFolder(), {
      'typed.gguf': gguf({ 'general.file_type': { u32: 15 } }),
      'untyped.gguf': gguf({}),
    })
    const typed = await readGgufHeader(join(folder, 'typed.gguf'))
    const untyped = await readGgufHeader(join(folder, 'untyped.gguf'))
    expect(ggufQuantization(typed, 'model.gguf')).toEqual({ name: 'Q4_K_M', bits: 4 })
    // The file name wins: it carries the name people chose, such as a dynamic quant.
    expect(ggufQuantization(typed, 'Qwen4-35B-A3B-UD-Q4_K_XL.gguf')).toEqual({
      name: 'UD-Q4_K_XL',
      bits: 4,
    })
    expect(ggufQuantization(untyped, 'gemma-3-4b-it-q8_0.gguf')).toEqual({ name: 'Q8_0', bits: 8 })
    expect(ggufQuantization(untyped, 'Model-BF16-00001-of-00002.gguf')).toEqual({
      name: 'BF16',
      bits: 16,
    })
    expect(ggufQuantization(untyped, 'Qwen4-model.gguf')).toBeNull()
  })

  it('knows the parts of a split model', () => {
    const split = splitName('Big-Q4_K_M-00002-of-00003.gguf')
    expect(split).toEqual({ stem: 'Big-Q4_K_M', part: 2, parts: 3 })
    expect(split && splitPartNames(split)).toEqual([
      'Big-Q4_K_M-00001-of-00003.gguf',
      'Big-Q4_K_M-00002-of-00003.gguf',
      'Big-Q4_K_M-00003-of-00003.gguf',
    ])
    expect(splitName('Small-Q8_0.gguf')).toBeNull()
    expect(ggufDisplayName('Big-Q4_K_M-00001-of-00003.gguf')).toBe('Big-Q4_K_M')
    expect(ggufDisplayName('Small-Q8_0.gguf')).toBe('Small-Q8_0')
  })
})

describe('inspecting a GGUF model', () => {
  it('describes a model from its header alone', async () => {
    const folder = await writeFiles(await temporaryFolder(), { 'Qwen3-0.6B-Q4_K_M.gguf': qwen3() })
    const model = await inspectModel(join(folder, 'Qwen3-0.6B-Q4_K_M.gguf'), HOST)
    expect(model).toMatchObject({
      name: 'Qwen3-0.6B-Q4_K_M',
      format: 'gguf',
      architecture: 'qwen3',
      quantization: { bits: 4, name: 'Q4_K_M' },
      contextWindow: 40_960,
      capabilities: { reasoning: { canDisable: true, efforts: [] }, tools: true, vision: false },
      memory: { fit: 'fits', limitBytes: 12e9 },
      issues: [],
    })
    expect(model.sampling.temperature).toBeCloseTo(0.6)
    expect(model.projectorPath).toBeUndefined()
  })

  it('finds the image encoder beside it, preferring full precision', async () => {
    const encoder = gguf({ 'general.type': 'mmproj', 'general.architecture': 'clip' })
    const folder = await writeFiles(await temporaryFolder(), {
      'model.gguf': qwen3(),
      'mmproj-Q8_0.gguf': encoder,
      'mmproj-F16.gguf': encoder,
      'mmproj-broken.gguf': 'not a header',
    })
    expect(await findProjector(join(folder, 'model.gguf'))).toBe(join(folder, 'mmproj-F16.gguf'))
    const model = await inspectModel(join(folder, 'model.gguf'), HOST)
    expect(model.capabilities.vision).toBe(true)
    expect(model.projectorPath).toBe(join(folder, 'mmproj-F16.gguf'))
  })

  it('adds up the parts of a split model, and says which part is missing', async () => {
    const folder = await writeFiles(await temporaryFolder(), {
      'Big-00001-of-00003.gguf': qwen3(),
      'Big-00002-of-00003.gguf': Buffer.alloc(1000),
    })
    const model = await inspectModel(join(folder, 'Big-00001-of-00003.gguf'), HOST)
    expect(model.name).toBe('Big')
    expect(model.issues[0]?.message).toContain('Big-00003-of-00003.gguf')

    await writeFiles(folder, { 'Big-00003-of-00003.gguf': Buffer.alloc(500) })
    const whole = await inspectModel(join(folder, 'Big-00001-of-00003.gguf'), HOST)
    expect(whole.issues).toEqual([])
    expect(whole.sizeBytes).toBe(qwen3().length + 1500)
    const second = await inspectModel(join(folder, 'Big-00002-of-00003.gguf'), HOST)
    expect(second.issues[0]?.hint).toContain('Big-00001-of-00003.gguf')
  })

  it('explains files that are not a model it can run', async () => {
    const folder = await writeFiles(await temporaryFolder(), {
      'lora.gguf': gguf({ 'general.type': 'adapter', 'general.architecture': 'qwen3' }),
      'mmproj.gguf': gguf({ 'general.type': 'mmproj', 'general.architecture': 'clip' }),
      'future.gguf': gguf({ 'general.architecture': 'qwen9' }),
      'text.gguf': 'hello',
    })
    const issue = async (name: string, host: Parameters<typeof inspectModel>[1] = HOST) =>
      (await inspectModel(join(folder, name), host)).issues[0]?.message
    expect(await issue('lora.gguf')).toContain('adapter')
    expect(await issue('mmproj.gguf')).toContain('image part')
    expect(await issue('future.gguf')).toContain('qwen9')
    expect(await issue('text.gguf')).toContain('not a GGUF model')
    // A Mac runs MLX: GGUF models are for the Windows version.
    expect(
      await issue('future.gguf', { memoryLimitBytes: null, supportedArchitectures: null }),
    ).toContain('do not run on a Mac')
  })

  it('weighs it against the graphics card, and the memory it can spill into', async () => {
    const folder = await writeFiles(await temporaryFolder(), { 'model.gguf': qwen3() })
    const size = qwen3().length
    const fitFor = async (host: Partial<typeof HOST> & { memoryIsSystem?: boolean }) =>
      (await inspectModel(join(folder, 'model.gguf'), { ...HOST, ...host })).memory?.fit
    expect(await fitFor({ memoryLimitBytes: size * 2 })).toBe('fits')
    expect(await fitFor({ memoryLimitBytes: size / 0.9 })).toBe('tight')
    expect(await fitFor({ memoryLimitBytes: size / 2, memorySpillBytes: size })).toBe('partial')
    expect(await fitFor({ memoryLimitBytes: size / 4, memorySpillBytes: size / 4 })).toBe(
      'too-large',
    )

    const tooLarge = await inspectModel(join(folder, 'model.gguf'), {
      ...HOST,
      memoryLimitBytes: size / 4,
      memorySpillBytes: 0,
      memoryIsSystem: true,
    })
    expect(tooLarge.issues[0]?.message).toContain("this computer's memory")
  })

  it('asks for a file, not a folder of GGUF files, and refuses MLX on Windows', async () => {
    const ggufFolder = await writeFiles(await temporaryFolder(), { 'model.gguf': qwen3() })
    expect((await inspectModel(ggufFolder, HOST)).issues[0]?.message).toContain('Open one of them')
    const mlxFolder = await writeFiles(await temporaryFolder(), {
      'config.json': { model_type: 'qwen3' },
      'model.safetensors': Buffer.from([8, 0, 0, 0, 0, 0, 0, 0, 123, 125, 32, 32, 32, 32, 32, 32]),
    })
    expect((await inspectModel(mlxFolder, HOST)).issues[0]?.message).toContain('runs only on a Mac')
  })
})

describe('a GGUF adapter', () => {
  it('fits a model of its architecture, and says so when it does not', async () => {
    const folder = await writeFiles(await temporaryFolder(), {
      'model.gguf': qwen3(),
      'style-lora.gguf': gguf(
        { 'general.type': 'adapter', 'adapter.type': 'lora', 'general.architecture': 'qwen3' },
        56,
      ),
      'other-lora.gguf': gguf({ 'general.type': 'adapter', 'general.architecture': 'llama' }),
      'not-adapter.gguf': qwen3(),
    })
    const model = await inspectModel(join(folder, 'model.gguf'), HOST)
    const fits = await inspectAdapter(join(folder, 'style-lora.gguf'), model)
    expect(fits).toMatchObject({ name: 'style-lora', kind: 'lora', targetCount: 28, issues: [] })
    const other = await inspectAdapter(join(folder, 'other-lora.gguf'), model)
    expect(other.issues[0]?.hint).toContain('llama')
    const notAdapter = await inspectAdapter(join(folder, 'not-adapter.gguf'), model)
    expect(notAdapter.issues[0]?.message).toContain('not a GGUF adapter')
  })
})
