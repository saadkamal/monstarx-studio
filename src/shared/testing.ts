/** Builders for test data shared by the app core's tests and the interface's. */

import type { GenerationParams, ModelInfo, RecentModel } from './types'

export function modelInfo(overrides: Partial<ModelInfo> = {}): ModelInfo {
  return {
    path: '/models/example',
    name: 'example',
    format: 'mlx',
    layout: 'mlx-lm',
    architecture: 'qwen3',
    quantization: { bits: 4, otherBits: [] },
    sizeBytes: 1_000_000,
    contextWindow: 40_960,
    capabilities: { reasoning: null, tools: false, vision: false },
    sampling: { temperature: null, topP: null },
    memory: null,
    needsEngineSetup: false,
    issues: [],
    ...overrides,
  }
}

export function generationParams(overrides: Partial<GenerationParams> = {}): GenerationParams {
  return {
    reasoning: { enabled: false, effort: null },
    contextLength: 8192,
    replyLength: 1024,
    thinkingLimit: null,
    temperature: 0.7,
    topP: 0.95,
    systemPrompt: '',
    ...overrides,
  }
}

/** A model in the recent list, with an adapter when `adapterPath` is given. */
export function recentModel(modelPath: string, adapterPath: string | null = null): RecentModel {
  return {
    modelPath,
    modelName: modelPath.split('/').at(-1) ?? '',
    adapterPath,
    adapterName: adapterPath ? (adapterPath.split('/').at(-1) ?? '') : null,
    sizeBytes: 1,
    lastUsedAt: 0,
  }
}
