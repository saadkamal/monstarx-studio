/**
 * Turns what the agent harness reports into the parts of a reply the chat
 * shows: text, thinking, and steps with their state, output and changes.
 */

import type {
  AgentItem,
  AgentStep,
  AgentStepKind,
  AgentWarning,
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

interface Step {
  /** Of the app's own making. Models and their servers have been seen to use one twice. */
  id: string
  index: number
  /** What the model's server calls it. */
  callId: string
  tool: string
  input: Record<string, unknown>
  startedAt: number | null
}

export class Transcript {
  readonly items: AgentItem[] = []
  private readonly steps: Step[] = []
  /** Those of the message being written, by their place in it, until they run. */
  private readonly written = new Map<number, Step>()
  /** The one being run. There is never more than one. */
  private current: Step | null = null
  /** Where the message being written starts. */
  private start = 0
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

  /** The model starts on another message. */
  messageStarts(): void {
    this.settle()
    this.written.clear()
    this.start = this.items.length
  }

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

  /** Drops what there is of a message that failed: the model writes it again. */
  dropMessage(): void {
    if (this.live.text || this.live.thinking || this.items.length > this.start) {
      this.items.length = this.start
      this.emit({ type: 'agent-items', from: this.start, items: [], settled: true })
    }
    while ((this.steps.at(-1)?.index ?? -1) >= this.start) this.steps.pop()
    this.written.clear()
    this.clearLive()
  }

  compacted(): void {
    this.settle()
    this.push({ kind: 'compacted' })
  }

  /** A step as far as the model has written it. `place` is where in its message. */
  writes(place: number, callId: string, tool: string, input: unknown): void {
    const known = this.written.get(place)
    if (known) {
      Object.assign(known, { callId, tool, input: asRecord(input) })
      this.update(known, this.describe(known))
    } else this.written.set(place, this.add(callId, tool, input))
  }

  /** A step is about to run: the next of those written, which run in that order. */
  starts(callId: string, tool: string, input: unknown): void {
    const waiting = [...this.written]
    const [place, step] =
      waiting.find(([, each]) => each.callId === callId && each.tool === tool) ??
      waiting.find(([, each]) => each.tool === tool) ??
      []
    if (place !== undefined) this.written.delete(place)
    this.current = step ?? this.add(callId, tool, input)
    this.given(input)
  }

  /** What the tool was really given, once it was checked and put right. */
  given(input: unknown): void {
    const { current } = this
    if (!current) return
    current.input = asRecord(input)
    this.update(current, this.describe(current))
  }

  /**
   * Waits for the user, who may answer by the id this gives. The step is shown
   * whole: what the user allows must not have an end they cannot see.
   */
  asking(changes: FileChange[], warning?: AgentWarning): string {
    const { current } = this
    if (!current) throw new Error('No step is being run.')
    this.update(current, {
      ...this.describe(current, (text) => text),
      status: 'asking',
      ...(warning ? { warning } : {}),
      ...(changes.length > 0 ? { changes } : {}),
    })
    return current.id
  }

  running(): void {
    if (!this.current) return
    this.current.startedAt = performance.now()
    this.answered(this.current, { status: 'running' })
  }

  output(output: string): void {
    this.update(this.current, { output: tail(output) })
  }

  changed(changes: FileChange[]): void {
    this.update(this.current, { changes })
  }

  refused(): void {
    if (this.current) this.answered(this.current, { status: 'refused', output: '' })
  }

  finished(output: string, status: 'done' | 'failed' | 'stopped'): void {
    const step = this.current
    const item = step && this.itemOf(step)
    this.current = null
    if (!step || !item || item.status === 'refused') return
    this.answered(step, {
      status,
      output: item.step === 'command' || status !== 'stopped' ? tail(output) : '',
      seconds: step.startedAt === null ? null : (performance.now() - step.startedAt) / 1000,
      // A change that was shown first and then failed was not made.
      ...(status !== 'done' && item.step !== 'command' ? { changes: [] } : {}),
    })
  }

  /** Marks the steps cut short when the reply was stopped. */
  stopped(): void {
    for (const step of this.steps) {
      const status = this.itemOf(step)?.status
      if (status !== 'preparing' && status !== 'asking' && status !== 'running') continue
      this.answered(step, {
        status: 'stopped',
        ...(status === 'running' ? {} : { changes: [] }),
      })
    }
  }

  private add(callId: string, tool: string, input: unknown): Step {
    this.settle()
    const step: Step = {
      id: `step-${this.steps.length + 1}`,
      index: this.items.length,
      callId,
      tool,
      input: asRecord(input),
      startedAt: null,
    }
    this.steps.push(step)
    this.push({
      kind: 'step',
      id: step.id,
      status: 'preparing',
      output: '',
      changes: [],
      seconds: null,
      ...this.describe(step),
    })
    return step
  }

  /** Shows a step that no longer asks: shortened again, and without its warning. */
  private answered(step: Step, patch: Partial<AgentStep>): void {
    this.update(step, { ...this.describe(step), ...patch }, true)
  }

  private clearLive(): void {
    this.live = { text: '', thinking: '' }
    this.thinkingSince = null
  }

  private push(item: AgentItem): void {
    this.items.push(item)
    this.emit({ type: 'agent-items', from: this.items.length - 1, items: [item] })
  }

  private itemOf(step: Step): AgentStep | null {
    const item = this.items[step.index]
    return item?.kind === 'step' ? item : null
  }

  private update(step: Step | null, patch: Partial<AgentStep>, answered = false): void {
    const item = step && this.itemOf(step)
    if (!step || !item) return
    const next = { ...item, ...patch }
    if (answered) delete next.warning
    if (JSON.stringify(next) === JSON.stringify(item)) return
    this.items[step.index] = next
    // Only this one, unless the steps after it have to be sent along.
    this.emit({ type: 'agent-items', from: step.index, items: this.items.slice(step.index) })
  }

  private describe(
    { tool, input }: Pick<Step, 'tool' | 'input'>,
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
