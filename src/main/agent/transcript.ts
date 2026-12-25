/**
 * Turns what the agent harness reports into the parts of a reply the chat
 * shows: text, thinking, and steps with their state, output and changes.
 */

import type {
  AgentItem,
  AgentStep,
  AgentStepKind,
  ChatStreamEvent,
  CommandAccess,
  FileChange,
} from '@shared/types'
import { asRecord } from '../files'

/** What a step shows of its output. The model gets more. */
const MAX_OUTPUT = 6000
const MAX_SUBJECT = 2000

const KINDS: Record<string, AgentStepKind> = {
  read: 'read',
  list_files: 'list',
  search_files: 'search',
  write: 'write',
  edit: 'edit',
  move_file: 'move',
  delete_file: 'delete',
  create_folder: 'folder',
  calculate: 'sum',
  add_up: 'sum',
  bash: 'command',
  powershell: 'command',
}

export interface ConnectorTool {
  connector: string
  tool: string
}

type EventBody = ChatStreamEvent extends infer E
  ? E extends unknown
    ? Omit<E, 'streamId'>
    : never
  : never

export class Transcript {
  readonly items: AgentItem[] = []
  private readonly steps = new Map<
    string,
    { index: number; startedAt: number | null; tool: string; input: Record<string, unknown> }
  >()
  private live = { text: '', thinking: '' }
  private thinkingSince: number | null = null
  private thinkingUntil = 0

  constructor(
    private readonly emit: (event: EventBody) => void,
    /** Shortens a full path to one relative to the folder. */
    private readonly show: (path: string) => string,
    private readonly connectorTool: (
      name: string,
      input: Record<string, unknown>,
    ) => ConnectorTool | null,
    private readonly sandboxed: boolean,
  ) {}

  write(content: string, reasoning: string): void {
    this.live.text += content
    this.live.thinking += reasoning
    if (reasoning) {
      this.thinkingUntil = performance.now()
      this.thinkingSince ??= this.thinkingUntil
    }
    this.emit({ type: 'delta', content, reasoning })
  }

  /** Moves the text and thinking so far among the finished parts; steps follow them. */
  settle(): void {
    const { text, thinking } = this.live
    const from = this.items.length
    if (thinking.trim()) {
      const seconds =
        this.thinkingSince === null ? null : (this.thinkingUntil - this.thinkingSince) / 1000
      this.items.push({ kind: 'thinking', text: thinking.trim(), seconds })
    }
    if (text.trim()) this.items.push({ kind: 'text', text: text.trim() })
    if (text || thinking) {
      this.emit({ type: 'agent-items', from, items: this.items.slice(from), settled: true })
    }
    this.clearLive()
  }

  /** Drops what was streamed of a reply that failed and starts over. */
  dropLive(): void {
    if (this.live.text || this.live.thinking) {
      this.emit({ type: 'agent-items', from: this.items.length, items: [], settled: true })
    }
    this.clearLive()
  }

  compacted(): void {
    this.settle()
    this.push({ kind: 'compacted' })
  }

  /** A step the model began to write, or is about to run. Input may be incomplete. */
  step(id: string, tool: string, input: unknown): void {
    const known = this.steps.get(id)
    const described = this.describe(tool, asRecord(input))
    if (known) {
      known.input = asRecord(input)
      this.update(id, described)
      return
    }
    this.settle()
    const index = this.items.length
    this.steps.set(id, { index, startedAt: null, tool, input: asRecord(input) })
    this.push({
      kind: 'step',
      id,
      status: 'preparing',
      output: '',
      changes: [],
      seconds: null,
      ...described,
    })
  }

  /** Shows a step whole: what the user allows must not have an end they cannot see. */
  asking(id: string, changes: FileChange[]): void {
    const step = this.steps.get(id)
    this.update(id, {
      ...(step ? this.describe(step.tool, step.input, (text) => text) : {}),
      status: 'asking',
      ...(changes.length > 0 ? { changes } : {}),
    })
  }

  private answered(id: string): Partial<AgentStep> {
    const step = this.steps.get(id)
    return step ? this.describe(step.tool, step.input) : {}
  }

  running(id: string): void {
    const step = this.steps.get(id)
    if (step) step.startedAt = performance.now()
    this.update(id, { ...this.answered(id), status: 'running' })
  }

  output(id: string, output: string): void {
    this.update(id, { output: tail(output) })
  }

  changed(id: string, changes: FileChange[]): void {
    this.update(id, { changes })
  }

  refused(id: string): void {
    this.update(id, { ...this.answered(id), status: 'refused', output: '' })
  }

  finished(id: string, output: string, status: 'done' | 'failed' | 'stopped'): void {
    const step = this.steps.get(id)
    const item = step ? this.items[step.index] : undefined
    if (!step || item?.kind !== 'step' || item.status === 'refused') return
    this.update(id, {
      status,
      output: item.step === 'command' || status !== 'stopped' ? tail(output) : '',
      seconds: step.startedAt === null ? null : (performance.now() - step.startedAt) / 1000,
      // A change that was shown first and then failed was not made.
      ...(status !== 'done' && item.step !== 'command' ? { changes: [] } : {}),
    })
  }

  /** Marks the steps cut short when the reply was stopped. */
  stopped(): void {
    for (const [id, { index }] of this.steps) {
      const item = this.items[index]
      if (item?.kind !== 'step') continue
      if (['preparing', 'asking', 'running'].includes(item.status)) {
        this.update(id, {
          ...this.answered(id),
          status: 'stopped',
          ...(item.status === 'running' ? {} : { changes: [] }),
        })
      }
    }
  }

  private clearLive(): void {
    this.live = { text: '', thinking: '' }
    this.thinkingSince = null
  }

  private push(item: AgentItem): void {
    this.items.push(item)
    this.emit({ type: 'agent-items', from: this.items.length - 1, items: [item] })
  }

  private update(id: string, patch: Partial<AgentStep>): void {
    const step = this.steps.get(id)
    const item = step ? this.items[step.index] : undefined
    if (!step || item?.kind !== 'step') return
    const next = { ...item, ...patch }
    if (JSON.stringify(next) === JSON.stringify(item)) return
    this.items[step.index] = next
    // Only this one, unless the steps after it have to be sent along.
    this.emit({ type: 'agent-items', from: step.index, items: this.items.slice(step.index) })
  }

  private describe(
    tool: string,
    input: Record<string, unknown>,
    cut: (text: string) => string = clip,
  ): Pick<AgentStep, 'step' | 'subject' | 'connector' | 'access' | 'detail'> {
    const connector = this.connectorTool(tool, input)
    if (connector) {
      return {
        step: 'connector',
        connector: connector.connector,
        subject: connector.tool,
        detail: cut(JSON.stringify(input, null, 2)),
      }
    }
    const step = KINDS[tool] ?? 'other'
    const word = (value: unknown) => (typeof value === 'string' ? value : '')
    const path = (value: unknown) => (typeof value === 'string' && value ? this.show(value) : '')
    switch (step) {
      case 'command': {
        const reason = word(input.reason)
        const access: CommandAccess = !this.sandboxed
          ? 'full'
          : input.access === 'full' || input.access === 'internet'
            ? input.access
            : 'folder'
        return {
          step,
          subject: cut(word(input.command)),
          access,
          ...(reason ? { detail: cut(reason) } : {}),
        }
      }
      case 'move':
        return { step, subject: [path(input.from), path(input.to)].filter(Boolean).join(' → ') }
      case 'search':
        return { step, subject: cut(word(input.pattern) || word(input.name)) }
      case 'sum':
        return {
          step,
          subject: Array.isArray(input.expressions)
            ? cut(input.expressions.join('\n'))
            : path(input.path),
        }
      case 'other':
        return { step, subject: tool }
      default:
        return { step, subject: path(input.path) }
    }
  }
}

function clip(text: string): string {
  return text.length > MAX_SUBJECT ? `${text.slice(0, MAX_SUBJECT)}…` : text
}

/** The end of an output, where a command says how it went. */
function tail(text: string): string {
  const trimmed = text.trim()
  if (trimmed.length <= MAX_OUTPUT) return trimmed
  const cut = trimmed.slice(-MAX_OUTPUT)
  return `…${cut.slice(cut.indexOf('\n') + 1)}`
}
