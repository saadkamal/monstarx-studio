/** What the models screen lists: the models you have, and the models you can download. */

import { memoryFit } from '@shared/memory'
import type {
  CatalogModel,
  DownloadState,
  LibraryModel,
  LibraryState,
  MemoryFit,
  RecentModel,
  RemoteSource,
} from '@shared/types'

export interface YourModel {
  key: string
  modelPath: string
  adapterPath: string | null
  name: string
  adapterName: string | null
  sizeBytes: number
  /** In the models folder, so the app may delete it. */
  inModelsFolder: boolean
  /** Set for a model on another computer. */
  remote: RemoteSource | null
}

/**
 * Models used before, most recent first, then the rest of the models folder.
 * A model in the folder takes its name from the download list.
 */
export function yourModels(recent: RecentModel[], library: LibraryModel[]): YourModel[] {
  const inFolder = new Map(library.map((model) => [model.path, model]))
  const rows: YourModel[] = recent.map((model) => {
    const folderModel = inFolder.get(model.modelPath)
    return {
      key: `${model.modelPath}|${model.adapterPath ?? ''}`,
      modelPath: model.modelPath,
      adapterPath: model.adapterPath,
      name: folderModel?.name ?? model.modelName,
      adapterName: model.adapterName,
      sizeBytes: folderModel?.sizeBytes ?? model.sizeBytes,
      // With an adapter the row stands for the pair; deleting belongs to the model's own row.
      inModelsFolder: folderModel !== undefined && model.adapterPath === null,
      remote: model.remote ?? null,
    }
  })
  const listed = new Set(
    recent.filter((model) => model.adapterPath === null).map((model) => model.modelPath),
  )
  for (const model of library) {
    if (listed.has(model.path)) continue
    rows.push({
      key: model.path,
      modelPath: model.path,
      adapterPath: null,
      name: model.name,
      adapterName: null,
      sizeBytes: model.sizeBytes,
      inModelsFolder: true,
      remote: null,
    })
  }
  return rows
}

export interface CatalogRow {
  model: CatalogModel
  download: DownloadState | null
  /** Where the model is, once downloaded. */
  path: string | null
  fit: MemoryFit | null
}

/**
 * The download list in its order, split into the models this computer can
 * run and those too large for its memory. A model already downloaded, or on
 * its way, stays in the first part whatever its size.
 */
export function catalogRows(library: LibraryState): { rows: CatalogRow[]; tooLarge: CatalogRow[] } {
  const downloaded = new Map(
    library.models.flatMap((model) => (model.catalogId ? [[model.catalogId, model.path]] : [])),
  )
  const rows: CatalogRow[] = []
  const tooLarge: CatalogRow[] = []
  for (const model of library.catalog) {
    const row: CatalogRow = {
      model,
      download: library.downloads[model.id] ?? null,
      path: downloaded.get(model.id) ?? null,
      fit: memoryFit(model.sizeBytes, library.memoryLimitBytes)?.fit ?? null,
    }
    const set = row.fit === 'too-large' && !row.download && !row.path ? tooLarge : rows
    set.push(row)
  }
  return { rows, tooLarge }
}

/** The download-list entry a model folder came from, if it came from the list. */
export function listedModel(library: LibraryState | null, modelPath: string): CatalogModel | null {
  const catalogId = library?.models.find((model) => model.path === modelPath)?.catalogId
  return library?.catalog.find((model) => model.id === catalogId) ?? null
}

/** Seconds until a download finishes at its current speed, or null before there is one. */
export function secondsLeft(download: DownloadState): number | null {
  if (download.phase !== 'downloading' || !download.bytesPerSecond) return null
  return (download.totalBytes - download.receivedBytes) / download.bytesPerSecond
}

/** How much of a download is done, 0 to 1. */
export function downloadFraction(download: DownloadState): number {
  return download.totalBytes > 0 ? Math.min(1, download.receivedBytes / download.totalBytes) : 0
}
