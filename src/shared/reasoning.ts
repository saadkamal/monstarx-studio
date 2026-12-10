/**
 * Maps the "Thinking" control onto the arguments a chat template understands.
 *
 * Templates expose thinking in two ways: an `enable_thinking` switch, a
 * `reasoning_effort` level, or both. Qwen4 has both and raises an error when
 * they disagree, so the two are always sent as a consistent pair.
 */

import type { ReasoningChoice, ReasoningSupport } from './types'

/** Weakest to strongest. Levels a template names but this list lacks keep their order. */
const EFFORT_ORDER = ['minimal', 'low', 'medium', 'high', 'xhigh', 'max']

/** Values that mean "no thinking" and so are not effort levels. */
const OFF_VALUES = new Set(['off', 'none'])

const EFFORT_LABELS: Record<string, string> = {
  minimal: 'Minimal',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  xhigh: 'Extra high',
  max: 'Maximum',
}

export function effortLabel(effort: string): string {
  return EFFORT_LABELS[effort] ?? effort.charAt(0).toUpperCase() + effort.slice(1)
}

/** Drops "off" values and duplicates, and sorts the rest weakest first. */
export function normalizeEfforts(efforts: string[]): string[] {
  const rank = (effort: string) => {
    const index = EFFORT_ORDER.indexOf(effort)
    return index === -1 ? EFFORT_ORDER.length : index
  }
  return [...new Set(efforts.filter((effort) => !OFF_VALUES.has(effort)))].sort(
    (a, b) => rank(a) - rank(b),
  )
}

/** Thinking on, at `high` when the model has that level and its strongest one otherwise. */
export function defaultReasoning(support: ReasoningSupport | null): ReasoningChoice {
  if (!support) return { enabled: false, effort: null }
  const effort = support.efforts.includes('high') ? 'high' : (support.efforts.at(-1) ?? null)
  return { enabled: true, effort }
}

/** Makes a saved choice valid for a model, for example after its template changed. */
export function reconcileReasoning(
  support: ReasoningSupport | null,
  choice: ReasoningChoice,
): ReasoningChoice {
  const fallback = defaultReasoning(support)
  if (!support) return fallback
  const enabled = support.canDisable ? choice.enabled : true
  const effort =
    choice.effort && support.efforts.includes(choice.effort) ? choice.effort : fallback.effort
  return { enabled, effort }
}

export type TemplateArguments = Record<string, boolean | string | null>

/**
 * The `chat_template_kwargs` that put a choice into effect.
 *
 * The engine merges these over the defaults it was started with, so every
 * variable the template reads is set each time. With thinking off the effort
 * is sent as null, which clears a default level instead of leaving it to
 * contradict the switch.
 */
export function templateArguments(
  support: ReasoningSupport | null,
  choice: ReasoningChoice,
): TemplateArguments {
  if (!support) return {}
  const { enabled, effort } = reconcileReasoning(support, choice)
  const args: TemplateArguments = {}
  if (support.canDisable) args.enable_thinking = enabled
  if (support.efforts.length > 0) args.reasoning_effort = enabled ? effort : null
  return args
}
