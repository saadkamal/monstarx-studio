/** Where the agent's requests go: the loaded model, here or on another computer, or OpenRouter. */

import { agentReplyLength } from '@shared/agent'
import { templateArguments, thinkingBudget } from '@shared/reasoning'
import type { EngineState, GenerationParams, OpenRouterModel } from '@shared/types'
import { appHeaders, connectedHeaders } from '../network/identity'
import type { ModelRoute } from './protocol'

export function engineRoute(
  engine: EngineState & { phase: 'ready' },
  params: GenerationParams,
  key: string | null,
): ModelRoute {
  const { model } = engine.target
  const { remote } = model
  // The app's own engine, here or in another MonstarX Studio, knows a few more fields.
  const own = !remote || remote.kind === 'monstarx'
  const reasoning = model.capabilities.reasoning
  return {
    baseUrl: engine.api.baseUrl,
    modelId: engine.api.modelId,
    name: model.name,
    apiKey: key,
    headers: remote?.kind === 'monstarx' ? connectedHeaders() : appHeaders(),
    contextLength: params.contextLength,
    replyLength: agentReplyLength(params),
    images: engine.acceptsImages,
    body: {
      temperature: params.temperature,
      top_p: params.topP,
      ...(own
        ? {
            context_length: params.contextLength,
            thinking_budget: thinkingBudget(reasoning, params),
            chat_template_kwargs: templateArguments(reasoning, params.reasoning),
            // The agent shortens the conversation itself, and has to know when it is full.
            keep_all_turns: true,
          }
        : {}),
    },
  }
}

export function openRouterRoute(
  model: OpenRouterModel,
  baseUrl: string,
  key: string,
  params: GenerationParams,
): ModelRoute {
  const accepts = (name: string) => model.parameters.includes(name)
  return {
    baseUrl,
    modelId: model.id,
    name: model.name,
    apiKey: key,
    headers: appHeaders(),
    contextLength: params.contextLength,
    replyLength: Math.min(agentReplyLength(params), model.maxReply ?? Number.POSITIVE_INFINITY),
    images: model.images,
    body: {
      ...(accepts('temperature') ? { temperature: params.temperature } : {}),
      ...(accepts('top_p') ? { top_p: params.topP } : {}),
    },
  }
}
