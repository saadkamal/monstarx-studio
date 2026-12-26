/**
 * Describes a model folder without loading it: architecture, layout,
 * quantization, size, what the chat template supports, and anything that
 * would stop it from running here.
 */

import { join } from 'node:path'
import { t } from '@shared/i18n'
import { memoryFit } from '@shared/memory'
import type {
  Issue,
  MemorySaverPreset,
  MlxLayout,
  ModelCapabilities,
  ModelFormat,
  ModelInfo,
  Quantization,
} from '@shared/types'
import {
  asNumber,
  asRecord,
  type FolderEntry,
  isDirectory,
  listFiles,
  pathExists,
  readJsonFile,
  readTextFile,
} from '../files'
import { draftBytes } from './drafts'
import { presetsWithRoom, saverPresets } from './experts'
import { inspectGgufModel, isGgufFile } from './inspect-gguf'
import { describeMemory } from './memory'
import { displayName } from './name'
import { readSafetensorsHeader } from './safetensors'
import {
  detectReasoning,
  detectTools,
  mlxReadsCalls,
  templateFromTokenizerConfig,
} from './template'

/** What inspection needs to know about this computer and its engines. */
export interface Host {
  /** Architectures whose engine can keep experts on the SSD. */
  memorySaverArchitectures?: ReadonlySet<string>
  /** The model formats the engine here runs. MLX alone when not given. */
  formats?: ReadonlySet<ModelFormat>
  /** GPU memory a model can use, or null when unknown. */
  memoryLimitBytes: number | null
  /** System memory a model can also spill into, more slowly, beside a graphics card (llama.cpp). */
  memorySpillBytes?: number
  /** The limit is system memory: llama.cpp runs on the processor, with no graphics card. */
  memoryIsSystem?: boolean
  /** Architectures the installed engines can run, or null when no engine is installed. */
  supportedArchitectures: ReadonlySet<string> | null
  /** Architectures whose engine version is installed the first time such a model loads. */
  installableArchitectures?: ReadonlySet<string>
  /** Architectures whose models the installed engines can show images, or null when unknown. */
  imageArchitectures?: ReadonlySet<string> | null
}

/** A context length above this is a placeholder, not a real limit. */
const MAX_SANE_CONTEXT = 100_000_000

export async function inspectModel(modelPath: string, host: Host): Promise<ModelInfo> {
  const missing = !(await pathExists(modelPath))
  if (!missing && isGgufFile(modelPath) && !(await isDirectory(modelPath))) {
    return inspectGgufModel(modelPath, host)
  }
  const runsMlx = host.formats?.has('mlx') ?? true
  const info: ModelInfo = {
    path: modelPath,
    name: displayName(modelPath),
    format: 'unknown',
    layout: null,
    architecture: null,
    quantization: null,
    sizeBytes: 0,
    contextWindow: null,
    capabilities: { reasoning: null, tools: false, vision: false },
    sampling: { temperature: null, topP: null },
    memory: null,
    needsEngineSetup: false,
    issues: [],
  }

  if (missing) {
    info.missing = true
    info.issues.push({
      level: 'error',
      message: t('model.issue.missing.message'),
      hint: t('model.issue.missing.hint'),
    })
    return info
  }

  if (!(await isDirectory(modelPath))) {
    info.issues.push(
      runsMlx
        ? {
            level: 'error',
            message: t('model.issue.notAFolder.message'),
            hint: t('model.issue.notAFolder.hint'),
          }
        : {
            level: 'error',
            message: t('model.issue.notGguf.message'),
            hint: t('model.issue.chooseGguf.hint'),
          },
    )
    return info
  }

  const files = await listFiles(modelPath)
  if (files.some((file) => file.name === 'adapters.safetensors')) {
    info.issues.push({
      level: 'error',
      message: t('model.issue.isAdapter.message'),
      hint: t('model.issue.isAdapter.hint', { button: t('modelReview.addAdapter') }),
    })
    return info
  }
  const safetensors = files.filter((file) => file.name.endsWith('.safetensors'))
  const gguf = files.filter((file) => file.name.endsWith('.gguf'))
  const config = asRecord(await readJsonFile(join(modelPath, 'config.json')))
  const textConfig = asRecord(config.text_config)

  info.sizeBytes = sum(safetensors.length > 0 ? safetensors : gguf)
  info.architecture = typeof config.model_type === 'string' ? config.model_type : null
  info.quantization = readQuantization(config.quantization)
  info.contextWindow = readContextWindow(config, textConfig)
  info.capabilities = await readCapabilities(modelPath, config, host)
  info.sampling = await readSampling(modelPath)

  const weights = await classifyWeights(safetensors, gguf)
  info.format = weights.format
  info.layout = weights.layout
  info.issues.push(...weights.issues)

  if (info.format === 'gguf' && host.formats?.has('gguf')) {
    // A folder of GGUF files: llama.cpp runs one file, so that is what to choose.
    info.issues = [
      {
        level: 'error',
        message: t('model.issue.ggufFolder.message'),
        hint: t('model.issue.chooseGguf.hint'),
      },
    ]
  }
  if (info.format === 'mlx' && !runsMlx) {
    info.issues.push({
      level: 'error',
      message: t('model.issue.mlxNeedsMac.message'),
      hint: t('model.issue.mlxNeedsMac.hint'),
    })
    return info
  }
  if (info.format === 'mlx') {
    if (Object.keys(config).length === 0) {
      info.issues.push({
        level: 'error',
        message: t('model.issue.noConfig.message'),
        hint: t('model.issue.noConfig.hint'),
      })
    } else if (
      info.architecture &&
      host.supportedArchitectures &&
      !host.supportedArchitectures.has(info.architecture)
    ) {
      if (host.installableArchitectures?.has(info.architecture)) {
        // Another engine version runs it; it is installed when the model first loads.
        info.needsEngineSetup = true
      } else {
        info.issues.push({
          level: 'error',
          message: t('model.issue.unsupportedArchitecture.message', {
            architecture: info.architecture,
          }),
          hint: t('model.issue.unsupportedArchitecture.hint'),
        })
      }
    }
    if (info.architecture && host.memorySaverArchitectures?.has(info.architecture)) {
      const presets = await readSaverPresets(
        info.architecture,
        config,
        safetensors,
        host.memoryLimitBytes,
      )
      if (presets) info.memorySaverPresets = presets
      if (presets?.length) {
        info.memorySaverDraftBytes = draftBytes(info.architecture, config)
        info.memorySaverImagesNeedMore = QWEN4.has(info.architecture) || undefined
      }
    }
    info.memory = memoryFit(info.sizeBytes, host.memoryLimitBytes)
    const memoryIssue = describeMemory(info.memory, info.sizeBytes, host)
    if (memoryIssue)
      info.issues.push(
        info.memorySaverPresets?.length ? { ...memoryIssue, fullMemory: true } : memoryIssue,
      )
  }
  return info
}

async function readSaverPresets(
  architecture: string,
  config: Record<string, unknown>,
  safetensors: FolderEntry[],
  limitBytes: number | null,
): Promise<MemorySaverPreset[] | null> {
  // A model that brings its own code does not have to use mlx-lm's expert layers.
  if (config.model_file) return null
  if (QWEN4.has(architecture)) {
    return runsQwen4Saver(config) ? presetsWithRoom(0, QWEN4_BYTES, limitBytes) : null
  }
  try {
    const headers = await Promise.all(safetensors.map((file) => readSafetensorsHeader(file.path)))
    return saverPresets(
      headers.map((header) => header.tensors),
      limitBytes,
    )
  } catch {
    return null // Loading the model reports the file that cannot be read.
  }
}

const QWEN4: ReadonlySet<string> = new Set(['qwen4_exp', 'qwen4_moe'])
/** The weights of the one Qwen4 model that Memory Saver runs. */
const QWEN4_BYTES = 32e9

/**
 * Qwen4 also keeps large lookup tables outside its experts. The engine reads
 * those from the SSD for the 35B-A3B model in the format its draft model was made for.
 */
function runsQwen4Saver(config: Record<string, unknown>): boolean {
  const text = asRecord(config.text_config)
  const quantization = asRecord(config.quantization)
  return (
    quantization.bits === 4 &&
    quantization.group_size === 64 &&
    (quantization.mode ?? 'affine') === 'affine' &&
    text.hidden_size === 2048 &&
    text.num_hidden_layers === 40 &&
    text.num_experts === 256 &&
    text.num_experts_per_tok === 8 &&
    text.vocab_size === 248320
  )
}

async function classifyWeights(
  safetensors: FolderEntry[],
  gguf: FolderEntry[],
): Promise<{ format: ModelFormat; layout: MlxLayout | null; issues: Issue[] }> {
  const first = safetensors[0]
  if (!first) {
    if (gguf.length > 0) {
      return {
        format: 'gguf',
        layout: null,
        issues: [
          {
            level: 'error',
            message: t('model.issue.gguf.message'),
            hint: t('model.issue.gguf.hint'),
          },
        ],
      }
    }
    return {
      format: 'unknown',
      layout: null,
      issues: [
        {
          level: 'error',
          message: t('model.issue.noWeights.message'),
          hint: t('model.issue.noWeights.hint'),
        },
      ],
    }
  }

  try {
    const header = await readSafetensorsHeader(first.path)
    // PyTorch exports carry `format: "pt"`; MLX conversions carry "mlx" or nothing.
    if (header.metadata.format === 'pt') {
      return {
        format: 'unknown',
        layout: null,
        issues: [
          {
            level: 'error',
            message: t('model.issue.pytorch.message'),
            hint: t('model.issue.pytorch.hint'),
          },
        ],
      }
    }
    const names = [...header.tensors.keys()]
    const layout = names.some((name) => name.startsWith('language_model.')) ? 'mlx-vlm' : 'mlx-lm'
    return { format: 'mlx', layout, issues: [] }
  } catch (error) {
    return {
      format: 'unknown',
      layout: null,
      issues: [
        {
          level: 'error',
          message: t('model.issue.unreadableWeights.message', { file: first.name }),
          hint: t('model.issue.unreadableWeights.hint', { reason: errorText(error) }),
        },
      ],
    }
  }
}

/**
 * MLX stores the default bit width at the top of `quantization` and, for
 * mixed-precision builds, one entry per layer that differs.
 */
function readQuantization(value: unknown): Quantization | null {
  const quantization = asRecord(value)
  const bits = asNumber(quantization.bits)
  if (bits === null) return null
  const otherBits = new Set<number>()
  for (const entry of Object.values(quantization)) {
    const layerBits = asNumber(asRecord(entry).bits)
    if (layerBits !== null && layerBits !== bits) otherBits.add(layerBits)
  }
  return { bits, otherBits: [...otherBits].sort((a, b) => a - b) }
}

function readContextWindow(
  config: Record<string, unknown>,
  textConfig: Record<string, unknown>,
): number | null {
  // Most models name it max_position_embeddings; some, such as Inkling 2, model_max_length.
  const length =
    asNumber(config.max_position_embeddings) ??
    asNumber(textConfig.max_position_embeddings) ??
    asNumber(config.model_max_length) ??
    asNumber(textConfig.model_max_length)
  return length !== null && length > 0 && length < MAX_SANE_CONTEXT ? length : null
}

async function readCapabilities(
  modelPath: string,
  config: Record<string, unknown>,
  host: Host,
): Promise<ModelCapabilities> {
  const template =
    (await readTextFile(join(modelPath, 'chat_template.jinja'))) ??
    templateFromTokenizerConfig(await readJsonFile(join(modelPath, 'tokenizer_config.json'))) ??
    ''
  return {
    reasoning: detectReasoning(template),
    tools: detectTools(template) && mlxReadsCalls(template),
    // A model converted without its image encoder has no vision_config.
    vision:
      'vision_config' in config &&
      typeof config.model_type === 'string' &&
      (host.imageArchitectures?.has(config.model_type) ?? false),
  }
}

async function readSampling(modelPath: string): Promise<ModelInfo['sampling']> {
  const generation = asRecord(await readJsonFile(join(modelPath, 'generation_config.json')))
  return { temperature: asNumber(generation.temperature), topP: asNumber(generation.top_p) }
}

function sum(files: FolderEntry[]): number {
  return files.reduce((total, file) => total + file.sizeBytes, 0)
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}
