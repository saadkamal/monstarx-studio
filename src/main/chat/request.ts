/** Builds the request the engine receives for one reply. */

import { type TemplateArguments, templateArguments, thinkingBudget } from '@shared/reasoning'
import type { ChatRequest, ContentPart, ModelInfo } from '@shared/types'

export interface CompletionBody {
  model: string
  messages: { role: 'system' | 'user' | 'assistant'; content: string | ContentPart[] }[]
  stream: true
  stream_options: { include_usage: true }
  max_tokens: number
  temperature: number
  top_p: number
  /** An extension the engine server understands; see `mlx_server.py`. */
  context_length: number
  /** Another extension: the most tokens to think before answering; 0 for no limit. */
  thinking_budget: number
  chat_template_kwargs: TemplateArguments
  /** Another extension: continue the final assistant message rather than start a new one. */
  continue_last_message?: true
}

export interface BodyOptions {
  /** The model reads images; otherwise they are left out. */
  images: boolean
  /**
   * The server is this app's engine, here or shared by another MonstarX
   * Studio, and understands the extensions. Other servers get the standard
   * OpenAI fields only.
   */
  extensions: boolean
}

export type StandardBody = Omit<
  CompletionBody,
  'context_length' | 'thinking_budget' | 'chat_template_kwargs' | 'continue_last_message'
>

export function buildCompletionBody(
  request: ChatRequest,
  model: ModelInfo,
  modelId: string,
  options: BodyOptions,
): CompletionBody | StandardBody {
  const { params } = request
  const systemPrompt = params.systemPrompt.trim()
  const standard: StandardBody = {
    model: modelId,
    messages: [
      ...(systemPrompt ? [{ role: 'system' as const, content: systemPrompt }] : []),
      ...(options.images ? request.messages : request.messages.map(withoutImages)),
    ],
    stream: true,
    stream_options: { include_usage: true },
    max_tokens: params.replyLength,
    temperature: params.temperature,
    top_p: params.topP,
  }
  if (!options.extensions) return standard
  return {
    ...standard,
    context_length: params.contextLength,
    // Sent every time, so the engine's load-time default never applies to the app's own chats.
    thinking_budget: thinkingBudget(model.capabilities.reasoning, params),
    chat_template_kwargs: templateArguments(model.capabilities.reasoning, params.reasoning),
    ...(request.continueLast ? { continue_last_message: true } : {}),
  }
}

/**
 * A message with its images left out, for a model that reads only text. The
 * engine refuses images such a model cannot see; a chat can hold some from a
 * model that could.
 */
function withoutImages<T extends ChatRequest['messages'][number]>(message: T): T {
  if (typeof message.content === 'string') return message
  const text = message.content
    .flatMap((part) => (part.type === 'text' ? [part.text] : []))
    .join('\n\n')
  return { ...message, content: text }
}
