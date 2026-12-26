/**
 * Works out what a model can do from its chat template.
 *
 * A template is Jinja source, and the variables it reads are the switches it
 * supports: `enable_thinking`, `reasoning_effort`, `tools`. Reading them from
 * the text needs no model-specific table and covers models released tomorrow.
 */

import { normalizeEfforts } from '@shared/reasoning'
import type { ReasoningSupport } from '@shared/types'

/** `reasoning_effort in ('high', 'low')` and `not in [...]`: the levels a template checks for. */
const EFFORT_LIST = /reasoning_effort\s+(?:not\s+)?in\s*[([]([^)\]]*)[)\]]/g
/** `reasoning_effort == 'high'`: the levels a template compares against. */
const EFFORT_COMPARISON = /reasoning_effort\s*[=!]=\s*['"]([\w-]+)['"]/g
const QUOTED = /['"]([\w-]+)['"]/g

/** Used when a template reads `reasoning_effort` without naming its levels. */
const FALLBACK_EFFORTS = ['low', 'medium', 'high']

export function detectReasoning(template: string): ReasoningSupport | null {
  const canDisable = /\benable_thinking\b/.test(template)
  const hasEffort = /\breasoning_effort\b/.test(template)
  if (!canDisable && !hasEffort) return null
  if (!hasEffort) return { canDisable, efforts: [] }

  const named = [
    ...[...template.matchAll(EFFORT_LIST)].flatMap((match) =>
      [...(match[1] ?? '').matchAll(QUOTED)].map((quoted) => quoted[1] ?? ''),
    ),
    ...[...template.matchAll(EFFORT_COMPARISON)].map((match) => match[1] ?? ''),
  ]
  const efforts = normalizeEfforts(named)
  return {
    // A template with an "off" level can stop thinking even without the switch.
    canDisable: canDisable || named.some((effort) => effort === 'off' || effort === 'none'),
    efforts: efforts.length > 0 ? efforts : FALLBACK_EFFORTS,
  }
}

export function detectTools(template: string): boolean {
  return /\btools\b/.test(template)
}

/**
 * How the tool calls that the Mac's engine reads look in a chat template.
 * These are mlx-lm's own rules (`_infer_tool_parser`), then those for the
 * formats that `mlx_server.py` adds. It gives any other call, such as Llama's,
 * out as text. llama.cpp reads those too.
 */
const MLX_CALLS = [
  /<minimax:tool_call>/,
  /<\|tool_call>[\s\S]*<tool_call\|>/,
  /<start_function_call>/,
  /<longcat_tool_call>/,
  /<arg_key>/,
  /<\|tool_list_start\|>|<\|tool_call_start\|>/,
  /<tool_call>(?:\n|\\n)<function=/,
  /<\|tool_calls_section_begin\|>/,
  /<function name="[\s\S]*<param name="/,
  /\[TOOL_CALLS\]/,
  /<atem:function_calls>/,
  /<tool_call>[\s\S]*tool_call\.name|tool_call\.name[\s\S]*<tool_call>/,
  // LFM2, which mlx-lm knows by its tokens.
  /List of tools: \[/,
  // Inkling 2 and gpt-oss.
  /<\|content_invoke_tool_json\|>/,
  /<\|channel\|>[\s\S]*<\|call\|>/,
]

/** Whether the Mac's engine reads the tool calls of a model with this template. */
export function mlxReadsCalls(template: string): boolean {
  return MLX_CALLS.some((call) => call.test(template))
}

/**
 * The template text from `tokenizer_config.json`, which stores it as a string
 * or as a list of named templates.
 */
export function templateFromTokenizerConfig(config: unknown): string | null {
  if (typeof config !== 'object' || config === null) return null
  const template = (config as { chat_template?: unknown }).chat_template
  if (typeof template === 'string') return template
  if (Array.isArray(template)) {
    const entries = template.filter(
      (entry): entry is { name?: unknown; template: string } =>
        typeof entry === 'object' && entry !== null && typeof entry.template === 'string',
    )
    return (entries.find((entry) => entry.name === 'default') ?? entries[0])?.template ?? null
  }
  return null
}
