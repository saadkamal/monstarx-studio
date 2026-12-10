/** Builds the request the engine receives for one reply. */

import { type TemplateArguments, templateArguments } from '@shared/reasoning'
import type { ChatRequest, ModelInfo } from '@shared/types'

export interface CompletionBody {
  model: string
  messages: { role: 'system' | 'user' | 'assistant'; content: string }[]
  stream: true
  stream_options: { include_usage: true }
  max_tokens: number
  temperature: number
  top_p: number
  /** An extension the engine server understands; see `mlx_server.py`. */
  context_length: number
  chat_template_kwargs: TemplateArguments
}

export function buildCompletionBody(
  request: ChatRequest,
  model: ModelInfo,
  modelId: string,
): CompletionBody {
  const { params } = request
  const systemPrompt = params.systemPrompt.trim()
  return {
    model: modelId,
    messages: [
      ...(systemPrompt ? [{ role: 'system' as const, content: systemPrompt }] : []),
      ...request.messages,
    ],
    stream: true,
    stream_options: { include_usage: true },
    max_tokens: params.replyLength,
    temperature: params.temperature,
    top_p: params.topP,
    context_length: params.contextLength,
    chat_template_kwargs: templateArguments(model.capabilities.reasoning, params.reasoning),
  }
}
