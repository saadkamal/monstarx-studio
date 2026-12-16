/**
 * Choosing a model: download one from the list or pick a folder, review what
 * was found, add an adapter, load.
 */

import {
  formatBillions,
  formatBytes,
  formatCount,
  formatDate,
  formatPercent,
  formatSeconds,
  formatTimeLeft,
  formatTokensShort,
} from '@shared/format'
import { t } from '@shared/i18n'
import { memoryFit } from '@shared/memory'
import { type YourModel, yourModels } from '@shared/models'
import type {
  AdapterInfo,
  CatalogCapabilities,
  CatalogModel,
  EngineState,
  InstallStep,
  Issue,
  LibraryState,
  LoadTarget,
  MemoryFit,
  ModelInfo,
  ModelStrength,
} from '@shared/types'
import clsx from 'clsx'
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Download,
  Eye,
  FileBox,
  FolderOpen,
  Info,
  Lightbulb,
  type LucideIcon,
  Network,
  Plus,
  Trash2,
  TriangleAlert,
  Wrench,
  X,
} from 'lucide-react'
import { type ReactNode, useEffect, useState } from 'react'
import { describeModelFormat, describeServerKind, describeTarget, tildePath } from '../lib/describe'
import {
  type CatalogRow,
  catalogRows,
  downloadFraction,
  listedModel,
  secondsLeft,
} from '../lib/library'
import {
  cancelDownload,
  chooseAdapter,
  chooseModel,
  chooseModelsFolder,
  clearCandidate,
  deleteModel,
  downloadModel,
  forgetModel,
  loadCandidate,
  openModel,
  reconnectRemote,
  removeAdapter,
  setConnectOpen,
  setModelViewOpen,
  showModelsFolder,
  unloadModel,
  useStudio,
} from '../state/store'
import { DisclaimerNote } from './AboutDialog'
import { useParams } from './Composer'
import { MemorySaverField } from './MemorySaverField'
import {
  Button,
  ErrorNote,
  IconButton,
  ProgressBar,
  SentenceWithLink,
  StatusDot,
  type Tone,
} from './ui'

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
      <div className="m-auto w-full max-w-[600px] px-6 py-10">
        {engine.phase === 'loading' ? (
          <LoadingCard
            target={engine.target}
            startedAt={engine.startedAt}
            setup={engine.setup}
            stage={engine.memorySaverStage}
          />
        ) : candidate ? (
          <CandidateCard target={candidate} engine={engine} />
        ) : (
          <Chooser engine={engine} />
        )}
      </div>
    </div>
  )
}

// --- Step 1: pick a model ------------------------------------------------------

function Chooser({ engine }: { engine: EngineState }) {
  const recent = useStudio((state) => state.settings.recentModels)
  const library = useStudio((state) => state.library)
  const home = useStudio((state) => state.app?.homeDir ?? '')
  // llama.cpp runs a GGUF file; MLX a model folder.
  const runsFiles = useStudio((state) => state.app?.engine === 'llama')
  const loaded = engine.phase === 'ready' ? engine.target : null
  const models = yourModels(recent, library?.models ?? [])

  return (
    <div className="animate-fade-in">
      <div className="text-center">
        <h1 className="font-semibold text-[26px] tracking-[-0.02em]">{t('chooser.title')}</h1>
        <p className="mx-auto mt-2 max-w-md text-[14px] text-soft">
          {runsFiles ? t('chooser.introGguf') : t('chooser.intro')}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button size="lg" onClick={() => void chooseModel()}>
            {runsFiles ? <FileBox size={16} /> : <FolderOpen size={16} />}
            {runsFiles ? t('chooser.chooseFile') : t('chooser.chooseFolder')}
          </Button>
          <Button size="lg" onClick={() => setConnectOpen(true)}>
            <Network size={16} />
            {t('chooser.connect')}
          </Button>
        </div>
      </div>

      {loaded && (
        <Section title={t('chooser.loadedNow')}>
          <div className="flex items-center gap-3 px-4 py-3">
            <StatusDot tone="ok" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-[14px]">{describeTarget(loaded)}</p>
              <p className="truncate text-soft">
                {loaded.model.remote
                  ? t('chooser.onComputer', { host: loaded.model.remote.host })
                  : t('chooser.inMemory', { size: formatBytes(loaded.model.sizeBytes) })}
              </p>
            </div>
            <Button onClick={() => void unloadModel()}>
              {loaded.model.remote ? t('chooser.disconnect') : t('chooser.unload')}
            </Button>
          </div>
        </Section>
      )}

      {models.length > 0 && (
        <Section title={t('chooser.yourModels')}>
          {models.map((model) => (
            <YourModelRow
              key={model.key}
              model={model}
              home={home}
              loaded={model.modelPath === loaded?.model.path}
            />
          ))}
        </Section>
      )}

      {library && library.catalog.length > 0 && <DownloadList library={library} home={home} />}

      <DisclaimerNote />
    </div>
  )
}

const CONFIRM_DELETE_FOR_MS = 3000

function YourModelRow({
  model,
  home,
  loaded,
}: {
  model: YourModel
  home: string
  loaded: boolean
}) {
  // Deleting takes two clicks; the second must come while "Delete" is showing.
  const [confirming, setConfirming] = useState(false)
  useEffect(() => {
    if (!confirming) return
    const timer = setTimeout(() => setConfirming(false), CONFIRM_DELETE_FOR_MS)
    return () => clearTimeout(timer)
  }, [confirming])

  return (
    <div className="group flex items-center gap-1 border-edge border-t pe-3 transition-colors first:border-t-0 hover:bg-hover">
      <button
        type="button"
        onClick={() =>
          model.remote
            ? reconnectRemote(model.remote.baseUrl, model.remote.modelId)
            : void openModel(model.modelPath, model.adapterPath)
        }
        className="flex min-w-0 flex-1 items-center gap-3 py-3 ps-4 text-start"
      >
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-[14px]">
            {model.name}
            {model.adapterName && (
              <span className="font-normal text-soft"> + {model.adapterName}</span>
            )}
          </p>
          {model.remote ? (
            <p className="flex min-w-0 items-center gap-1.5 text-faint">
              <Network size={12} className="shrink-0" />
              <span className="truncate">
                {describeServerKind(model.remote.kind)} · <span dir="ltr">{model.remote.host}</span>
              </span>
            </p>
          ) : (
            <p className="technical truncate text-faint">{tildePath(model.modelPath, home)}</p>
          )}
        </div>
        {!model.remote && (
          <span className="shrink-0 text-soft tabular-nums">{formatBytes(model.sizeBytes)}</span>
        )}
      </button>
      {model.inModelsFolder &&
        !loaded &&
        (confirming ? (
          <button
            type="button"
            onClick={() => deleteModel(model.modelPath)}
            className="h-6 shrink-0 rounded-md px-1.5 font-medium text-[12px] text-danger hover:bg-danger/10"
          >
            {t('chooser.confirmDelete')}
          </button>
        ) : (
          <IconButton
            label={t('chooser.deleteModel')}
            className="size-7! opacity-0 focus-visible:opacity-100 group-hover:opacity-100"
            onClick={() => setConfirming(true)}
          >
            <Trash2 size={14} />
          </IconButton>
        ))}
      {/* The app deletes no files outside the models folder; it only stops listing them. */}
      {!model.inModelsFolder && !loaded && (
        <IconButton
          label={t('chooser.removeFromList')}
          className="size-7! opacity-0 focus-visible:opacity-100 group-hover:opacity-100"
          onClick={() => forgetModel(model.modelPath, model.adapterPath)}
        >
          <X size={14} />
        </IconButton>
      )}
    </div>
  )
}

function DownloadList({ library, home }: { library: LibraryState; home: string }) {
  const [showTooLarge, setShowTooLarge] = useState(false)
  const { rows, tooLarge } = catalogRows(library)
  const busy = Object.values(library.downloads).some(
    (download) => download.phase === 'downloading' || download.phase === 'waiting',
  )

  return (
    <section className="mt-9">
      <h2 className="mb-2 px-1 font-medium text-[12px] text-soft">{t('download.title')}</h2>
      <div className="overflow-hidden rounded-2xl border border-edge bg-raised">
        {rows.map((row) => (
          <CatalogEntry key={row.model.id} row={row} />
        ))}
        {showTooLarge && tooLarge.map((row) => <CatalogEntry key={row.model.id} row={row} />)}
        {tooLarge.length > 0 && (
          <button
            type="button"
            aria-expanded={showTooLarge}
            onClick={() => setShowTooLarge(!showTooLarge)}
            className="flex w-full items-center gap-1.5 border-edge border-t px-4 py-2.5 text-start text-soft transition-colors hover:text-ink"
          >
            <ChevronDown
              size={14}
              className={clsx('transition-transform duration-150', showTooLarge && 'rotate-180')}
            />
            {showTooLarge
              ? t('download.showLess')
              : t('download.showMore', { count: tooLarge.length })}
          </button>
        )}
      </div>
      <p className="mt-2 px-1 text-[12.5px] text-faint">
        <SentenceWithLink
          sentence={(folder) => t('download.savedIn', { folder })}
          link={tildePath(library.folder, home)}
          href={encodeURI(`file://${library.folder}`)}
          title={t('modelReview.showInFolder')}
          onClick={showModelsFolder}
        />{' '}
        <button
          type="button"
          disabled={busy}
          title={busy ? t('download.changeFolderBusy') : undefined}
          onClick={chooseModelsFolder}
          className="text-soft underline-offset-2 hover:text-ink hover:underline disabled:pointer-events-none disabled:opacity-50"
        >
          {t('download.changeFolder')}
        </button>
      </p>
    </section>
  )
}

function fitLabel(fit: MemoryFit): { tone: Tone; label: string } {
  switch (fit) {
    case 'fits':
      return { tone: 'ok', label: t('modelReview.fits') }
    case 'tight':
      return { tone: 'warn', label: t('modelReview.tightFit') }
    case 'partial':
      return { tone: 'warn', label: t('modelReview.partialFit') }
    case 'too-large':
      return { tone: 'danger', label: t('modelReview.tooLarge') }
  }
}

function strengthLabel(strength: ModelStrength): string {
  return t(`download.strength.${strength}`)
}

function CatalogEntry({ row }: { row: CatalogRow }) {
  const { model, download, fit } = row
  const [open, setOpen] = useState(false)
  const memory = row.memorySaver
    ? { tone: 'ok' as const, label: t('memorySaver.label') }
    : fit
      ? fitLabel(fit)
      : null
  const failed = download?.phase === 'failed' ? download.error : null

  return (
    <div className="border-edge border-t first:border-t-0">
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          type="button"
          aria-expanded={open}
          title={open ? t('download.hideDetails') : t('download.showDetails')}
          onClick={() => setOpen(!open)}
          className="min-w-0 flex-1 text-start"
        >
          <span className="flex items-center gap-2">
            <span className="truncate font-medium text-[14px]">{model.name}</span>
            <CapabilityIcons capabilities={model.capabilities} />
            <ChevronDown
              size={13}
              className={clsx(
                'shrink-0 text-faint transition-transform duration-150',
                open && 'rotate-180',
              )}
            />
          </span>
          {failed ? (
            <span className="block truncate text-danger">{failed.message}</span>
          ) : download ? (
            <span className="block truncate text-soft tabular-nums">{describeDownload(row)}</span>
          ) : (
            <span className="block truncate text-soft">
              {model.maker} · {strengthLabel(model.strength)} · {model.license}
            </span>
          )}
        </button>
        {/* A downloaded model shows its size under Your models, as the files on disk. */}
        {!download && !row.path && (
          <span
            className="flex shrink-0 items-center gap-1.5 text-soft tabular-nums"
            title={memory?.label}
          >
            {memory && <StatusDot tone={memory.tone} />}
            {formatBytes(model.sizeBytes)}
          </span>
        )}
        <DownloadAction row={row} />
      </div>
      {failed?.hint && <p className="-mt-2 px-4 pb-3 text-[12.5px] text-soft">{failed.hint}</p>}
      {download && !failed && (
        <div className="-mt-0.5 px-4 pb-3">
          <ProgressBar value={downloadFraction(download)} label={model.name} />
        </div>
      )}
      {open && (
        <div className="animate-fade-in border-edge border-t bg-surface/60 px-4 py-4">
          <ModelDetails model={model} memory={memory} />
        </div>
      )}
    </div>
  )
}

const CAPABILITIES: { key: keyof CatalogCapabilities; icon: LucideIcon; label: () => string }[] = [
  { key: 'thinking', icon: Lightbulb, label: () => t('modelReview.supportsThinking') },
  { key: 'vision', icon: Eye, label: () => t('modelReview.supportsImages') },
  { key: 'tools', icon: Wrench, label: () => t('modelReview.supportsTools') },
]

/** Small icons for what a model can do, each named by its tooltip. */
function CapabilityIcons({ capabilities }: { capabilities: CatalogCapabilities }) {
  const shown = CAPABILITIES.filter(({ key }) => capabilities[key])
  if (shown.length === 0) return null
  return (
    <span className="flex shrink-0 items-center gap-1.5 text-faint">
      {shown.map(({ key, icon: Icon, label }) => (
        <span key={key} role="img" aria-label={label()} title={label()}>
          <Icon size={13} />
        </span>
      ))}
    </span>
  )
}

/** What a model in the list is: its card's description and the facts that tell models apart. */
function ModelDetails({
  model,
  memory,
}: {
  model: CatalogModel
  memory: { tone: Tone; label: string } | null
}) {
  const supported = CAPABILITIES.filter(({ key }) => model.capabilities[key])
  return (
    <div className="text-[13px]">
      {/* Descriptions come from the model cards, which are in English. */}
      <p lang="en" dir="ltr" className="selectable text-ink leading-relaxed">
        {model.description}
      </p>
      <dl className="mt-3.5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
        <Fact label={t('download.madeBy')}>{model.maker}</Fact>
        <Fact label={t('download.released')}>{formatDate(model.released)}</Fact>
        <Fact label={t('download.parameters')}>{describeParameters(model)}</Fact>
        {model.contextWindow && (
          <Fact label={t('modelReview.context')}>
            {t('modelReview.contextValue', { count: formatTokensShort(model.contextWindow) })}
          </Fact>
        )}
        {supported.length > 0 && (
          <Fact label={t('modelReview.supports')}>
            <span className="flex flex-wrap gap-x-3 gap-y-1">
              {supported.map(({ key, icon: Icon, label }) => (
                <span key={key} className="flex items-center gap-1.5">
                  <Icon size={13} className="text-soft" />
                  {label()}
                </span>
              ))}
            </span>
          </Fact>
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
        <Fact label={t('download.license')}>{model.license}</Fact>
        <Fact label={t('download.original')}>
          <HubLink path={model.sourceRepo} title={t('download.sourceLink')}>
            {model.sourceRepo}
          </HubLink>
        </Fact>
        <Fact label={t('download.files')}>
          <HubLink path={`${model.repo}/tree/${model.revision}`}>{model.repo}</HubLink>
        </Fact>
      </dl>
    </div>
  )
}

/** "35B", or "35B, 3B active" for a model that uses part of itself per token. */
function describeParameters({ parameters: { total, active } }: CatalogModel): string {
  return active === null
    ? formatBillions(total)
    : t('download.parametersActive', {
        total: formatBillions(total),
        active: formatBillions(active),
      })
}

/** A link to a page on Hugging Face, opened in the browser. */
function HubLink({ path, title, children }: { path: string; title?: string; children: ReactNode }) {
  return (
    <a
      href={`https://huggingface.co/${path}`}
      target="_blank"
      rel="noreferrer"
      title={title}
      dir="ltr"
      className="inline-flex max-w-full items-center gap-0.5 break-all text-soft underline decoration-edge underline-offset-2 transition-colors hover:text-ink hover:decoration-current"
    >
      {children}
      <ArrowUpRight size={12} className="shrink-0" />
    </a>
  )
}

/** "45% · 52 MB/s · 4 min left", or where a stopped download stands. */
function describeDownload({ download }: CatalogRow): string {
  if (!download) return ''
  const percent = formatPercent(downloadFraction(download))
  if (download.phase === 'waiting') return t('download.waiting')
  if (download.phase === 'paused' || download.phase === 'failed') {
    return t('download.paused', { percent })
  }
  if (!download.bytesPerSecond) return percent
  const speed = t('download.speed', { size: formatBytes(download.bytesPerSecond) })
  const left = secondsLeft(download)
  const progress = t('download.progress', { percent, speed })
  return left === null
    ? progress
    : `${progress} · ${t('download.timeLeft', { time: formatTimeLeft(left) })}`
}

function DownloadAction({ row }: { row: CatalogRow }) {
  const { model, download, path } = row
  if (path) {
    return <Button onClick={() => void openModel(path)}>{t('download.open')}</Button>
  }
  if (!download) {
    return (
      <Button onClick={() => downloadModel(model.id)}>
        <Download size={14} />
        {t('download.button')}
      </Button>
    )
  }
  const resumeLabel = download.phase === 'failed' ? t('download.retry') : t('download.resume')
  return (
    <div className="flex shrink-0 items-center gap-1">
      {(download.phase === 'paused' || download.phase === 'failed') && (
        <Button onClick={() => downloadModel(model.id)}>{resumeLabel}</Button>
      )}
      <IconButton label={t('download.cancel')} onClick={() => cancelDownload(model.id)}>
        <X size={15} />
      </IconButton>
    </div>
  )
}

// --- Step 2: review and load ----------------------------------------------------

function CandidateCard({ target, engine }: { target: LoadTarget; engine: EngineState }) {
  const { model, adapter } = target
  const home = useStudio((state) => state.app?.homeDir ?? '')
  const budget = useParams(model).memorySaverGB ?? 0
  const issues = [
    ...model.issues.filter((issue) => !budget || !issue.fullMemory),
    // Without the model there is nothing to check its adapter against.
    ...(model.missing ? [] : (adapter?.issues ?? [])),
  ]
  const blocked = (!!budget && !!adapter) || issues.some((issue) => issue.level === 'error')
  const listed = useStudio((state) => listedModel(state.library, model.path))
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
          {listed && (
            <p
              lang="en"
              dir="ltr"
              className="selectable mt-3 text-[13px] text-soft leading-relaxed"
            >
              {listed.description}
            </p>
          )}
          {!model.missing && <ModelFacts model={model} listed={listed} budget={budget} />}
        </div>

        {model.supportsMemorySaver && (
          <div className="border-edge border-t px-5 py-3">
            <MemorySaverField
              target={target}
              canClear={engine.phase !== 'ready' || engine.target.model.path !== model.path}
            />
          </div>
        )}
        {(model.format === 'mlx' || model.format === 'gguf') && <AdapterRow adapter={adapter} />}

        {(issues.length > 0 || failure || model.needsEngineSetup) && (
          <div className="flex flex-col gap-2.5 border-edge border-t px-5 py-4">
            {failure && <ErrorNote error={failure} />}
            {issues.map((issue) => (
              <IssueNote key={issue.message} issue={issue} />
            ))}
            {model.needsEngineSetup && (
              <div className="flex gap-2.5 text-[13px]">
                <Info size={15} className="mt-0.5 shrink-0 text-soft" />
                <p className="selectable min-w-0 text-soft">{t('modelReview.engineSetup')}</p>
              </div>
            )}
          </div>
        )}

        <div className="flex justify-end gap-2 border-edge border-t bg-surface/60 px-5 py-3.5">
          {model.missing && (
            <Button
              size="lg"
              onClick={() => {
                forgetModel(model.path, adapter?.path ?? null)
                clearCandidate()
              }}
            >
              {t('chooser.removeFromList')}
            </Button>
          )}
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

/** The facts about a model folder, with what the download list knows when it came from there. */
function ModelFacts({
  model,
  listed,
  budget,
}: {
  model: ModelInfo
  listed: CatalogModel | null
  budget: number
}) {
  const abilities = [
    model.capabilities.reasoning && t('modelReview.supportsThinking'),
    !budget && model.capabilities.vision && t('modelReview.supportsImages'),
    model.capabilities.tools && t('modelReview.supportsTools'),
  ].filter(Boolean)
  const fit = budget ? memoryFit(budget * 1e9, model.memory?.limitBytes ?? null) : model.memory
  const memory = fit ? fitLabel(fit.fit) : undefined

  return (
    <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[13px]">
      {listed && (
        <>
          <Fact label={t('download.madeBy')}>{listed.maker}</Fact>
          <Fact label={t('download.released')}>{formatDate(listed.released)}</Fact>
          <Fact label={t('download.parameters')}>{describeParameters(listed)}</Fact>
        </>
      )}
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
      {listed && (
        <>
          <Fact label={t('download.license')}>{listed.license}</Fact>
          <Fact label={t('download.original')}>
            <HubLink path={listed.sourceRepo} title={t('download.sourceLink')}>
              {listed.sourceRepo}
            </HubLink>
          </Fact>
        </>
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

const SETUP_STEPS: Record<InstallStep, () => string> = {
  tools: () => t('engineSetup.stepTools'),
  python: () => t('engineSetup.stepPython'),
  engine: () => t('engineSetup.stepEngine'),
  verify: () => t('engineSetup.stepVerify'),
}

interface LoadingCardProps {
  stage?: 'draft' | 'pack'
  target: LoadTarget
  startedAt: number
  setup: { step: InstallStep; detail: string | null } | null
}

function LoadingCard({ target, startedAt, setup, stage }: LoadingCardProps) {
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
        {stage
          ? t(stage === 'draft' ? 'memorySaver.draft' : 'memorySaver.pack')
          : setup
            ? t('modelLoading.engineSetup')
            : t('modelLoading.progress', { size: formatBytes(target.model.sizeBytes) })}
        {seconds >= 1 && ` · ${formatSeconds(Math.floor(seconds))}`}
      </p>
      {setup && (
        <p className="technical mt-1 truncate text-faint">
          {SETUP_STEPS[setup.step]()}
          {setup.detail && ` · ${setup.detail}`}
        </p>
      )}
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
