/**
 * Describes an adapter folder and checks that it fits a base model.
 *
 * mlx-lm loads adapter weights with `strict=False`: tensors whose names match
 * nothing in the model are dropped without a word, so an adapter made for a
 * different model "loads" and changes nothing. The check here is what catches
 * that before the user starts chatting with the wrong model.
 */

import { stat } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { formatCount } from '@shared/format'
import { t } from '@shared/i18n'
import type { AdapterInfo, Issue, ModelInfo } from '@shared/types'
import { asNumber, asRecord, isDirectory, listFiles, readJsonFile } from '../files'
import { ggufKind, ggufString, readGgufHeader } from './gguf'
import { ggufDisplayName } from './inspect-gguf'
import { displayName } from './name'
import { readSafetensorsHeader, type TensorEntry } from './safetensors'

const ADAPTER_WEIGHTS = 'adapters.safetensors'
const ADAPTER_CONFIG = 'adapter_config.json'
const PEFT_WEIGHTS = 'adapter_model.safetensors'
const DEFAULT_GROUP_SIZE = 64
const LORA_SUFFIXES = ['.lora_a', '.lora_b'] as const

/** Input and output width of one weight matrix in the base model. */
interface LayerSize {
  inputs: number
  outputs: number
}

export async function inspectAdapter(
  adapterPath: string,
  model: Pick<ModelInfo, 'path' | 'name' | 'format' | 'architecture'>,
): Promise<AdapterInfo> {
  if (model.format === 'gguf') return inspectGgufAdapter(adapterPath, model)
  const info: AdapterInfo = {
    path: adapterPath,
    name: displayName(adapterPath),
    kind: null,
    rank: null,
    targetCount: 0,
    sizeBytes: 0,
    issues: [],
  }

  const files = (await isDirectory(adapterPath)) ? await listFiles(adapterPath) : []
  const weights = files.find((file) => file.name === ADAPTER_WEIGHTS)
  const hasConfig = files.some((file) => file.name === ADAPTER_CONFIG)
  if (!weights || !hasConfig) {
    info.issues.push(
      files.some((file) => file.name === PEFT_WEIGHTS)
        ? {
            level: 'error',
            message: t('adapter.issue.pytorch.message'),
            hint: t('adapter.issue.pytorch.hint'),
          }
        : {
            level: 'error',
            message: t('adapter.issue.notAnAdapter.message'),
            hint: t('adapter.issue.notAnAdapter.hint', {
              weights: ADAPTER_WEIGHTS,
              config: ADAPTER_CONFIG,
            }),
          },
    )
    return info
  }

  const config = asRecord(await readJsonFile(join(adapterPath, ADAPTER_CONFIG)))
  info.kind = typeof config.fine_tune_type === 'string' ? config.fine_tune_type : null
  info.rank = asNumber(asRecord(config.lora_parameters).rank)
  info.sizeBytes = weights.sizeBytes

  try {
    const adapterTensors = (await readSafetensorsHeader(weights.path)).tensors
    const layers = await readLayerSizes(model.path)
    const result = compareAdapter(adapterTensors, layers)
    info.targetCount = result.targetCount
    info.issues.push(...describeMismatch(result, model.name))
  } catch (error) {
    info.issues.push({
      level: 'error',
      message: t('adapter.issue.unreadable'),
      hint: error instanceof Error ? error.message : String(error),
    })
  }
  return info
}

export interface AdapterComparison {
  /** Weight matrices the adapter changes. */
  targetCount: number
  /** Of those, how many the base model does not have. */
  missingCount: number
  /** Of those, how many have a different width in the base model. */
  wrongSizeCount: number
}

/**
 * Matches each LoRA pair against the layer it targets. The width a layer
 * reads must appear in `lora_a` and the width it writes in `lora_b`; that
 * holds for every LoRA layer type in mlx-lm, whatever order it stores them in.
 */
export function compareAdapter(
  adapterTensors: ReadonlyMap<string, TensorEntry>,
  layers: ReadonlyMap<string, LayerSize>,
): AdapterComparison {
  const targets = new Map<string, { missing: boolean; wrongSize: boolean }>()
  for (const [name, tensor] of adapterTensors) {
    const suffix = LORA_SUFFIXES.find((candidate) => name.endsWith(candidate))
    if (!suffix) continue
    const layerName = canonicalName(name.slice(0, -suffix.length))
    const target = targets.get(layerName) ?? { missing: false, wrongSize: false }
    const layer = layers.get(layerName)
    if (!layer) {
      target.missing = true
    } else {
      const expected = suffix === '.lora_a' ? layer.inputs : layer.outputs
      if (!tensor.shape.includes(expected)) target.wrongSize = true
    }
    targets.set(layerName, target)
  }
  const results = [...targets.values()]
  return {
    targetCount: results.length,
    missingCount: results.filter((target) => target.missing).length,
    wrongSizeCount: results.filter((target) => target.wrongSize).length,
  }
}

function describeMismatch(result: AdapterComparison, modelName: string): Issue[] {
  if (result.missingCount > 0) {
    return [
      {
        level: 'error',
        message: t('adapter.issue.wrongModel.message', { model: modelName }),
        hint: t('adapter.issue.wrongModel.hint', {
          missing: formatCount(result.missingCount),
          total: formatCount(result.targetCount),
        }),
      },
    ]
  }
  if (result.wrongSizeCount > 0) {
    return [
      {
        level: 'error',
        message: t('adapter.issue.wrongSize.message', { model: modelName }),
        hint: t('adapter.issue.wrongSize.hint', {
          different: formatCount(result.wrongSizeCount),
          total: formatCount(result.targetCount),
        }),
      },
    ]
  }
  return []
}

/** The width of every weight matrix in a model, read from its shard headers. */
async function readLayerSizes(modelPath: string): Promise<Map<string, LayerSize>> {
  const quantization = asRecord(
    asRecord(await readJsonFile(join(modelPath, 'config.json'))).quantization,
  )
  const defaultGroupSize = asNumber(quantization.group_size) ?? DEFAULT_GROUP_SIZE
  const shards = (await listFiles(modelPath)).filter((file) => file.name.endsWith('.safetensors'))

  const layers = new Map<string, LayerSize>()
  for (const shard of shards) {
    const { tensors } = await readSafetensorsHeader(shard.path)
    for (const [name, weight] of tensors) {
      if (!name.endsWith('.weight') || weight.shape.length < 2) continue
      const layerName = name.slice(0, -'.weight'.length)
      const groupSize = asNumber(asRecord(quantization[layerName]).group_size) ?? defaultGroupSize
      const size = layerSize(weight, tensors.get(`${layerName}.scales`), groupSize)
      if (size) layers.set(canonicalName(layerName), size)
    }
  }
  return layers
}

/**
 * A quantized weight is packed, so its last dimension is not the input width.
 * The scales hold one value per group of inputs, which gives the width back.
 */
export function layerSize(
  weight: TensorEntry,
  scales: TensorEntry | undefined,
  groupSize: number,
): LayerSize | null {
  const outputs = weight.shape.at(-2)
  const packedInputs = weight.shape.at(-1)
  if (outputs === undefined || packedInputs === undefined) return null
  const groups = scales?.shape.at(-1)
  return { outputs, inputs: groups === undefined ? packedInputs : groups * groupSize }
}

/** mlx-vlm conversions prefix language-model tensors; adapters use mlx-lm's names. */
function canonicalName(name: string): string {
  return name.startsWith('language_model.') ? name.slice('language_model.'.length) : name
}

/**
 * A LoRA adapter for a GGUF model is itself a GGUF file, which names the
 * architecture it was made for. llama.cpp refuses one made for another
 * architecture when it loads; checking first says so before loading starts.
 */
async function inspectGgufAdapter(
  adapterPath: string,
  model: Pick<ModelInfo, 'name' | 'architecture'>,
): Promise<AdapterInfo> {
  const info: AdapterInfo = {
    path: adapterPath,
    name: ggufDisplayName(basename(adapterPath)),
    kind: null,
    rank: null,
    targetCount: 0,
    sizeBytes: 0,
    issues: [],
  }
  try {
    const header = await readGgufHeader(adapterPath)
    info.sizeBytes = (await stat(adapterPath)).size
    if (ggufKind(header) !== 'adapter') {
      info.issues.push({
        level: 'error',
        message: t('adapter.issue.notGgufAdapter.message'),
        hint: t('adapter.issue.notGgufAdapter.hint'),
      })
      return info
    }
    info.kind = ggufString(header, 'adapter.type') ?? 'lora'
    // Each weight matrix an adapter changes has two tensors, A and B.
    info.targetCount = Math.floor(header.tensorCount / 2)
    const architecture = ggufString(header, 'general.architecture')
    if (architecture && model.architecture && architecture !== model.architecture) {
      info.issues.push({
        level: 'error',
        message: t('adapter.issue.wrongModel.message', { model: model.name }),
        hint: t('adapter.issue.wrongArchitecture.hint', {
          adapter: architecture,
          model: model.architecture,
        }),
      })
    }
  } catch (error) {
    info.issues.push({
      level: 'error',
      message: t('adapter.issue.notGgufAdapter.message'),
      hint: error instanceof Error ? error.message : String(error),
    })
  }
  return info
}
