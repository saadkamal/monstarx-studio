import type { EngineState, LocalChatModel, ModelInfo, OpenRouterModel } from './types'

export function matchesLocal(engine: EngineState, local: LocalChatModel): boolean {
  return (
    engine.phase === 'ready' &&
    !engine.target.model.remote &&
    engine.target.model.path === local.path &&
    (engine.target.adapter?.path ?? null) === local.adapter
  )
}

export function hostedModel(model: OpenRouterModel): ModelInfo {
  return {
    path: `openrouter:${model.id}`,
    name: model.name,
    format: 'remote',
    layout: null,
    architecture: null,
    quantization: null,
    sizeBytes: 0,
    contextWindow: model.contextWindow,
    capabilities: {
      vision: model.images,
      tools: model.parameters.includes('tools'),
      reasoning: null,
    },
    sampling: { temperature: null, topP: null },
    memory: null,
    needsEngineSetup: false,
    issues: [],
  }
}
