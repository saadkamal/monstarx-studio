/**
 * Describes a GGUF model file without loading it, from its header: the
 * architecture, quantization, context length and chat template, the parts of
 * a model split across files, and the image encoder (`mmproj`) beside it.
 */

import { stat } from 'node:fs/promises'
import { basename, dirname, join } from 'node:path'
import { t } from '@shared/i18n'
import { memoryFit } from '@shared/memory'
import type { ModelInfo } from '@shared/types'
import { listFiles } from '../files'
import {
  type GgufHeader,
  ggufKind,
  ggufNumber,
  ggufQuantization,
  ggufString,
  readGgufHeader,
  splitName,
  splitPartNames,
} from './gguf'
import type { Host } from './inspect'
import { describeMemory } from './memory'
import { detectReasoning, detectTools } from './template'

/** A context length above this is a placeholder, not a real limit. */
const MAX_SANE_CONTEXT = 100_000_000

/** Image encoders by preference, when a folder holds several precisions of one. */
const PROJECTOR_PREFERENCE = ['f16', 'bf16', 'q8_0', 'f32']

export async function inspectGgufModel(path: string, host: Host): Promise<ModelInfo> {
  const fileName = basename(path)
  const split = splitName(fileName)
  const info: ModelInfo = {
    path,
    name: ggufDisplayName(fileName),
    format: 'gguf',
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

  if (split && split.part !== 1) {
    info.issues.push({
      level: 'error',
      message: t('model.issue.ggufNotFirstPart.message'),
      hint: t('model.issue.ggufNotFirstPart.hint', { file: splitPartNames(split)[0] ?? '' }),
    })
    return info
  }

  let header: GgufHeader
  try {
    header = await readGgufHeader(path)
  } catch (error) {
    info.issues.push({
      level: 'error',
      message: t('model.issue.notGguf.message'),
      hint: t('model.issue.notGguf.hint', { reason: errorText(error) }),
    })
    return info
  }

  const kind = ggufKind(header)
  if (kind === 'adapter') {
    info.issues.push({
      level: 'error',
      message: t('model.issue.ggufIsAdapter.message'),
      hint: t('model.issue.ggufIsAdapter.hint', { button: t('modelReview.addAdapter') }),
    })
    return info
  }
  if (kind === 'projector') {
    info.issues.push({
      level: 'error',
      message: t('model.issue.ggufIsProjector.message'),
      hint: t('model.issue.ggufIsProjector.hint'),
    })
    return info
  }

  const architecture = ggufString(header, 'general.architecture')
  info.architecture = architecture
  const quantization = ggufQuantization(header, fileName)
  info.quantization = quantization
    ? { bits: quantization.bits, otherBits: [], name: quantization.name }
    : null
  const context = architecture ? ggufNumber(header, `${architecture}.context_length`) : null
  info.contextWindow =
    context !== null && context > 0 && context < MAX_SANE_CONTEXT ? context : null
  info.sampling = {
    temperature: ggufNumber(header, 'general.sampling.temp'),
    topP: ggufNumber(header, 'general.sampling.top_p'),
  }

  const template = ggufString(header, 'tokenizer.chat_template') ?? ''
  const projector = await findProjector(path)
  if (projector) info.projectorPath = projector
  info.capabilities = {
    reasoning: detectReasoning(template),
    tools: detectTools(template),
    vision: projector !== null,
  }

  const parts = await partSizes(path, split)
  info.sizeBytes = parts.reduce((total, part) => total + (part.sizeBytes ?? 0), 0)
  const missing = parts.find((part) => part.sizeBytes === null)
  if (missing) {
    info.issues.push({
      level: 'error',
      message: t('model.issue.ggufPartMissing.message', { file: missing.name }),
      hint: t('model.issue.ggufPartMissing.hint', { parts: String(parts.length) }),
    })
  }

  if (!host.formats?.has('gguf')) {
    info.issues.push({
      level: 'error',
      message: t('model.issue.gguf.message'),
      hint: t('model.issue.gguf.hint'),
    })
    return info
  }
  if (
    architecture &&
    host.supportedArchitectures &&
    !host.supportedArchitectures.has(architecture)
  ) {
    info.issues.push({
      level: 'error',
      message: t('model.issue.unsupportedArchitecture.message', { architecture }),
      hint: t('model.issue.unsupportedArchitecture.hint'),
    })
  }
  info.memory = memoryFit(info.sizeBytes, host.memoryLimitBytes, host.memorySpillBytes ?? 0)
  const memoryIssue = describeMemory(info.memory, info.sizeBytes, host)
  if (memoryIssue) info.issues.push(memoryIssue)
  return info
}

/** `Qwen4-35B-A3B-Q4_K_M` for `Qwen4-35B-A3B-Q4_K_M-00001-of-00002.gguf`. */
export function ggufDisplayName(fileName: string): string {
  const split = splitName(fileName)
  return split ? split.stem : fileName.replace(/\.gguf$/i, '')
}

/** Every part of the model and its size, or null for a part that is missing. */
async function partSizes(
  path: string,
  split: ReturnType<typeof splitName>,
): Promise<{ name: string; sizeBytes: number | null }[]> {
  const names = split ? splitPartNames(split) : [basename(path)]
  return Promise.all(
    names.map(async (name) => {
      try {
        return { name, sizeBytes: (await stat(join(dirname(path), name))).size }
      } catch {
        return { name, sizeBytes: null }
      }
    }),
  )
}

/**
 * The image encoder beside a model: a GGUF file in the same folder whose
 * header says it is one. Most are named `mmproj-<precision>.gguf`.
 */
export async function findProjector(modelPath: string): Promise<string | null> {
  const files = await listFiles(dirname(modelPath)).catch(() => [])
  const candidates = files
    .filter((file) => /mmproj/i.test(file.name) && /\.gguf$/i.test(file.name))
    .sort((a, b) => rank(a.name) - rank(b.name) || a.name.localeCompare(b.name))
  for (const candidate of candidates) {
    try {
      if (ggufKind(await readGgufHeader(candidate.path)) === 'projector') return candidate.path
    } catch {
      // Not readable; try the next one.
    }
  }
  return null
}

function rank(fileName: string): number {
  const lower = fileName.toLowerCase()
  const index = PROJECTOR_PREFERENCE.findIndex((precision) => lower.includes(precision))
  return index === -1 ? PROJECTOR_PREFERENCE.length : index
}

export function isGgufFile(path: string): boolean {
  return /\.gguf$/i.test(path)
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}
