/** The panel beside the chat: the loaded model, its settings and the local API. */

import { formatBytes, formatFixed, formatSeconds, formatTokensShort } from '@shared/format'
import { t } from '@shared/i18n'
import { contextLengthOptions, replyLengthOptions, thinkingLimitOptions } from '@shared/params'
import { effortLabel } from '@shared/reasoning'
import type { EngineState, GenerationParams, ModelInfo, ReasoningChoice } from '@shared/types'
import clsx from 'clsx'
import { ChevronRight } from 'lucide-react'
import { type ReactNode, useEffect, useId, useState } from 'react'
import { describeModelFormat } from '../lib/describe'
import { type ContextMemory, contextMemory } from '../lib/memory'
import {
  reloadModel,
  resetParams,
  selectActiveChat,
  setModelViewOpen,
  unloadModel,
  updateParams,
  useStudio,
} from '../state/store'
import { useParams } from './Composer'
import { MemorySaverField } from './MemorySaverField'
import { Button, CopyButton, Segmented, Select, Slider, StatusDot } from './ui'

export const PANEL_WIDTH = 320

const OFF = 'off'

type ReadyEngine = EngineState & { phase: 'ready' }

export function ModelPanel() {
  const open = useStudio((state) => {
    const route = selectActiveChat(state)?.openRouter
    return state.panelOpen && (!route || !!route.local)
  })
  const engine = useStudio((state) => state.engine)
  return (
    <aside
      aria-label={t('modelPanel.label')}
      aria-hidden={!open}
      inert={!open}
      style={{ width: open ? PANEL_WIDTH : 0 }}
      className={clsx(
        'shrink-0 overflow-hidden transition-[width] duration-200 ease-out',
        open && 'border-edge border-s',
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
      <p className="text-soft">{t('modelPanel.empty')}</p>
      <Button onClick={() => setModelViewOpen(true)}>{t('modelPanel.chooseModel')}</Button>
    </div>
  )
}

function LoadedPanel({ engine }: { engine: ReadyEngine }) {
  const { model, adapter } = engine.target
  const { remote } = model
  const memoryInUse = useStudio((state) => state.memoryInUse)
  const params = useParams(model)
  const change = (patch: Partial<GenerationParams>) => updateParams(model, patch)
  // Another MonstarX Studio takes the same settings; other servers keep their own context size.
  const setsContext = !remote || remote.kind === 'monstarx'

  return (
    <div className="flex flex-col gap-6 p-4 pt-3">
      <section>
        <h2 className="selectable break-words font-semibold text-[15px]">{model.name}</h2>
        {adapter && (
          <p className="mt-1 flex items-center gap-1.5">
            <StatusDot tone="ok" />
            <span className="truncate">
              {t('modelPanel.adapterOn')} · {adapter.name}
            </span>
          </p>
        )}
        <p className="mt-1 text-soft tabular-nums">
          {(remote
            ? [describeModelFormat(model)]
            : [
                describeModelFormat(model),
                formatBytes(model.sizeBytes),
                t('modelPanel.loadedIn', { time: formatSeconds(engine.loadSeconds) }),
              ]
          ).join(' · ')}
        </p>
        {!remote && memoryInUse !== null && (
          <p className="text-soft tabular-nums">
            {t('common.memoryInUse', { size: formatBytes(memoryInUse) })}
          </p>
        )}
        <div className="mt-3 flex gap-2">
          <Button className="flex-1" onClick={() => setModelViewOpen(true)}>
            {t('modelPanel.changeModel')}
          </Button>
          <Button className="flex-1" onClick={() => void unloadModel()}>
            {remote ? t('modelPanel.disconnect') : t('modelPanel.unload')}
          </Button>
        </div>
      </section>

      <MemorySaverField target={engine.target} loaded />

      <ThinkingField
        model={model}
        choice={params.reasoning}
        onChange={(reasoning) => change({ reasoning })}
      />

      {setsContext && (
        <ContextField
          engine={engine}
          contextLength={params.contextLength}
          onChange={(contextLength) => change({ contextLength })}
        />
      )}

      <Field label={t('modelPanel.replyLength')} hint={t('modelPanel.replyLengthHint')}>
        {(id) => (
          <Select
            id={id}
            value={params.replyLength}
            onChange={(event) => change({ replyLength: Number(event.target.value) })}
          >
            {withCurrent(replyLengthOptions(params.contextLength), params.replyLength).map(
              (length) => (
                <option key={length} value={length}>
                  {t('modelPanel.tokens', { count: formatTokensShort(length) })}
                </option>
              ),
            )}
          </Select>
        )}
      </Field>

      <ThinkingLimitField
        model={model}
        params={params}
        onChange={(thinkingLimit) => change({ thinkingLimit })}
      />

      <Field label={t('modelPanel.systemPrompt')} hint={t('modelPanel.systemPromptHint')}>
        {(id) => (
          <textarea
            id={id}
            rows={3}
            placeholder={t('modelPanel.systemPromptPlaceholder')}
            className="selectable block max-h-48 min-h-[4.5rem] w-full resize-y rounded-lg border border-edge bg-raised px-2.5 py-2 text-[13px] leading-normal outline-none transition-colors focus:border-faint"
            value={params.systemPrompt}
            onChange={(event) => change({ systemPrompt: event.target.value })}
          />
        )}
      </Field>

      <Disclosure title={t('modelPanel.more')}>
        <div className="flex flex-col gap-5 pt-3">
          <Field
            label={t('modelPanel.temperature')}
            value={formatFixed(params.temperature, 2)}
            hint={t('modelPanel.temperatureHint')}
          >
            {() => (
              <Slider
                label={t('modelPanel.temperature')}
                min={0}
                max={2}
                step={0.05}
                value={params.temperature}
                onChange={(temperature) => change({ temperature })}
              />
            )}
          </Field>
          <Field
            label={t('modelPanel.topP')}
            value={formatFixed(params.topP, 2)}
            hint={t('modelPanel.topPHint')}
          >
            {() => (
              <Slider
                label={t('modelPanel.topP')}
                min={0}
                max={1}
                step={0.01}
                value={params.topP}
                onChange={(topP) => change({ topP })}
              />
            )}
          </Field>
          <Button variant="ghost" className="self-start" onClick={() => resetParams(model)}>
            {t('modelPanel.reset')}
          </Button>
        </div>
      </Disclosure>

      {remote ? (
        <RemoteServer engine={engine} />
      ) : (
        <>
          <LocalApi engine={engine} />
          <EngineLog />
        </>
      )}
    </div>
  )
}

/** Where a model on another computer is reached. */
function RemoteServer({ engine }: { engine: ReadyEngine }) {
  const { api } = engine
  return (
    <section>
      <h3 className="font-medium">{t('modelPanel.server')}</h3>
      <p className="mt-0.5 text-soft">{t('modelPanel.serverIntro')}</p>
      <div className="mt-3 flex flex-col gap-2">
        <CopyRow
          label={t('modelPanel.apiAddress')}
          copyLabel={t('modelPanel.copyApiAddress')}
          value={api.baseUrl}
        />
        <CopyRow
          label={t('modelPanel.apiModel')}
          copyLabel={t('modelPanel.copyApiModel')}
          value={api.modelId}
        />
      </div>
    </section>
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
 *
 * llama.cpp sets the context aside as the model loads, so a larger one than
 * it loaded with takes effect when the model loads again; a smaller one at once.
 */
function ContextField({ engine, contextLength, onChange }: ContextFieldProps) {
  const { model } = engine.target
  const selected = contextMemory(engine, contextLength)
  const needsReload = engine.contextSize !== null && contextLength > engine.contextSize
  const hint = needsReload
    ? t('modelPanel.contextHintReload', {
        loaded: formatTokensShort(engine.contextSize ?? 0),
      })
    : !selected
      ? t('modelPanel.contextHint')
      : selected.fits || selected.spareBytes === null
        ? t('modelPanel.contextHintMemory')
        : t('modelPanel.contextHintOver', {
            needed: formatBytes(selected.neededBytes),
            spare: formatBytes(selected.spareBytes),
          })

  return (
    <Field label={t('modelPanel.context')} hint={hint} warn={selected !== null && !selected.fits}>
      {(id) => (
        <div className="flex gap-2">
          <Select
            id={id}
            className="min-w-0 flex-1"
            value={contextLength}
            onChange={(event) => onChange(Number(event.target.value))}
          >
            {withCurrent(contextLengthOptions(model.contextWindow), contextLength).map((length) => (
              <option key={length} value={length}>
                {describeContext(length, contextMemory(engine, length))}
              </option>
            ))}
          </Select>
          {needsReload && (
            <Button className="shrink-0" onClick={() => void reloadModel()}>
              {t('modelPanel.reload')}
            </Button>
          )}
        </div>
      )}
    </Field>
  )
}

/** "8k tokens · 168 MB", marked when a chat that long would not fit in memory. */
function describeContext(length: number, memory: ContextMemory | null): string {
  const tokens = t('modelPanel.tokens', { count: formatTokensShort(length) })
  if (!memory) return tokens
  const size = formatBytes(memory.neededBytes)
  return `${tokens} · ${memory.fits ? size : t('modelPanel.overMemory', { size })}`
}

/** The select's value for "No limit"; every other value is a token count. */
const NO_LIMIT = 'none'

interface ThinkingLimitFieldProps {
  model: ModelInfo
  params: GenerationParams
  onChange: (thinkingLimit: number | null) => void
}

/**
 * A cap on how long the model thinks, so a long think cannot use up the reply.
 * Shown while thinking is on and the reply is long enough to share.
 */
function ThinkingLimitField({ model, params, onChange }: ThinkingLimitFieldProps) {
  const options = thinkingLimitOptions(params.replyLength)
  if (!model.capabilities.reasoning || !params.reasoning.enabled || options.length === 0) {
    return null
  }
  const limit = params.thinkingLimit
  const hint =
    limit === null
      ? t('modelPanel.thinkingLimitHintNone')
      : t('modelPanel.thinkingLimitHint', {
          limit: formatTokensShort(limit),
          answer: formatTokensShort(params.replyLength - limit),
        })

  return (
    <Field label={t('modelPanel.thinkingLimit')} hint={hint}>
      {(id) => (
        <Select
          id={id}
          value={limit ?? NO_LIMIT}
          onChange={(event) => {
            const { value } = event.target
            onChange(value === NO_LIMIT ? null : Number(value))
          }}
        >
          <option value={NO_LIMIT}>{t('modelPanel.thinkingLimitNone')}</option>
          {(limit === null ? options : withCurrent(options, limit)).map((option) => (
            <option key={option} value={option}>
              {t('modelPanel.tokens', { count: formatTokensShort(option) })}
            </option>
          ))}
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
      : [{ value: 'on', label: t('modelPanel.thinkingOn') }]
  const options = support.canDisable
    ? [{ value: OFF, label: t('modelPanel.thinkingOff') }, ...levels]
    : levels
  const current = choice.enabled ? (choice.effort ?? 'on') : OFF

  return (
    <Field label={t('modelPanel.thinking')} hint={t('modelPanel.thinkingHint')}>
      {() => (
        <Segmented
          label={t('modelPanel.thinking')}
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
      <h3 className="font-medium">{t('modelPanel.localApi')}</h3>
      <p className="mt-0.5 text-soft">{t('modelPanel.localApiIntro')}</p>
      <dl className="mt-2.5 overflow-hidden rounded-lg border border-edge bg-raised">
        <CopyRow
          label={t('modelPanel.apiAddress')}
          copyLabel={t('modelPanel.copyApiAddress')}
          value={api.baseUrl}
        />
        <CopyRow
          label={t('modelPanel.apiModel')}
          copyLabel={t('modelPanel.copyApiModel')}
          value={api.modelId}
        />
      </dl>
      {api.usingFallbackPort && (
        <p className="mt-2 text-warn">
          {t('modelPanel.fallbackPort', { preferred: preferredPort, port: api.port })}
        </p>
      )}
    </section>
  )
}

interface CopyRowProps {
  label: string
  /** Names the copy button, as a whole phrase: "Copy address". */
  copyLabel: string
  value: string
}

function CopyRow({ label, copyLabel, value }: CopyRowProps) {
  return (
    <div className="flex h-9 items-center gap-2 border-edge border-t pe-1 ps-2.5 first:border-t-0">
      <dt className="w-14 shrink-0 text-soft">{label}</dt>
      <dd className="selectable min-w-0 flex-1 truncate font-mono text-[12px]" title={value}>
        {value}
      </dd>
      <CopyButton text={value} label={copyLabel} />
    </div>
  )
}

function EngineLog() {
  const [lines, setLines] = useState<string[] | null>(null)
  const load = () => void window.studio.engine.log().then(setLines)
  return (
    <Disclosure title={t('modelPanel.engineLog')} onOpen={load}>
      <div className="mt-2 rounded-lg border border-edge bg-raised">
        <pre className="selectable max-h-64 overflow-auto p-2.5 font-mono text-[11px] text-soft leading-relaxed">
          {lines === null
            ? t('modelPanel.engineLogLoading')
            : lines.join('\n') || t('modelPanel.engineLogEmpty')}
        </pre>
        <div className="flex justify-end gap-1 border-edge border-t p-1">
          <Button variant="ghost" onClick={load}>
            {t('modelPanel.engineLogRefresh')}
          </Button>
          <CopyButton text={(lines ?? []).join('\n')} label={t('modelPanel.engineLogCopy')} />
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
        className="-ms-1 flex h-7 items-center gap-1 rounded-md px-1 font-medium transition-colors hover:text-ink"
      >
        <ChevronRight
          size={14}
          className={clsx(
            'text-soft transition-transform duration-150',
            open ? 'rotate-90' : 'rtl:rotate-180',
          )}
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
