/** The panel beside the chat: the loaded model, its settings and the local API. */

import { formatBytes, formatSeconds, formatTokensShort } from '@shared/format'
import { contextLengthOptions, replyLengthOptions } from '@shared/params'
import { effortLabel } from '@shared/reasoning'
import type { EngineState, GenerationParams, ModelInfo, ReasoningChoice } from '@shared/types'
import clsx from 'clsx'
import { ChevronRight } from 'lucide-react'
import { type ReactNode, useEffect, useId, useState } from 'react'
import { describeModelFormat } from '../lib/describe'
import { contextMemory } from '../lib/memory'
import { resetParams, setModelViewOpen, unloadModel, updateParams, useStudio } from '../state/store'
import { useParams } from './Composer'
import { Button, CopyButton, Segmented, Select, Slider, StatusDot } from './ui'

export const PANEL_WIDTH = 320

const OFF = 'off'

type ReadyEngine = EngineState & { phase: 'ready' }

export function ModelPanel() {
  const open = useStudio((state) => state.panelOpen)
  const engine = useStudio((state) => state.engine)
  return (
    <aside
      aria-label="Model settings"
      aria-hidden={!open}
      inert={!open}
      style={{ width: open ? PANEL_WIDTH : 0 }}
      className={clsx(
        'shrink-0 overflow-hidden transition-[width] duration-200 ease-out',
        open && 'border-edge border-l',
      )}
    >
      <div className="h-full overflow-y-auto" style={{ width: PANEL_WIDTH }}>
        {engine.phase === 'ready' ? <LoadedPanel engine={engine} /> : <EmptyPanel />}
      </div>
    </aside>
  )
}

function EmptyPanel() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
      <p className="text-soft">Settings appear here once a model is loaded.</p>
      <Button onClick={() => setModelViewOpen(true)}>Choose model</Button>
    </div>
  )
}

function LoadedPanel({ engine }: { engine: ReadyEngine }) {
  const { model, adapter } = engine.target
  const params = useParams(model)
  const change = (patch: Partial<GenerationParams>) => updateParams(model, patch)

  return (
    <div className="flex flex-col gap-6 p-4 pt-3">
      <section>
        <h2 className="selectable break-words font-semibold text-[15px]">{model.name}</h2>
        {adapter && (
          <p className="mt-1 flex items-center gap-1.5">
            <StatusDot tone="ok" />
            <span className="truncate">Adapter on · {adapter.name}</span>
          </p>
        )}
        <p className="mt-1 text-soft tabular-nums">
          {describeModelFormat(model)} · {formatBytes(model.sizeBytes)} · loaded in{' '}
          {formatSeconds(engine.loadSeconds)}
        </p>
        <div className="mt-3 flex gap-2">
          <Button className="flex-1" onClick={() => setModelViewOpen(true)}>
            Change model
          </Button>
          <Button className="flex-1" onClick={() => void unloadModel()}>
            Unload
          </Button>
        </div>
      </section>

      <ThinkingField
        model={model}
        choice={params.reasoning}
        onChange={(reasoning) => change({ reasoning })}
      />

      <ContextField
        engine={engine}
        contextLength={params.contextLength}
        onChange={(contextLength) => change({ contextLength })}
      />

      <Field label="Reply length" hint="The longest one reply can be, thinking included.">
        {(id) => (
          <Select
            id={id}
            value={params.replyLength}
            onChange={(event) => change({ replyLength: Number(event.target.value) })}
          >
            {withCurrent(replyLengthOptions(params.contextLength), params.replyLength).map(
              (length) => (
                <option key={length} value={length}>
                  {formatTokensShort(length)} tokens
                </option>
              ),
            )}
          </Select>
        )}
      </Field>

      <Field label="System prompt" hint="Instructions the model follows in every chat.">
        {(id) => (
          <textarea
            id={id}
            rows={3}
            placeholder="None"
            className="selectable block max-h-48 min-h-[4.5rem] w-full resize-y rounded-lg border border-edge bg-raised px-2.5 py-2 text-[13px] leading-normal outline-none transition-colors focus:border-faint"
            value={params.systemPrompt}
            onChange={(event) => change({ systemPrompt: event.target.value })}
          />
        )}
      </Field>

      <Disclosure title="More">
        <div className="flex flex-col gap-5 pt-3">
          <Field
            label="Temperature"
            value={params.temperature.toFixed(2)}
            hint="Higher is more varied. Lower is more predictable."
          >
            {() => (
              <Slider
                label="Temperature"
                min={0}
                max={2}
                step={0.05}
                value={params.temperature}
                onChange={(temperature) => change({ temperature })}
              />
            )}
          </Field>
          <Field
            label="Top-p"
            value={params.topP.toFixed(2)}
            hint="Limits word choices to the most likely ones. 1 turns it off."
          >
            {() => (
              <Slider
                label="Top-p"
                min={0}
                max={1}
                step={0.01}
                value={params.topP}
                onChange={(topP) => change({ topP })}
              />
            )}
          </Field>
          <Button variant="ghost" className="self-start" onClick={() => resetParams(model)}>
            Reset to the model's defaults
          </Button>
        </div>
      </Disclosure>

      <LocalApi engine={engine} />
      <EngineLog />
    </div>
  )
}

interface ContextFieldProps {
  engine: ReadyEngine
  contextLength: number
  onChange: (contextLength: number) => void
}

/**
 * The context size, with what each choice costs in memory once a chat is that
 * long. Sizes this computer cannot hold stay available, clearly marked.
 */
function ContextField({ engine, contextLength, onChange }: ContextFieldProps) {
  const { model } = engine.target
  const selected = contextMemory(engine, contextLength)
  const hint = !selected
    ? 'How much of the chat the model sees at once. More uses more memory.'
    : selected.fits || selected.spareBytes === null
      ? 'How much of the chat the model sees at once. Each size shows the memory a chat that long uses.'
      : `A chat this long needs about ${formatBytes(selected.neededBytes)}, and this computer has about ${formatBytes(selected.spareBytes)} left with the model loaded. Long chats will slow down or stop.`

  return (
    <Field label="Context" hint={hint} warn={selected !== null && !selected.fits}>
      {(id) => (
        <Select
          id={id}
          value={contextLength}
          onChange={(event) => onChange(Number(event.target.value))}
        >
          {withCurrent(contextLengthOptions(model.contextWindow), contextLength).map((length) => {
            const memory = contextMemory(engine, length)
            return (
              <option key={length} value={length}>
                {formatTokensShort(length)} tokens
                {memory && ` · ${formatBytes(memory.neededBytes)}`}
                {memory && !memory.fits && ' (over memory)'}
              </option>
            )
          })}
        </Select>
      )}
    </Field>
  )
}

interface ThinkingFieldProps {
  model: ModelInfo
  choice: ReasoningChoice
  onChange: (choice: ReasoningChoice) => void
}

function ThinkingField({ model, choice, onChange }: ThinkingFieldProps) {
  const support = model.capabilities.reasoning
  if (!support || (!support.canDisable && support.efforts.length <= 1)) return null

  const levels =
    support.efforts.length > 0
      ? support.efforts.map((effort) => ({ value: effort, label: effortLabel(effort) }))
      : [{ value: 'on', label: 'On' }]
  const options = support.canDisable ? [{ value: OFF, label: 'Off' }, ...levels] : levels
  const current = choice.enabled ? (choice.effort ?? 'on') : OFF

  return (
    <Field label="Thinking" hint="Lets the model reason before it answers. Slower, often better.">
      {() => (
        <Segmented
          label="Thinking"
          value={current}
          options={options}
          onChange={(value) =>
            onChange(
              value === OFF
                ? { ...choice, enabled: false }
                : { enabled: true, effort: support.efforts.includes(value) ? value : null },
            )
          }
        />
      )}
    </Field>
  )
}

function LocalApi({ engine }: { engine: ReadyEngine }) {
  const { api } = engine
  const preferredPort = useStudio((state) => state.settings.apiPort)
  return (
    <section>
      <h3 className="font-medium">Local API</h3>
      <p className="mt-0.5 text-soft">
        Apps that speak the OpenAI API can use this model while it is loaded.
      </p>
      <dl className="mt-2.5 overflow-hidden rounded-lg border border-edge bg-raised">
        <CopyRow label="Address" value={api.baseUrl} />
        <CopyRow label="Model" value={api.modelId} />
      </dl>
      {api.usingFallbackPort && (
        <p className="mt-2 text-warn">
          Port {preferredPort} was in use, so the model is on port {api.port} this time.
        </p>
      )}
    </section>
  )
}

function CopyRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex h-9 items-center gap-2 border-edge border-t pr-1 pl-2.5 first:border-t-0">
      <dt className="w-14 shrink-0 text-soft">{label}</dt>
      <dd className="selectable min-w-0 flex-1 truncate font-mono text-[12px]" title={value}>
        {value}
      </dd>
      <CopyButton text={value} label={`Copy ${label.toLowerCase()}`} />
    </div>
  )
}

function EngineLog() {
  const [lines, setLines] = useState<string[] | null>(null)
  const load = () => void window.studio.engine.log().then(setLines)
  return (
    <Disclosure title="Engine log" onOpen={load}>
      <div className="mt-2 rounded-lg border border-edge bg-raised">
        <pre className="selectable max-h-64 overflow-auto p-2.5 font-mono text-[11px] text-soft leading-relaxed">
          {lines === null ? 'Loading…' : lines.join('\n') || 'Nothing yet.'}
        </pre>
        <div className="flex justify-end gap-1 border-edge border-t p-1">
          <Button variant="ghost" onClick={load}>
            Refresh
          </Button>
          <CopyButton text={(lines ?? []).join('\n')} label="Copy log" />
        </div>
      </div>
    </Disclosure>
  )
}

interface FieldProps {
  label: string
  hint?: string
  /** The current value, shown beside the label. */
  value?: string
  /** Shows the hint as a warning. */
  warn?: boolean
  children: (id: string) => ReactNode
}

function Field({ label, hint, value, warn = false, children }: FieldProps) {
  const id = useId()
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        {value && <span className="text-soft tabular-nums">{value}</span>}
      </div>
      {children(id)}
      {hint && (
        <p className={clsx('mt-1.5 text-[12px] leading-snug', warn ? 'text-warn' : 'text-faint')}>
          {hint}
        </p>
      )}
    </div>
  )
}

interface DisclosureProps {
  title: string
  onOpen?: () => void
  children: ReactNode
}

function Disclosure({ title, onOpen, children }: DisclosureProps) {
  const [open, setOpen] = useState(false)
  // biome-ignore lint/correctness/useExhaustiveDependencies: fires when the section opens, not when the callback changes
  useEffect(() => {
    if (open) onOpen?.()
  }, [open])
  return (
    <section>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="-ml-1 flex h-7 items-center gap-1 rounded-md px-1 font-medium transition-colors hover:text-ink"
      >
        <ChevronRight
          size={14}
          className={clsx('text-soft transition-transform duration-150', open && 'rotate-90')}
        />
        {title}
      </button>
      {open && children}
    </section>
  )
}

/** Menu options, with the current value added when it is not one of the usual steps. */
function withCurrent(options: number[], current: number): number[] {
  return options.includes(current) ? options : [...options, current].sort((a, b) => a - b)
}
