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
 * Every model folder in the models folder counts, however it got there: one
 * saved with `hf download` shows up too.
 */

import { mkdir, readdir, rename, rm, rmdir, stat, statfs } from 'node:fs/promises'
import { basename, dirname, join, resolve, sep } from 'node:path'
import { formatBytes } from '@shared/format'
import { t } from '@shared/i18n'
import type { AppError, DownloadState, LibraryModel, LibraryState } from '@shared/types'
import { listFiles, pathExists } from '../files'
import { type CatalogEntry, folderName, toCatalogModel } from './catalog'
import { bytesOnDisk, DamagedFileError, downloadModel, readManifest } from './download'
import { type Hub, HubError } from './hub'

export interface LibraryOptions {
  hub: Hub
  catalog: readonly CatalogEntry[]
  /** The models folder, as Settings name it now. */
  folder: () => string
  memoryLimitBytes: () => number | null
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

  constructor(private readonly options: LibraryOptions) {}

  getState(): LibraryState {
    return {
      folder: this.options.folder(),
      catalog: this.options.catalog.map(toCatalogModel),
      models: this.models,
      downloads: Object.fromEntries(this.downloads),
      freeBytes: this.freeBytes,
      memoryLimitBytes: this.options.memoryLimitBytes(),
    }
  }

  /** Whether a download is running or waiting. */
  isDownloading(): boolean {
    return this.active !== null || this.queue.length > 0
  }

  /** Looks at the models folder again: its models, and downloads that stopped part-way. */
  async refresh(): Promise<void> {
    const folder = this.options.folder()
    this.models = await findModels(folder, this.options.catalog)
    for (const [id, state] of this.downloads) {
      if (state.phase === 'paused') this.downloads.delete(id)
    }
    for (const entry of this.options.catalog) {
      if (this.isBusy(entry.id) || this.downloads.has(entry.id)) continue
      const partial = this.partialFolder(entry)
      const manifest = await readManifest(partial)
      if (manifest?.repo !== entry.repo) continue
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
      totalBytes: previous?.totalBytes ?? entry.sizeBytes,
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
    await rm(this.partialFolder(entry), { recursive: true, force: true })
    await removeIfEmpty(join(this.options.folder(), PARTIAL_FOLDER))
    this.downloads.delete(id)
    this.freeBytes = await this.freeSpace(this.options.folder())
    this.emitNow()
  }

  /** Deletes a model folder. Only folders the library found in the models folder qualify. */
  async remove(path: string): Promise<void> {
    const folder = resolve(this.options.folder())
    const model = this.models.find((candidate) => candidate.path === resolve(path))
    if (!model?.path.startsWith(folder + sep)) {
      throw new Error(t('library.error.notInFolder'))
    }
    await rm(model.path, { recursive: true, force: true })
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
    const target = join(folder, folderName(entry.repo))
    const previous = this.downloads.get(entry.id)
    let receivedBytes = previous?.receivedBytes ?? 0
    let totalBytes = previous?.totalBytes ?? entry.sizeBytes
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
        repo: entry.repo,
        revision: entry.revision,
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
      this.models = await findModels(folder, this.options.catalog)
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
    const entry = this.options.catalog.find((candidate) => candidate.id === id)
    if (!entry) throw new Error(`No model in the download list is called ${id}.`)
    return entry
  }

  private partialFolder(entry: CatalogEntry): string {
    return join(this.options.folder(), PARTIAL_FOLDER, folderName(entry.repo))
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
    : catalog.find((candidate) => folderName(candidate.repo) === basename(path))
  return {
    path,
    name: entry?.name ?? basename(path),
    sizeBytes: weights.reduce((total, file) => total + file.sizeBytes, 0),
    catalogId: entry?.id ?? null,
  }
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
