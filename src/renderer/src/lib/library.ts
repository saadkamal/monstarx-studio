/** What the models screen lists: the models you have, and the models you can download. */

import { memoryFit } from '@shared/memory'
import type { CatalogModel, DownloadState, LibraryState, MemoryFit } from '@shared/types'

export interface CatalogRow {
  model: CatalogModel
  download: DownloadState | null
  /** Where the model is, once downloaded. */
  path: string | null
  fit: MemoryFit | null
  memorySaver?: boolean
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
      fit:
        memoryFit(model.sizeBytes, library.memoryLimitBytes, library.memorySpillBytes)?.fit ?? null,
    }
    // This catalogue revision can also run with a 5 GB working set.
    if (
      library.memorySaverAvailable &&
      model.repo === 'mlx-community/Qwen4-35B-A3B-4bit' &&
      row.fit === 'too-large' &&
      memoryFit(5e9, library.memoryLimitBytes)?.fit === 'fits'
    ) {
      row.memorySaver = true
    }
    const set =
      row.fit === 'too-large' && !row.memorySaver && !row.download && !row.path ? tooLarge : rows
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
