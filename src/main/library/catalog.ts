/**
 * The models the app offers to download.
 *
 * The list is data in catalog.json, so `scripts/check-models.py` can read it
 * too. Every entry is pinned to a commit whose files were checked to load in
 * the engine named for it; CONTRIBUTING.md explains how to add one.
 */

import type { CatalogCapabilities, CatalogModel, ModelStrength } from '@shared/types'
import { asNumber, asRecord } from '../files'
import bundled from './catalog.json'

/** An entry as stored: what the interface shows, plus the engine it was checked with. */
export interface CatalogEntry extends CatalogModel {
  /** `name` of an engine in engine/catalog.ts. */
  engine: string
}

const STRENGTHS: readonly ModelStrength[] = ['everyday', 'reasoning', 'coding', 'lightweight']
const ID = /^[a-z0-9][a-z0-9.-]*$/
/** `owner/name`, which is also the folder name a download gets, so nothing that could leave a folder. */
const REPO = /^[A-Za-z0-9][\w.-]*\/[A-Za-z0-9][\w.-]*$/
const REVISION = /^[0-9a-f]{40}$/
const DATE = /^\d{4}-\d{2}-\d{2}$/
/** A description is a sentence or two, not the model card. */
const MAX_DESCRIPTION = 300

/** Reads a download list, refusing any entry that is incomplete or malformed. */
export function readCatalog(raw: unknown): CatalogEntry[] {
  const models = asRecord(raw).models
  if (!Array.isArray(models)) throw new Error('The download list has no models.')
  return models.map((value, index) => {
    const entry = asRecord(value)
    const text = (key: string, pattern?: RegExp): string => {
      const field = entry[key]
      if (typeof field !== 'string' || field === '' || (pattern && !pattern.test(field))) {
        throw new Error(`Entry ${index} of the download list has no valid ${key}.`)
      }
      return field
    }
    const sizeBytes = asNumber(entry.sizeBytes)
    if (sizeBytes === null || sizeBytes <= 0 || !Number.isInteger(sizeBytes)) {
      throw new Error(`Entry ${index} of the download list has no valid size.`)
    }
    const strength = STRENGTHS.find((known) => known === entry.strength)
    if (!strength) throw new Error(`Entry ${index} of the download list has no valid strength.`)
    const description = text('description')
    if (description.length > MAX_DESCRIPTION) {
      throw new Error(
        `Entry ${index} of the download list has a description over ${MAX_DESCRIPTION} characters.`,
      )
    }
    const parameters = asRecord(entry.parameters)
    const total = asNumber(parameters.total)
    const active = parameters.active === null ? null : asNumber(parameters.active)
    if (total === null || total <= 0 || (active !== null && (active <= 0 || active > total))) {
      throw new Error(`Entry ${index} of the download list has no valid parameter count.`)
    }
    const contextWindow = entry.contextWindow === null ? null : asNumber(entry.contextWindow)
    if (contextWindow !== null && (!Number.isInteger(contextWindow) || contextWindow <= 0)) {
      throw new Error(`Entry ${index} of the download list has no valid context window.`)
    }
    const capabilities = asRecord(entry.capabilities)
    const flags: (keyof CatalogCapabilities)[] = ['thinking', 'vision', 'tools']
    if (!flags.every((flag) => typeof capabilities[flag] === 'boolean')) {
      throw new Error(`Entry ${index} of the download list has no valid capabilities.`)
    }
    return {
      id: text('id', ID),
      name: text('name'),
      maker: text('maker'),
      repo: text('repo', REPO),
      revision: text('revision', REVISION),
      sourceRepo: text('sourceRepo', REPO),
      license: text('license'),
      sizeBytes,
      architecture: text('architecture'),
      strength,
      description,
      parameters: { total, active },
      contextWindow,
      capabilities: {
        thinking: capabilities.thinking === true,
        vision: capabilities.vision === true,
        tools: capabilities.tools === true,
      },
      released: text('released', DATE),
      engine: entry.engine === undefined ? 'main' : text('engine'),
    }
  })
}

export const CATALOG: readonly CatalogEntry[] = readCatalog(bundled)

/** The folder a download gets: the repository's name, such as `gemma-4-31b-it-4bit`. */
export function folderName(repo: string): string {
  return repo.slice(repo.indexOf('/') + 1)
}

/** What the interface shows of an entry. */
export function toCatalogModel({ engine: _engine, ...model }: CatalogEntry): CatalogModel {
  return model
}
