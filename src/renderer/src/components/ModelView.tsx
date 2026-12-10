/** Choosing a model: pick a folder, review what was found, add an adapter, load. */

import { formatBytes, formatCount, formatSeconds, formatTokensShort } from '@shared/format'
import { t } from '@shared/i18n'
import type {
  AdapterInfo,
  EngineState,
  Issue,
  LoadTarget,
  ModelInfo,
  RecentModel,
} from '@shared/types'
import clsx from 'clsx'
import { ArrowLeft, FolderOpen, Plus, TriangleAlert, X } from 'lucide-react'
import { type ReactNode, useEffect, useState } from 'react'
import { describeModelFormat, describeTarget, tildePath } from '../lib/describe'
import {
  chooseAdapter,
  chooseModel,
  chooseRecentModel,
  clearCandidate,
  loadCandidate,
  removeAdapter,
  setModelViewOpen,
  unloadModel,
  useStudio,
} from '../state/store'
import { DisclaimerNote } from './AboutDialog'
import { Button, ErrorNote, IconButton, ProgressBar, StatusDot, type Tone } from './ui'

export function ModelView() {
  const engine = useStudio((state) => state.engine)
  const candidate = useStudio((state) => state.candidate)
  const hasChat = useStudio((state) => state.activeChatId !== null)

  return (
    <div className="relative flex min-w-0 flex-1 flex-col overflow-y-auto">
      {(engine.phase === 'ready' || hasChat) && (
        <IconButton
          label={t('common.close')}
          className="absolute top-3 end-4"
          onClick={() => setModelViewOpen(false)}
        >
          <X size={16} />
        </IconButton>
      )}
      <div className="m-auto w-full max-w-[560px] px-6 py-10">
        {engine.phase === 'loading' ? (
          <LoadingCard target={engine.target} startedAt={engine.startedAt} />
        ) : candidate ? (
          <CandidateCard target={candidate} engine={engine} />
        ) : (
          <Chooser engine={engine} />
        )}
      </div>
    </div>
  )
}

// --- Step 1: pick a folder ------------------------------------------------------

function Chooser({ engine }: { engine: EngineState }) {
  const recent = useStudio((state) => state.settings.recentModels)
  const home = useStudio((state) => state.app?.homeDir ?? '')
  const loaded = engine.phase === 'ready' ? engine.target : null

  return (
    <div className="animate-fade-in">
      <div className="text-center">
        <h1 className="font-semibold text-[26px] tracking-[-0.02em]">{t('chooser.title')}</h1>
        <p className="mx-auto mt-2 max-w-sm text-[14px] text-soft">{t('chooser.intro')}</p>
        <Button variant="primary" size="lg" className="mt-6" onClick={() => void chooseModel()}>
          <FolderOpen size={16} />
          {t('chooser.chooseFolder')}
        </Button>
      </div>

      {loaded && (
        <Section title={t('chooser.loadedNow')}>
          <div className="flex items-center gap-3 px-4 py-3">
            <StatusDot tone="ok" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-[14px]">{describeTarget(loaded)}</p>
              <p className="text-soft">
                {t('chooser.inMemory', { size: formatBytes(loaded.model.sizeBytes) })}
              </p>
            </div>
            <Button onClick={() => void unloadModel()}>{t('chooser.unload')}</Button>
          </div>
        </Section>
      )}

      {recent.length > 0 && (
        <Section title={t('chooser.recent')}>
          {recent.map((model) => (
            <RecentRow key={`${model.modelPath}|${model.adapterPath}`} model={model} home={home} />
          ))}
        </Section>
      )}

      <DisclaimerNote />
    </div>
  )
}

function RecentRow({ model, home }: { model: RecentModel; home: string }) {
  return (
    <button
      type="button"
      onClick={() => void chooseRecentModel(model)}
      className="flex w-full items-center gap-3 border-edge border-t px-4 py-3 text-start transition-colors first:border-t-0 hover:bg-hover"
    >
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-[14px]">
          {model.modelName}
          {model.adapterName && (
            <span className="font-normal text-soft"> + {model.adapterName}</span>
          )}
        </p>
        <p className="technical truncate text-faint">{tildePath(model.modelPath, home)}</p>
      </div>
      <span className="shrink-0 text-soft tabular-nums">{formatBytes(model.sizeBytes)}</span>
    </button>
  )
}

// --- Step 2: review and load ----------------------------------------------------

function CandidateCard({ target, engine }: { target: LoadTarget; engine: EngineState }) {
  const { model, adapter } = target
  const home = useStudio((state) => state.app?.homeDir ?? '')
  const issues = [...model.issues, ...(adapter?.issues ?? [])]
  const blocked = issues.some((issue) => issue.level === 'error')
  const failure =
    engine.phase === 'failed' && engine.target.model.path === model.path ? engine.error : null

  return (
    <div className="animate-fade-in">
      <button
        type="button"
        onClick={clearCandidate}
        className="-ms-1.5 mb-3 flex h-7 items-center gap-1 rounded-md px-1.5 text-soft transition-colors hover:text-ink"
      >
        <ArrowLeft size={14} className="rtl:rotate-180" />
        {t('modelReview.back')}
      </button>

      <div className="overflow-hidden rounded-2xl border border-edge bg-raised">
        <div className="px-5 pt-5 pb-4">
          <h1 className="selectable break-words font-semibold text-[19px] tracking-[-0.01em]">
            {model.name}
          </h1>
          <button
            type="button"
            title={t('modelReview.showInFolder')}
            onClick={() => void window.studio.shell.showInFolder(model.path)}
            className="technical mt-0.5 max-w-full truncate text-start text-faint hover:text-soft"
          >
            {tildePath(model.path, home)}
          </button>
          <ModelFacts model={model} />
        </div>

        {model.format === 'mlx' && <AdapterRow adapter={adapter} />}

        {(issues.length > 0 || failure) && (
          <div className="flex flex-col gap-2.5 border-edge border-t px-5 py-4">
            {failure && <ErrorNote error={failure} />}
            {issues.map((issue) => (
              <IssueNote key={issue.message} issue={issue} />
            ))}
          </div>
        )}

        <div className="flex justify-end gap-2 border-edge border-t bg-surface/60 px-5 py-3.5">
          <Button
            variant="primary"
            size="lg"
            disabled={blocked}
            onClick={() => void loadCandidate()}
          >
            {failure ? t('modelReview.tryAgain') : t('modelReview.load')}
          </Button>
        </div>
      </div>
    </div>
  )
}

function ModelFacts({ model }: { model: ModelInfo }) {
  const abilities = [
    model.capabilities.reasoning && t('modelReview.supportsThinking'),
    model.capabilities.vision && t('modelReview.supportsImages'),
    model.capabilities.tools && t('modelReview.supportsTools'),
  ].filter(Boolean)
  const fit: Record<string, { tone: Tone; label: string }> = {
    fits: { tone: 'ok', label: t('modelReview.fits') },
    tight: { tone: 'warn', label: t('modelReview.tightFit') },
    'too-large': { tone: 'danger', label: t('modelReview.tooLarge') },
  }
  const memory = model.memory ? fit[model.memory.fit] : undefined

  return (
    <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[13px]">
      <Fact label={t('modelReview.format')}>{describeModelFormat(model)}</Fact>
      {model.architecture && (
        <Fact label={t('modelReview.architecture')}>{model.architecture}</Fact>
      )}
      <Fact label={t('modelReview.size')}>
        <span className="flex items-center gap-2">
          {formatBytes(model.sizeBytes)}
          {memory && (
            <span className="flex items-center gap-1.5 text-soft">
              <StatusDot tone={memory.tone} />
              {memory.label}
            </span>
          )}
        </span>
      </Fact>
      {model.contextWindow && (
        <Fact label={t('modelReview.context')}>
          {t('modelReview.contextValue', { count: formatTokensShort(model.contextWindow) })}
        </Fact>
      )}
      {abilities.length > 0 && (
        <Fact label={t('modelReview.supports')}>{abilities.join(', ')}</Fact>
      )}
    </dl>
  )
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="text-soft">{label}</dt>
      <dd className="selectable min-w-0">{children}</dd>
    </>
  )
}

function AdapterRow({ adapter }: { adapter: AdapterInfo | null }) {
  return (
    <div className="flex items-center gap-3 border-edge border-t px-5 py-3.5">
      <div className="min-w-0 flex-1">
        <p className="text-soft">{t('modelReview.adapter')}</p>
        {adapter ? (
          <p className="truncate text-[14px]">
            <span className="font-medium">{adapter.name}</span>
            <span className="text-soft"> · {describeAdapter(adapter)}</span>
          </p>
        ) : (
          <p className="text-[14px] text-faint">{t('modelReview.noAdapter')}</p>
        )}
      </div>
      {adapter ? (
        <Button variant="ghost" onClick={removeAdapter}>
          {t('modelReview.removeAdapter')}
        </Button>
      ) : (
        <Button onClick={() => void chooseAdapter()}>
          <Plus size={14} />
          {t('modelReview.addAdapter')}
        </Button>
      )}
    </div>
  )
}

function describeAdapter(adapter: AdapterInfo): string {
  const kind = adapter.kind === 'lora' ? 'LoRA' : adapter.kind === 'dora' ? 'DoRA' : adapter.kind
  return [
    adapter.rank ? describeRank(kind, adapter.rank) : kind,
    adapter.targetCount > 0
      ? t('modelReview.adapterLayers', { count: formatCount(adapter.targetCount) })
      : null,
    formatBytes(adapter.sizeBytes),
  ]
    .filter(Boolean)
    .join(' · ')
}

/** "LoRA rank 8", or "Adapter rank 8" when the adapter does not say what kind it is. */
function describeRank(kind: string | null, rank: number): string {
  return kind === null
    ? t('modelReview.adapterRank', { rank })
    : t('modelReview.adapterKindRank', { kind, rank })
}

function IssueNote({ issue }: { issue: Issue }) {
  const blocking = issue.level === 'error'
  return (
    <div className="flex gap-2.5 text-[13px]">
      <TriangleAlert
        size={15}
        className={clsx('mt-0.5 shrink-0', blocking ? 'text-danger' : 'text-warn')}
      />
      <div className="selectable min-w-0">
        <p className="font-medium">{issue.message}</p>
        {issue.hint && <p className="text-soft">{issue.hint}</p>}
      </div>
    </div>
  )
}

// --- Step 3: loading ------------------------------------------------------------

function LoadingCard({ target, startedAt }: { target: LoadTarget; startedAt: number }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  const seconds = Math.max(0, (now - startedAt) / 1000)

  return (
    <div className="animate-fade-in rounded-2xl border border-edge bg-raised p-5">
      <h1 className="break-words font-semibold text-[19px] tracking-[-0.01em]">
        {describeTarget(target)}
      </h1>
      <p className="mt-1 text-soft tabular-nums">
        {t('modelLoading.progress', { size: formatBytes(target.model.sizeBytes) })}
        {seconds >= 1 && ` · ${formatSeconds(Math.floor(seconds))}`}
      </p>
      <div className="mt-5">
        <ProgressBar />
      </div>
      <div className="mt-5 flex justify-end">
        <Button onClick={() => void unloadModel()}>{t('common.cancel')}</Button>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-9">
      <h2 className="mb-2 px-1 font-medium text-[12px] text-soft">{title}</h2>
      <div className="overflow-hidden rounded-2xl border border-edge bg-raised">{children}</div>
    </section>
  )
}
