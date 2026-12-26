import { join } from 'node:path'
import { memoryFit } from '@shared/memory'
import { describe, expect, it } from 'vitest'
import { safetensors, temporaryFolder, tensorMap, writeFiles } from '../testing'
import { compareAdapter, inspectAdapter, layerSize } from './adapter'
import { type Host, inspectModel } from './inspect'
import { displayName } from './name'
import { parseHeader, readSafetensorsHeader } from './safetensors'
import {
  detectReasoning,
  detectTools,
  mlxReadsCalls,
  templateFromTokenizerConfig,
} from './template'

const HOST: Host = {
  memoryLimitBytes: 40_000_000_000,
  supportedArchitectures: new Set(['qwen3', 'qwen4_moe']),
}

type Tensors = Record<string, [dtype: string, shape: number[]]>

/** A 4-bit layer: 2048 outputs, 4096 inputs packed 8 to a word, one scale per 64 inputs. */
function layer(prefix: string): Tensors {
  return {
    [`${prefix}.weight`]: ['U32', [2048, 512]],
    [`${prefix}.scales`]: ['BF16', [2048, 64]],
    [`${prefix}.biases`]: ['BF16', [2048, 64]],
  }
}

async function mlxModel(files: Record<string, string | Buffer | object> = {}) {
  return writeFiles(await temporaryFolder(), {
    'config.json': {
      model_type: 'qwen3',
      max_position_embeddings: 40_960,
      quantization: { group_size: 64, bits: 4 },
    },
    'model.safetensors': safetensors(layer('model.layers.0.self_attn.o_proj')),
    'chat_template.jinja':
      '{% if enable_thinking %}<think>{% endif %}{% if tools %}<tool_call><arg_key>{% endif %}',
    'generation_config.json': { temperature: 0.6, top_p: 0.95 },
    ...files,
  })
}

describe('safetensors headers', () => {
  it('reads tensor names, types, shapes and metadata', async () => {
    const folder = await writeFiles(await temporaryFolder(), {
      'model.safetensors': safetensors({ 'a.weight': ['F32', [2, 3]] }, { format: 'mlx' }),
    })
    const header = await readSafetensorsHeader(join(folder, 'model.safetensors'))
    expect(header.metadata).toEqual({ format: 'mlx' })
    expect(header.tensors.get('a.weight')).toEqual({ dtype: 'F32', shape: [2, 3] })
  })

  it('rejects files that are not safetensors', async () => {
    const folder = await writeFiles(await temporaryFolder(), {
      short: 'abc',
      text: 'this is a plain text file, not a model',
    })
    await expect(readSafetensorsHeader(join(folder, 'short'))).rejects.toThrow('too short')
    await expect(readSafetensorsHeader(join(folder, 'text'))).rejects.toThrow('header')
    expect(() => parseHeader('[]')).toThrow('not an object')
  })
})

describe('chat template detection', () => {
  it('finds the thinking switch and effort levels of Qwen4', () => {
    const template = `
      {%- set enable_thinking = enable_thinking | default(none) -%}
      {%- if reasoning_effort is not none and reasoning_effort not in ('xhigh', 'high', 'low', 'off') -%}
      {%- if reasoning_effort == 'off' -%}`
    expect(detectReasoning(template)).toEqual({
      canDisable: true,
      efforts: ['low', 'high', 'xhigh'],
    })
  })

  it('handles a switch without levels, and levels without a switch', () => {
    expect(detectReasoning('{% if enable_thinking %}')).toEqual({ canDisable: true, efforts: [] })
    expect(
      detectReasoning('{% if reasoning_effort == "low" or reasoning_effort == "high" %}'),
    ).toEqual({
      canDisable: false,
      efforts: ['low', 'high'],
    })
  })

  it('falls back to common levels when a template names none', () => {
    expect(detectReasoning('Reasoning: {{ reasoning_effort }}')).toEqual({
      canDisable: false,
      efforts: ['low', 'medium', 'high'],
    })
  })

  it('treats an "off" level as a way to stop thinking', () => {
    expect(detectReasoning("{% if reasoning_effort in ['off', 'high'] %}")).toEqual({
      canDisable: true,
      efforts: ['high'],
    })
  })

  it('reports nothing for a template with no thinking controls', () => {
    expect(detectReasoning('{{ messages }}')).toBeNull()
    expect(detectTools('{% if tools %}')).toBe(true)
    expect(detectTools('{{ messages }}')).toBe(false)
  })

  it.each([
    ['Qwen4', "{{ '<tool_call>\\n<function=' + tool_call.name + '>\\n' }}"],
    ['Qwen3', `{{ '<tool_call>\\n{"name": "' + tool_call.name + '"' }}`],
    ['Gemma 4', "{{ '<|tool_call>call:' + name }}{{ '<tool_call|>' }}"],
    ['GLM', "{{ '<tool_call>' + name + '<arg_key>' }}"],
    ['Mistral', "{{ '[TOOL_CALLS]' + name }}"],
    ['Muse', '<atem:function_calls>'],
    ['LFM2', '{% if tools %}List of tools: ['],
    ['Inkling 2', "{{ '<|content_invoke_tool_json|>' }}"],
    ['gpt-oss', "{{ '<|channel|>commentary json<|message|>' + arguments + '<|call|>' }}"],
  ])("knows that the Mac's engine reads the tool calls of %s", (_name, template) => {
    expect(mlxReadsCalls(template)).toBe(true)
  })

  it.each([
    [
      'Llama 3.1',
      `{{- '{"name": "' + tool_call.name + '", ' }}{{- '"parameters": ' }}{{- '<|python_tag|>' }}`,
    ],
    ['Phi-4 mini', "{{ '<|tool|>' + message['tools'] + '<|/tool|>' }}"],
    ['Command R7B', '<|START_ACTION|>[{"tool_call_id": "0", "tool_name": tool_call.name}]'],
  ])('knows that it does not read those of %s', (_name, template) => {
    expect(mlxReadsCalls(template)).toBe(false)
  })

  it('reads the template from tokenizer_config.json in both of its forms', () => {
    expect(templateFromTokenizerConfig({ chat_template: 'plain' })).toBe('plain')
    expect(
      templateFromTokenizerConfig({
        chat_template: [
          { name: 'tool_use', template: 'tools' },
          { name: 'default', template: 'main' },
        ],
      }),
    ).toBe('main')
    expect(templateFromTokenizerConfig({})).toBeNull()
  })
})

describe('inspectModel', () => {
  describe('Memory Saver', () => {
    const saver: Host = { ...HOST, memorySaverArchitectures: new Set(['qwen3', 'qwen4_moe']) }
    /** Experts in two files, and `restGB` of other weights. */
    const mixture = (restGB: number, experts = 'mlp.switch_mlp', expertsGB = 40) =>
      mlxModel({
        'model.safetensors': safetensors({
          [`model.layers.0.${experts}.up_proj.weight`]: ['U32', [100, 1000, expertsGB * 1250]],
          'model.layers.0.mlp.shared_expert.up_proj.weight': ['U8', [restGB * 1e9]],
          // Read only when a message has an image.
          'vision_tower.patch_embed.weight': ['BF16', [5e9]],
        }),
        'model-2.safetensors': safetensors({
          [`model.layers.1.${experts}.up_proj.weight`]: ['U32', [100, 1000, expertsGB * 1250]],
        }),
      })

    it('offers the presets that hold what a mixture of experts keeps in memory', async () => {
      const presets = async (folder: string, host = saver) =>
        (await inspectModel(folder, host)).memorySaverPresets

      expect(await presets(await mixture(1))).toEqual([15, 10, 5])
      expect(await presets(await mixture(1, 'experts.switch_glu'))).toEqual([15, 10, 5])
      expect(await presets(await mixture(1, 'mlp.experts'))).toEqual([15, 10, 5])
      expect(await presets(await mixture(4))).toEqual([15, 10])
      expect(await presets(await mixture(9))).toEqual([15])
      expect(await presets(await mixture(14))).toBeUndefined()
      // A dense model is told apart from one whose engine cannot help.
      expect(await presets(await mlxModel())).toEqual([])
      expect(await presets(await mixture(1), HOST)).toBeUndefined()
      expect((await inspectModel(await mixture(1), saver)).memorySaverDraftBytes).toBeUndefined()
    })

    it('offers 15 GB where it saves memory and the Mac has that much for a model', async () => {
      const presets = async (folder: string, memoryLimitBytes: number | null) =>
        (await inspectModel(folder, { ...saver, memoryLimitBytes })).memorySaverPresets

      const large = await mixture(1)
      expect(await presets(large, 12e9)).toEqual([10, 5])
      expect(await presets(large, 15e9)).toEqual([15, 10, 5])
      expect(await presets(large, null)).toEqual([15, 10, 5])
      // Fully loaded, these take 14.5 and 15.5 GB with their working memory.
      expect(await presets(await mixture(1, undefined, 12), 40e9)).toEqual([10, 5])
      expect(await presets(await mixture(1, undefined, 13), 40e9)).toEqual([15, 10, 5])
      expect(await presets(await mixture(9), 12e9)).toBeUndefined()
    })

    it('knows the size of the draft for a model of the shape it was made for', async () => {
      const draft = async (layers: number) => {
        const folder = await mixture(1)
        await writeFiles(folder, {
          'config.json': {
            model_type: 'qwen3_5_moe',
            num_hidden_layers: layers,
            hidden_size: 2048,
            vocab_size: 248320,
          },
        })
        const host = { ...saver, memorySaverArchitectures: new Set(['qwen3_5_moe']) }
        const model = await inspectModel(folder, host)
        expect(model.memorySaverPresets).toEqual([15, 10, 5])
        expect(model.memorySaverImagesNeedMore).toBeUndefined()
        return model.memorySaverDraftBytes
      }
      expect(await draft(40)).toBe(1_052_514_747)
      expect(await draft(48)).toBeUndefined()
    })

    it('offers them for Qwen4 in the format its draft model was made for', async () => {
      const config = {
        model_type: 'qwen4_moe',
        quantization: { bits: 4, group_size: 64 },
        text_config: {
          hidden_size: 2048,
          num_hidden_layers: 40,
          num_experts: 256,
          num_experts_per_tok: 8,
          vocab_size: 248320,
        },
      }
      const folder = await mlxModel({ 'config.json': config })
      const model = await inspectModel(folder, saver)
      expect(model.memorySaverPresets).toEqual([15, 10, 5])
      expect(model.memorySaverDraftBytes).toBe(790_328_424)
      expect(model.memorySaverImagesNeedMore).toBe(true)
      const small = await inspectModel(folder, { ...saver, memoryLimitBytes: 12e9 })
      expect(small.memorySaverPresets).toEqual([10, 5])
      expect((await inspectModel(folder, HOST)).memorySaverPresets).toBeUndefined()
      await writeFiles(folder, {
        'config.json': { ...config, quantization: { bits: 8, group_size: 64 } },
      })
      expect((await inspectModel(folder, saver)).memorySaverPresets).toBeUndefined()
    })
  })

  it('describes an MLX model', async () => {
    const folder = await mlxModel()
    const model = await inspectModel(folder, HOST)
    expect(model).toMatchObject({
      format: 'mlx',
      layout: 'mlx-lm',
      architecture: 'qwen3',
      quantization: { bits: 4, otherBits: [] },
      contextWindow: 40_960,
      capabilities: { reasoning: { canDisable: true, efforts: [] }, tools: true, vision: false },
      sampling: { temperature: 0.6, topP: 0.95 },
      memory: { fit: 'fits' },
      issues: [],
    })
    expect(model.sizeBytes).toBeGreaterThan(0)
  })

  it('recognises the mlx-vlm layout, image input and mixed precision', async () => {
    const folder = await mlxModel({
      'config.json': {
        model_type: 'qwen4_moe',
        vision_config: {},
        text_config: { max_position_embeddings: 1_048_576 },
        quantization: {
          group_size: 64,
          bits: 4,
          'language_model.model.layers.5.self_attn.o_proj': { group_size: 64, bits: 8 },
        },
      },
      'model.safetensors': safetensors(layer('language_model.model.layers.5.self_attn.o_proj')),
    })
    const model = await inspectModel(folder, {
      ...HOST,
      imageArchitectures: new Set(['qwen4_moe']),
    })
    expect(model.layout).toBe('mlx-vlm')
    expect(model.quantization).toEqual({ bits: 4, otherBits: [8] })
    expect(model.contextWindow).toBe(1_048_576)
    expect(model.capabilities.vision).toBe(true)
    // An image encoder counts only when an installed engine can run it.
    expect((await inspectModel(folder, HOST)).capabilities.vision).toBe(false)
  })

  it('names a Hugging Face cache snapshot after its repository', () => {
    expect(displayName('/hub/models--mlx-community--Qwen3-0.6B-4bit/snapshots/73e3e38d')).toBe(
      'mlx-community/Qwen3-0.6B-4bit',
    )
    expect(displayName('/Users/me/models/Qwen4-35B-A3B-4bit')).toBe('Qwen4-35B-A3B-4bit')
  })

  it('blocks an architecture the engine has no code for', async () => {
    const folder = await mlxModel({ 'config.json': { model_type: 'brand_new_arch' } })
    const { issues } = await inspectModel(folder, HOST)
    expect(issues).toEqual([
      expect.objectContaining({
        level: 'error',
        message: expect.stringContaining('brand_new_arch'),
      }),
    ])
  })

  it('lets an architecture through whose engine installs when the model first loads', async () => {
    const folder = await mlxModel({ 'config.json': { model_type: 'inkling2_loop' } })
    const host = { ...HOST, installableArchitectures: new Set(['inkling2_loop']) }
    const model = await inspectModel(folder, host)
    expect(model.issues).toEqual([])
    expect(model.needsEngineSetup).toBe(true)
    expect((await inspectModel(folder, HOST)).needsEngineSetup).toBe(false)
  })

  it('does not judge architectures before an engine is installed', async () => {
    const folder = await mlxModel({ 'config.json': { model_type: 'brand_new_arch' } })
    const host = { memoryLimitBytes: null, supportedArchitectures: null }
    expect((await inspectModel(folder, host)).issues).toEqual([])
  })

  it('explains folders that are not MLX models', async () => {
    const pytorch = await mlxModel({
      'model.safetensors': safetensors({ 'a.weight': ['F32', [2, 2]] }, { format: 'pt' }),
    })
    const gguf = await writeFiles(await temporaryFolder(), { 'model.Q4_K_M.gguf': 'GGUF' })
    const empty = await temporaryFolder()

    expect((await inspectModel(pytorch, HOST)).issues[0]?.message).toContain('PyTorch')
    expect(await inspectModel(gguf, HOST)).toMatchObject({ format: 'gguf' })
    expect((await inspectModel(gguf, HOST)).issues[0]?.message).toContain('GGUF')
    expect((await inspectModel(empty, HOST)).issues[0]?.message).toContain('no model weights')
    const file = join(await writeFiles(await temporaryFolder(), { 'notes.txt': 'x' }), 'notes.txt')
    expect((await inspectModel(file, HOST)).issues[0]?.message).toContain('not a folder')
  })

  it('says when a model is no longer there, be it a folder or a GGUF file', async () => {
    const empty = await temporaryFolder()
    for (const name of ['missing', 'missing.gguf']) {
      const model = await inspectModel(join(empty, name), HOST)
      expect(model.missing).toBe(true)
      expect(model.issues.map((issue) => issue.message)).toEqual(['This model is no longer there.'])
    }
    expect((await inspectModel(empty, HOST)).missing).toBeUndefined()
  })

  it('points an adapter folder to where it belongs', async () => {
    const adapter = await writeFiles(await temporaryFolder(), {
      'adapter_config.json': { fine_tune_type: 'lora' },
      'adapters.safetensors': safetensors({}),
    })
    const { issues } = await inspectModel(adapter, HOST)
    expect(issues).toEqual([
      expect.objectContaining({
        level: 'error',
        message: 'This folder is an adapter, not a model.',
      }),
    ])
  })

  it('warns when a model is close to, or over, the memory limit', async () => {
    expect(memoryFit(32e9, 40e9)).toEqual({ fit: 'fits', limitBytes: 40e9 })
    expect(memoryFit(37e9, 40e9)?.fit).toBe('tight')
    expect(memoryFit(48e9, 40e9)?.fit).toBe('too-large')
    expect(memoryFit(32e9, null)).toBeNull()

    const folder = await mlxModel()
    const { sizeBytes } = await inspectModel(folder, HOST)
    const tight = await inspectModel(folder, { ...HOST, memoryLimitBytes: sizeBytes / 0.9 })
    expect(tight.issues).toEqual([expect.objectContaining({ level: 'warning' })])
  })
})

describe('adapters', () => {
  const baseLayers = new Map([
    ['model.layers.0.self_attn.o_proj', { inputs: 4096, outputs: 2048 }],
    ['model.layers.0.mlp.switch_mlp.down_proj', { inputs: 512, outputs: 2048 }],
  ])

  it('recovers the true width of a packed, quantized layer', () => {
    expect(
      layerSize({ dtype: 'U32', shape: [2048, 512] }, { dtype: 'BF16', shape: [2048, 64] }, 64),
    ).toEqual({ inputs: 4096, outputs: 2048 })
    expect(layerSize({ dtype: 'F16', shape: [2048, 4096] }, undefined, 64)).toEqual({
      inputs: 4096,
      outputs: 2048,
    })
    // Expert layers carry one matrix per expert.
    expect(
      layerSize(
        { dtype: 'U32', shape: [256, 2048, 64] },
        { dtype: 'BF16', shape: [256, 2048, 8] },
        64,
      ),
    ).toEqual({ inputs: 512, outputs: 2048 })
  })

  it('accepts an adapter whose layers exist at the right size', () => {
    const adapter = tensorMap({
      'model.layers.0.self_attn.o_proj.lora_a': ['F32', [4096, 4]],
      'model.layers.0.self_attn.o_proj.lora_b': ['F32', [4, 2048]],
      'model.layers.0.mlp.switch_mlp.down_proj.lora_a': ['F32', [256, 4, 512]],
      'model.layers.0.mlp.switch_mlp.down_proj.lora_b': ['F32', [256, 2048, 4]],
    })
    expect(compareAdapter(adapter, baseLayers)).toEqual({
      targetCount: 2,
      missingCount: 0,
      wrongSizeCount: 0,
    })
  })

  it('catches an adapter made for another model', () => {
    const otherLayers = tensorMap({
      'model.layers.9.attention.out.lora_a': ['F32', [4096, 4]],
      'model.layers.9.attention.out.lora_b': ['F32', [4, 2048]],
    })
    const otherSize = tensorMap({
      'model.layers.0.self_attn.o_proj.lora_a': ['F32', [1024, 4]],
      'model.layers.0.self_attn.o_proj.lora_b': ['F32', [4, 1024]],
    })
    expect(compareAdapter(otherLayers, baseLayers)).toMatchObject({ missingCount: 1 })
    expect(compareAdapter(otherSize, baseLayers)).toMatchObject({ wrongSizeCount: 1 })
  })

  async function adapterFolder(layerName: string, inputs = 4096) {
    return writeFiles(await temporaryFolder(), {
      'adapter_config.json': { fine_tune_type: 'lora', lora_parameters: { rank: 4 } },
      'adapters.safetensors': safetensors({
        [`${layerName}.lora_a`]: ['F32', [inputs, 4]],
        [`${layerName}.lora_b`]: ['F32', [4, 2048]],
      }),
    })
  }

  it('checks an adapter folder against a model in either layout', async () => {
    const adapter = await adapterFolder('model.layers.0.self_attn.o_proj')
    for (const prefix of ['model', 'language_model.model']) {
      const model = await mlxModel({
        'model.safetensors': safetensors(layer(`${prefix}.layers.0.self_attn.o_proj`)),
      })
      const info = await inspectAdapter(adapter, {
        path: model,
        name: 'base',
        format: 'mlx',
        architecture: 'qwen3',
      })
      expect(info).toMatchObject({ kind: 'lora', rank: 4, targetCount: 1, issues: [] })
    }
  })

  it('refuses an adapter that would silently change nothing', async () => {
    const model = await mlxModel()
    const wrongModel = await adapterFolder('model.layers.7.other_proj')
    const wrongSize = await adapterFolder('model.layers.0.self_attn.o_proj', 1024)

    const missing = await inspectAdapter(wrongModel, {
      path: model,
      name: 'base',
      format: 'mlx',
      architecture: 'qwen3',
    })
    expect(missing.issues[0]).toMatchObject({ level: 'error' })
    expect(missing.issues[0]?.message).toContain('different model')
    const resized = await inspectAdapter(wrongSize, {
      path: model,
      name: 'base',
      format: 'mlx',
      architecture: 'qwen3',
    })
    expect(resized.issues[0]?.message).toContain('does not fit')
  })

  it('explains folders that are not MLX adapters', async () => {
    const model = await mlxModel()
    const peft = await writeFiles(await temporaryFolder(), {
      'adapter_config.json': { peft_type: 'LORA' },
      'adapter_model.safetensors': safetensors({}),
    })
    const base = { path: model, name: 'base', format: 'mlx' as const, architecture: 'qwen3' }
    expect((await inspectAdapter(peft, base)).issues[0]?.message).toContain('PEFT')
    expect((await inspectAdapter(model, base)).issues[0]?.message).toContain('not an MLX adapter')
  })
})
