/** The models a user has: those used before and those in the models folder. */

import type { LibraryModel, LoadTarget, RecentModel, RemoteSource } from './types'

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

/** A loaded model's name, with its adapter's: "Qwen4-35B-A3B-4bit + abliterated-v1". */
export function describeTarget(target: LoadTarget): string {
  return target.adapter ? `${target.model.name} + ${target.adapter.name}` : target.model.name
}
