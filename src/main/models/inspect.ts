/**
 * Describes a model folder without loading it: architecture, layout,
 * quantization, size, what the chat template supports, and anything that
 * would stop it from running here.
 */

import { join } from 'node:path'
import { formatBytes } from '@shared/format'
import type {
  Issue,
  MemoryFit,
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
  readJsonFile,
  readTextFile,
} from '../files'
import { displayName } from './name'
import { readSafetensorsHeader } from './safetensors'
import { detectReasoning, detectTools, templateFromTokenizerConfig } from './template'

/** What inspection needs to know about this computer and its engine. */
export interface Host {
  /** GPU memory a model can use, or null when unknown. */
  memoryLimitBytes: number | null
  /** Architectures the installed engine can run, or null when no engine is installed. */
  supportedArchitectures: ReadonlySet<string> | null
}

/** Above this share of GPU memory a model leaves too little room for a conversation. */
const TIGHT_FIT = 0.85
/** A context length above this is a placeholder, not a real limit. */
const MAX_SANE_CONTEXT = 100_000_000

export async function inspectModel(modelPath: string, host: Host): Promise<ModelInfo> {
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
    issues: [],
  }

  if (!(await isDirectory(modelPath))) {
    info.issues.push({
      level: 'error',
      message: 'This is not a folder.',
      hint: 'Choose the folder that holds the model files.',
    })
    return info
  }

  const files = await listFiles(modelPath)
  if (files.some((file) => file.name === 'adapters.safetensors')) {
    info.issues.push({
      level: 'error',
      message: 'This folder is an adapter, not a model.',
      hint: 'Choose the model it was made for, then add this folder with "Add adapter".',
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
  info.capabilities = await readCapabilities(modelPath, config)
  info.sampling = await readSampling(modelPath)

  const weights = await classifyWeights(safetensors, gguf)
  info.format = weights.format
  info.layout = weights.layout
  info.issues.push(...weights.issues)

  if (info.format === 'mlx') {
    if (Object.keys(config).length === 0) {
      info.issues.push({
        level: 'error',
        message: 'This folder has no readable config.json.',
        hint: 'A model folder needs config.json next to its weight files.',
      })
    } else if (
      info.architecture &&
      host.supportedArchitectures &&
      !host.supportedArchitectures.has(info.architecture)
    ) {
      info.issues.push({
        level: 'error',
        message: `The installed engine cannot run the "${info.architecture}" architecture yet.`,
        hint: 'A newer engine may support it. Check for an update in Settings.',
      })
    }
    info.memory = memoryFit(info.sizeBytes, host.memoryLimitBytes)
    const memoryIssue = describeMemory(info.memory, info.sizeBytes)
    if (memoryIssue) info.issues.push(memoryIssue)
  }
  return info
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
            message: 'GGUF models are not supported yet.',
            hint: 'Support for GGUF through llama.cpp is planned. For now, choose an MLX model.',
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
          message: 'This folder has no model weights.',
          hint: 'Choose a folder that contains .safetensors files and a config.json.',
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
            message: 'This is a PyTorch model, not an MLX conversion.',
            hint: 'Convert it with mlx_lm.convert, or download an MLX version of the model.',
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
          message: `${first.name} could not be read.`,
          hint: `${errorText(error)} The download may be incomplete.`,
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
  const length =
    asNumber(config.max_position_embeddings) ?? asNumber(textConfig.max_position_embeddings)
  return length !== null && length > 0 && length < MAX_SANE_CONTEXT ? length : null
}

async function readCapabilities(
  modelPath: string,
  config: Record<string, unknown>,
): Promise<ModelCapabilities> {
  const template =
    (await readTextFile(join(modelPath, 'chat_template.jinja'))) ??
    templateFromTokenizerConfig(await readJsonFile(join(modelPath, 'tokenizer_config.json'))) ??
    ''
  return {
    reasoning: detectReasoning(template),
    tools: detectTools(template),
    vision: 'vision_config' in config,
  }
}

async function readSampling(modelPath: string): Promise<ModelInfo['sampling']> {
  const generation = asRecord(await readJsonFile(join(modelPath, 'generation_config.json')))
  return { temperature: asNumber(generation.temperature), topP: asNumber(generation.top_p) }
}

export function memoryFit(
  sizeBytes: number,
  limitBytes: number | null,
): { fit: MemoryFit; limitBytes: number } | null {
  if (limitBytes === null || limitBytes <= 0 || sizeBytes <= 0) return null
  const share = sizeBytes / limitBytes
  const fit: MemoryFit = share > 1 ? 'too-large' : share > TIGHT_FIT ? 'tight' : 'fits'
  return { fit, limitBytes }
}

function describeMemory(memory: ModelInfo['memory'], sizeBytes: number): Issue | null {
  if (!memory || memory.fit === 'fits') return null
  const sizes = `${formatBytes(sizeBytes)} of ${formatBytes(memory.limitBytes)}`
  return memory.fit === 'tight'
    ? {
        level: 'warning',
        message: `This model needs most of this computer's GPU memory (${sizes}).`,
        hint: 'Close other apps before loading it, and keep the context short.',
      }
    : {
        level: 'warning',
        message: `This model is larger than this computer's GPU memory (${sizes}).`,
        hint: 'It will run very slowly or fail to load. A smaller quantization will work better.',
      }
}

function sum(files: FolderEntry[]): number {
  return files.reduce((total, file) => total + file.sizeBytes, 0)
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}
