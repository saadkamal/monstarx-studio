/**
 * The models folder: the models in it, and the downloads into it.
 *
 * A model from the download list is saved to `<folder>/<repository name>`.
 * While it downloads it lives in the hidden `<folder>/.downloads/<name>`, and
 * it moves into place only when every file has arrived and passed its check,
 * so the folder never holds half a model. Downloads run one at a time, in the
 * order they were asked for. Quitting stops them; they continue later from
 * where they stopped.
 *
 * Every model in the models folder counts, however it got there: an MLX
 * folder saved with `hf download`, or a GGUF file from LM Studio, shows up too.
 * The models listed are those this computer's engine runs: MLX folders on a
 * Mac, GGUF files on Windows. A GGUF model is its file, or the first file of
 * a model split into parts.
 */

import { mkdir, readdir, rename, rm, rmdir, stat, statfs } from 'node:fs/promises'
import { basename, dirname, join, resolve, sep } from 'node:path'
import { formatBytes } from '@shared/format'
import { t } from '@shared/i18n'
import type {
  AppError,
  DownloadState,
  LibraryModel,
  LibraryState,
  ModelFormat,
} from '@shared/types'
import { listFiles, pathExists } from '../files'
import { splitName, splitPartNames } from '../models/gguf'
import { ggufDisplayName } from '../models/inspect-gguf'
import {
  buildFor,
  type CatalogEntry,
  folderName,
  ggufHubFiles,
  ggufSize,
  toCatalogModel,
} from './catalog'
import {
  bytesOnDisk,
  DamagedFileError,
  downloadModel,
  MANIFEST_FILE,
  readManifest,
} from './download'
import { type Hub, HubError, type HubFile } from './hub'

export interface LibraryOptions {
  hub: Hub
  catalog: readonly CatalogEntry[]
  /** The models folder, as Settings name it now. */
  folder: () => string
  /** The format this computer's engine runs: the list offers builds in it, and the folder lists models in it. */
  format: ModelFormat
  /**
   * The MLX engines this copy can run, by name, or null for all of them. A
   * copy that ships its engine cannot install the others some models need,
   * so the list leaves those models out.
   */
  mlxEngines?: ReadonlySet<string> | null
  /** GPU memory a model can use, and system memory it can also spill into, for showing what fits. */
  memory: () => { limitBytes: number | null; spillBytes: number; memorySaver?: boolean }
  onState: (state: LibraryState) => void
  /** Free space on the disk that holds a folder. Replaced in tests. */
  freeSpace?: (folder: string) => Promise<number | null>
  /** The first wait before a file is tried again. Shortened in tests. */
  retryDelayMs?: number
}

/** Space left over after a download, so the Mac itself does not run out. */
const SPARE_BYTES = 2 * 1024 ** 3
/** Progress reaches the interface this often at most. */
const PROGRESS_INTERVAL_MS = 250
/** Download speed is measured over this much time. */
const SPEED_WINDOW_MS = 5000
const PARTIAL_FOLDER = '.downloads'

interface ActiveDownload {
  id: string
  controller: AbortController
  /** Cancelled rather than stopped: its files are deleted, not kept for later. */
  cancelled: boolean
  finished: Promise<void>
  samples: { at: number; bytes: number }[]
}

/** A failure the library explains itself. */
class LibraryError extends Error {
  constructor(readonly appError: AppError) {
    super(appError.message)
  }
}

export class ModelLibrary {
  private models: LibraryModel[] = []
  private readonly downloads = new Map<string, DownloadState>()
  private readonly queue: string[] = []
  private active: ActiveDownload | null = null
  private freeBytes: number | null = null
  private emitTimer: ReturnType<typeof setTimeout> | null = null

  /** The entries with a build for this computer. */
  private readonly catalog: readonly CatalogEntry[]

  constructor(private readonly options: LibraryOptions) {
    const runs = (entry: CatalogEntry) =>
      options.format !== 'mlx' ||
      !options.mlxEngines ||
      options.mlxEngines.has(entry.mlx?.engine ?? '')
    this.catalog = options.catalog.filter(
      (entry) => buildFor(entry, options.format) !== null && runs(entry),
    )
  }

  getState(): LibraryState {
    const memory = this.options.memory()
    return {
      folder: this.options.folder(),
      catalog: this.catalog.flatMap((entry) => toCatalogModel(entry, this.options.format) ?? []),
      models: this.models,
      downloads: Object.fromEntries(this.downloads),
      freeBytes: this.freeBytes,
      memoryLimitBytes: memory.limitBytes,
      ...(memory.memorySaver ? { memorySaverAvailable: true } : {}),
      memorySpillBytes: memory.spillBytes,
    }
  }

  /** Whether a download is running or waiting. */
  isDownloading(): boolean {
    return this.active !== null || this.queue.length > 0
  }

  /** Looks at the models folder again: its models, and downloads that stopped part-way. */
  async refresh(): Promise<void> {
    const folder = this.options.folder()
    this.models = await this.findModels(folder)
    for (const [id, state] of this.downloads) {
      if (state.phase === 'paused') this.downloads.delete(id)
    }
    for (const entry of this.catalog) {
      if (this.isBusy(entry.id) || this.downloads.has(entry.id)) continue
      const partial = this.partialFolder(entry)
      const manifest = await readManifest(partial)
      if (manifest?.repo !== this.build(entry).repo) continue
      this.downloads.set(entry.id, {
        phase: 'paused',
        receivedBytes: await bytesOnDisk(partial, manifest),
        totalBytes: manifest.files.reduce((total, file) => total + file.sizeBytes, 0),
      })
    }
    this.freeBytes = await this.freeSpace(folder)
    this.emitNow()
  }

  /** Starts, queues or continues downloading a model from the list. */
  download(id: string): void {
    const entry = this.entry(id)
    if (this.isBusy(id) || this.models.some((model) => model.catalogId === id)) return
    const previous = this.downloads.get(id)
    this.downloads.set(id, {
      phase: 'waiting',
      receivedBytes: previous?.receivedBytes ?? 0,
      totalBytes: previous?.totalBytes ?? this.build(entry).sizeBytes,
    })
    this.queue.push(id)
    this.emitNow()
    this.startNext()
  }

  /** Stops a download and deletes what it saved so far. */
  async cancel(id: string): Promise<void> {
    const entry = this.entry(id)
    const queued = this.queue.indexOf(id)
    if (queued >= 0) this.queue.splice(queued, 1)
    const active = this.active
    if (active?.id === id) {
      active.cancelled = true
      active.controller.abort()
      await active.finished
    }
    // Retries, for Windows, where a virus scanner can still hold a file it just saw.
    await rm(this.partialFolder(entry), { recursive: true, force: true, maxRetries: 3 })
    await removeIfEmpty(join(this.options.folder(), PARTIAL_FOLDER))
    this.downloads.delete(id)
    this.freeBytes = await this.freeSpace(this.options.folder())
    this.emitNow()
  }

  /**
   * Deletes a model. Only models the library found in the models folder
   * qualify. A GGUF model downloaded from the list goes with its folder;
   * one put there another way goes file by file, its parts included.
   */
  async remove(path: string): Promise<void> {
    const folder = resolve(this.options.folder())
    const model = this.models.find((candidate) => candidate.path === resolve(path))
    if (!model?.path.startsWith(folder + sep)) {
      throw new Error(t('library.error.notInFolder'))
    }
    if (this.options.format !== 'gguf') {
      await rm(model.path, { recursive: true, force: true })
    } else if (
      dirname(model.path) !== folder &&
      (await pathExists(join(dirname(model.path), MANIFEST_FILE)))
    ) {
      await rm(dirname(model.path), { recursive: true, force: true })
    } else {
      const split = splitName(basename(model.path))
      const parts = split ? splitPartNames(split) : [basename(model.path)]
      for (const part of parts) await rm(join(dirname(model.path), part), { force: true })
    }
    await this.refresh()
  }

  /** Stops every download without deleting anything, for quitting. */
  stopAll(): void {
    this.queue.length = 0
    this.active?.controller.abort()
  }

  private startNext(): void {
    if (this.active) return
    const id = this.queue.shift()
    if (!id) return
    const active: ActiveDownload = {
      id,
      controller: new AbortController(),
      cancelled: false,
      finished: Promise.resolve(),
      samples: [],
    }
    this.active = active
    active.finished = this.run(this.entry(id), active).finally(() => {
      if (this.active === active) this.active = null
      this.startNext()
    })
  }

  private async run(entry: CatalogEntry, active: ActiveDownload): Promise<void> {
    const folder = this.options.folder()
    const build = this.build(entry)
    const target = join(folder, folderName(build.repo))
    const previous = this.downloads.get(entry.id)
    let receivedBytes = previous?.receivedBytes ?? 0
    let totalBytes = previous?.totalBytes ?? build.sizeBytes
    try {
      if (await pathExists(target)) {
        throw new LibraryError({
          message: t('library.error.exists.message'),
          hint: t('library.error.exists.hint', { folder: target }),
        })
      }
      const free = await this.freeSpace(folder)
      const needed = totalBytes - receivedBytes
      if (free !== null && free < needed + SPARE_BYTES) {
        throw new LibraryError({
          message: t('library.error.diskFull.message'),
          hint: t('library.error.diskFull.hint', {
            size: formatBytes(needed),
            free: formatBytes(free),
          }),
        })
      }
      this.setDownload(entry.id, {
        phase: 'downloading',
        receivedBytes,
        totalBytes,
        bytesPerSecond: null,
      })
      await downloadModel({
        hub: this.options.hub,
        folder: this.partialFolder(entry),
        catalogId: entry.id,
        repo: build.repo,
        revision: build.revision,
        files: build.files,
        signal: active.controller.signal,
        retryDelayMs: this.options.retryDelayMs,
        onProgress: (received, total) => {
          receivedBytes = received
          totalBytes = total
          this.reportProgress(entry.id, active, received, total)
        },
      })
      await mkdir(folder, { recursive: true })
      await rename(this.partialFolder(entry), target)
      await removeIfEmpty(join(folder, PARTIAL_FOLDER))
      // The model joins the list before its download leaves it, so it never
      // shows as neither downloading nor downloaded.
      this.models = await this.findModels(folder)
      this.downloads.delete(entry.id)
      await this.refresh()
    } catch (error) {
      if (active.cancelled) return // cancel() deletes the files and the state
      if (active.controller.signal.aborted) {
        this.setDownload(entry.id, { phase: 'paused', receivedBytes, totalBytes })
        return
      }
      this.freeBytes = await this.freeSpace(folder)
      this.setDownload(entry.id, {
        phase: 'failed',
        receivedBytes,
        totalBytes,
        error: describeError(error),
      })
    }
  }

  private reportProgress(id: string, active: ActiveDownload, bytes: number, total: number): void {
    const now = Date.now()
    const { samples } = active
    samples.push({ at: now, bytes })
    while (samples.length > 2 && now - (samples[0]?.at ?? now) > SPEED_WINDOW_MS) samples.shift()
    const first = samples[0] ?? { at: now, bytes }
    const span = now - first.at
    const bytesPerSecond = span >= 1000 ? ((bytes - first.bytes) * 1000) / span : null
    this.downloads.set(id, {
      phase: 'downloading',
      receivedBytes: bytes,
      totalBytes: total,
      bytesPerSecond,
    })
    this.emitSoon()
  }

  private setDownload(id: string, state: DownloadState): void {
    this.downloads.set(id, state)
    this.emitNow()
  }

  private isBusy(id: string): boolean {
    return this.active?.id === id || this.queue.includes(id)
  }

  private entry(id: string): CatalogEntry {
    const entry = this.catalog.find((candidate) => candidate.id === id)
    if (!entry) throw new Error(`No model in the download list is called ${id}.`)
    return entry
  }

  /**
   * An entry's build for this computer. A GGUF build names its files; an MLX
   * build takes the files mlx-lm reads, which the downloader lists.
   */
  private build(entry: CatalogEntry): {
    repo: string
    revision: string
    sizeBytes: number
    files?: HubFile[]
  } {
    if (this.options.format === 'gguf' && entry.gguf) {
      return {
        repo: entry.gguf.repo,
        revision: entry.gguf.revision,
        sizeBytes: ggufSize(entry.gguf),
        files: ggufHubFiles(entry.gguf),
      }
    }
    if (!entry.mlx) throw new Error(`${entry.id} has no build for this computer.`)
    return entry.mlx
  }

  private partialFolder(entry: CatalogEntry): string {
    return join(this.options.folder(), PARTIAL_FOLDER, folderName(this.build(entry).repo))
  }

  private findModels(folder: string): Promise<LibraryModel[]> {
    return this.options.format === 'gguf'
      ? findGgufModels(folder, this.catalog)
      : findModels(folder, this.catalog)
  }

  private freeSpace(folder: string): Promise<number | null> {
    return (this.options.freeSpace ?? freeSpaceAt)(folder)
  }

  private emitSoon(): void {
    this.emitTimer ??= setTimeout(() => this.emitNow(), PROGRESS_INTERVAL_MS)
  }

  private emitNow(): void {
    if (this.emitTimer) clearTimeout(this.emitTimer)
    this.emitTimer = null
    this.options.onState(this.getState())
  }
}

/** Model folders in the models folder, and one level down, where LM Studio-style `publisher/model` folders keep them. */
async function findModels(
  folder: string,
  catalog: readonly CatalogEntry[],
): Promise<LibraryModel[]> {
  const found: LibraryModel[] = []
  for (const path of await subfolders(folder)) {
    const model = await describeModelFolder(path, catalog)
    if (model) {
      found.push(model)
      continue
    }
    for (const inner of await subfolders(path)) {
      const nested = await describeModelFolder(inner, catalog)
      if (nested) found.push(nested)
    }
  }
  return found.sort((a, b) => a.name.localeCompare(b.name))
}

/** Visible folders inside a folder, following links. */
async function subfolders(folder: string): Promise<string[]> {
  let names: string[]
  try {
    names = await readdir(folder)
  } catch {
    return []
  }
  const folders = await Promise.all(
    names
      .filter((name) => !name.startsWith('.'))
      .map(async (name) => {
        const path = join(folder, name)
        try {
          return (await stat(path)).isDirectory() ? path : null
        } catch {
          return null
        }
      }),
  )
  return folders.filter((path): path is string => path !== null)
}

/** A folder with a config and weights is a model; it is matched to the list by its manifest or its name. */
async function describeModelFolder(
  path: string,
  catalog: readonly CatalogEntry[],
): Promise<LibraryModel | null> {
  const files = await listFiles(path).catch(() => [])
  const weights = files.filter((file) => file.name.endsWith('.safetensors'))
  if (weights.length === 0 || !files.some((file) => file.name === 'config.json')) return null
  const manifest = await readManifest(path)
  const entry = manifest
    ? catalog.find((candidate) => candidate.id === manifest.catalogId)
    : catalog.find(
        (candidate) => candidate.mlx && folderName(candidate.mlx.repo) === basename(path),
      )
  return {
    path,
    name: entry?.name ?? basename(path),
    sizeBytes: weights.reduce((total, file) => total + file.sizeBytes, 0),
    catalogId: entry?.id ?? null,
  }
}

/**
 * GGUF models in the models folder: files at the top, in a folder, and one
 * level further down, where LM Studio keeps `publisher/model/file.gguf`.
 * Image encoders (`mmproj` files) belong to the model beside them, and only
 * the first part of a split model is listed.
 */
async function findGgufModels(
  folder: string,
  catalog: readonly CatalogEntry[],
): Promise<LibraryModel[]> {
  const folders = [folder]
  for (const path of await subfolders(folder)) {
    folders.push(path, ...(await subfolders(path)))
  }
  const found: LibraryModel[] = []
  for (const path of folders) found.push(...(await describeGgufFolder(path, catalog)))
  return found.sort((a, b) => a.name.localeCompare(b.name))
}

async function describeGgufFolder(
  path: string,
  catalog: readonly CatalogEntry[],
): Promise<LibraryModel[]> {
  const files = await listFiles(path).catch(() => [])
  const sizes = new Map(files.map((file) => [file.name, file.sizeBytes]))
  const manifest = await readManifest(path)
  const listed = manifest ? catalog.find((entry) => entry.id === manifest.catalogId) : undefined
  return files.flatMap((file): LibraryModel[] => {
    if (!/\.gguf$/i.test(file.name) || /mmproj/i.test(file.name)) return []
    const split = splitName(file.name)
    if (split && split.part !== 1) return []
    const parts = split ? splitPartNames(split) : [file.name]
    const entry =
      listed ??
      catalog.find(
        (candidate) =>
          candidate.gguf &&
          folderName(candidate.gguf.repo) === basename(path) &&
          basename(candidate.gguf.files[0]?.path ?? '') === file.name,
      )
    return [
      {
        path: file.path,
        name: entry?.name ?? ggufDisplayName(file.name),
        sizeBytes: parts.reduce((total, part) => total + (sizes.get(part) ?? 0), 0),
        catalogId: entry?.id ?? null,
      },
    ]
  })
}

/** Free space on the disk that holds a folder, looking up to a folder that exists. */
async function freeSpaceAt(folder: string): Promise<number | null> {
  let current = resolve(folder)
  for (;;) {
    try {
      const disk = await statfs(current)
      return disk.bavail * disk.bsize
    } catch {
      const parent = dirname(current)
      if (parent === current) return null
      current = parent
    }
  }
}

async function removeIfEmpty(folder: string): Promise<void> {
  try {
    await rmdir(folder)
  } catch {
    // Not empty, or already gone.
  }
}

function describeError(error: unknown): AppError {
  const details = error instanceof Error ? error.message : String(error)
  if (error instanceof LibraryError) return error.appError
  if (error instanceof DamagedFileError) {
    return {
      message: t('library.error.damaged.message'),
      hint: t('library.error.damaged.hint'),
      details,
    }
  }
  if (error instanceof HubError && [401, 403, 404, 410].includes(error.status)) {
    return {
      message: t('library.error.unavailable.message'),
      hint: t('library.error.unavailable.hint'),
      details,
    }
  }
  const code = (error as NodeJS.ErrnoException | null)?.code
  if (code === 'ENOSPC') {
    return {
      message: t('library.error.diskFull.message'),
      hint: t('library.error.diskFullNow.hint'),
      details,
    }
  }
  if (code === 'EACCES' || code === 'EPERM' || code === 'EROFS') {
    return {
      message: t('library.error.folder.message'),
      hint: t('library.error.folder.hint'),
      details,
    }
  }
  return {
    message: t('library.error.network.message'),
    hint: t('library.error.network.hint'),
    details,
  }
}
