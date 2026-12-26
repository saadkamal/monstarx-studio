/**
 * The models the app offers to download.
 *
 * The list is data in catalog.json, so `scripts/check-models.py` can read it
 * too. Each model has up to two builds: an MLX build for a Mac, and a GGUF
 * build for llama.cpp on Windows. Every build is pinned to a commit whose
 * files were checked to load in its engine; CONTRIBUTING.md explains how to
 * add one. A computer is offered the models that have a build for its engine.
 */

import type { CatalogCapabilities, CatalogModel, ModelFormat, ModelStrength } from '@shared/types'
import { asNumber, asRecord } from '../files'
import bundled from './catalog.json'
import type { HubFile } from './hub'

/** An MLX build: the files at the top of a repository, as mlx-lm downloads them. */
export interface MlxBuild {
  repo: string
  revision: string
  sizeBytes: number
  /** `model_type` from its config.json. */
  architecture: string
  /** `name` of an engine in engine/catalog.ts. */
  engine: string
  /** Whether the engine reads the model's tool calls, for a model that has them. */
  tools: boolean
}

/** A GGUF file the download takes, with the checksum Hugging Face publishes for it. */
export interface GgufFile {
  /** Its path in the repository. It is saved by its name alone. */
  path: string
  sizeBytes: number
  sha256: string
}

/** A GGUF build: the files of one quantization, and the image encoder when the model reads images. */
export interface GgufBuild {
  repo: string
  revision: string
  /** Such as `Q4_K_M`. */
  quantization: string
  /** `general.architecture` from its header. */
  architecture: string
  /** The model, in one file or in parts, first part first. */
  files: GgufFile[]
  /** The image encoder (`mmproj`), or null for a model that reads only text. */
  projector: GgufFile | null
}

/** An entry as stored: what the interface shows, plus each engine's build. */
export interface CatalogEntry
  extends Omit<CatalogModel, 'repo' | 'revision' | 'sizeBytes' | 'architecture'> {
  mlx: MlxBuild | null
  gguf: GgufBuild | null
}

const STRENGTHS: readonly ModelStrength[] = ['everyday', 'reasoning', 'coding', 'lightweight']
const ID = /^[a-z0-9][a-z0-9.-]*$/
/** `owner/name`, which is also the folder name a download gets, so nothing that could leave a folder. */
const REPO = /^[A-Za-z0-9][\w.-]*\/[A-Za-z0-9][\w.-]*$/
const REVISION = /^[0-9a-f]{40}$/
const SHA256 = /^[0-9a-f]{64}$/
/** A GGUF file in a repository: at the top, or in one folder such as `Q4_K_M/`. */
const GGUF_PATH = /^(?:[A-Za-z0-9][\w.-]*\/)?[A-Za-z0-9][\w.-]*\.gguf$/
const DATE = /^\d{4}-\d{2}-\d{2}$/
/** A description is a sentence or two, not the model card. */
const MAX_DESCRIPTION = 300

/** Reads a download list, refusing any entry that is incomplete or malformed. */
export function readCatalog(raw: unknown): CatalogEntry[] {
  const models = asRecord(raw).models
  if (!Array.isArray(models)) throw new Error('The download list has no models.')
  return models.map((value, index) => {
    const entry = asRecord(value)
    const fail = (what: string): never => {
      throw new Error(`Entry ${index} of the download list has no valid ${what}.`)
    }
    const text = (record: Record<string, unknown>, key: string, pattern?: RegExp): string => {
      const field = record[key]
      if (typeof field !== 'string' || field === '' || (pattern && !pattern.test(field))) {
        return fail(key)
      }
      return field
    }
    const strength = STRENGTHS.find((known) => known === entry.strength) ?? fail('strength')
    const description = text(entry, 'description')
    if (description.length > MAX_DESCRIPTION) {
      throw new Error(
        `Entry ${index} of the download list has a description over ${MAX_DESCRIPTION} characters.`,
      )
    }
    const parameters = asRecord(entry.parameters)
    const total = asNumber(parameters.total)
    const active = parameters.active === null ? null : asNumber(parameters.active)
    if (total === null || total <= 0 || (active !== null && (active <= 0 || active > total))) {
      fail('parameter count')
    }
    const contextWindow = entry.contextWindow === null ? null : asNumber(entry.contextWindow)
    if (contextWindow !== null && (!Number.isInteger(contextWindow) || contextWindow <= 0)) {
      fail('context window')
    }
    const capabilities = asRecord(entry.capabilities)
    const flags: (keyof CatalogCapabilities)[] = ['thinking', 'vision', 'tools']
    if (!flags.every((flag) => typeof capabilities[flag] === 'boolean')) fail('capabilities')

    const size = (record: Record<string, unknown>): number => {
      const bytes = asNumber(record.sizeBytes)
      return bytes !== null && bytes > 0 && Number.isInteger(bytes) ? bytes : fail('size')
    }
    const file = (raw: unknown): GgufFile => {
      const record = asRecord(raw)
      return {
        path: text(record, 'path', GGUF_PATH),
        sizeBytes: size(record),
        sha256: text(record, 'sha256', SHA256),
      }
    }

    let mlx: MlxBuild | null = null
    if (entry.mlx !== undefined) {
      const build = asRecord(entry.mlx)
      mlx = {
        repo: text(build, 'repo', REPO),
        revision: text(build, 'revision', REVISION),
        sizeBytes: size(build),
        architecture: text(build, 'architecture'),
        engine: build.engine === undefined ? 'main' : text(build, 'engine'),
        tools: build.tools !== false,
      }
    }
    let gguf: GgufBuild | null = null
    if (entry.gguf !== undefined) {
      const build = asRecord(entry.gguf)
      const files = Array.isArray(build.files) ? build.files.map(file) : []
      if (files.length === 0) fail('GGUF files')
      gguf = {
        repo: text(build, 'repo', REPO),
        revision: text(build, 'revision', REVISION),
        quantization: text(build, 'quantization'),
        architecture: text(build, 'architecture'),
        files,
        projector:
          build.projector === null || build.projector === undefined ? null : file(build.projector),
      }
    }
    if (!mlx && !gguf) fail('build')

    return {
      id: text(entry, 'id', ID),
      name: text(entry, 'name'),
      maker: text(entry, 'maker'),
      sourceRepo: text(entry, 'sourceRepo', REPO),
      license: text(entry, 'license'),
      strength,
      description,
      parameters: { total: total as number, active },
      contextWindow,
      capabilities: {
        thinking: capabilities.thinking === true,
        vision: capabilities.vision === true,
        tools: capabilities.tools === true,
      },
      released: text(entry, 'released', DATE),
      mlx,
      gguf,
    }
  })
}

export const CATALOG: readonly CatalogEntry[] = readCatalog(bundled)

/** The folder a download gets: the repository's name, such as `gemma-4-31b-it-4bit`. */
export function folderName(repo: string): string {
  return repo.slice(repo.indexOf('/') + 1)
}

/** The build of an entry for a model format, or null when it has none. */
export function buildFor(
  entry: CatalogEntry,
  format: ModelFormat,
): { repo: string; revision: string; sizeBytes: number; architecture: string } | null {
  if (format === 'mlx') return entry.mlx
  if (format === 'gguf' && entry.gguf) {
    return { ...entry.gguf, sizeBytes: ggufSize(entry.gguf) }
  }
  return null
}

/** Every file of a GGUF build, the image encoder included. */
export function ggufFiles(build: GgufBuild): GgufFile[] {
  return build.projector ? [...build.files, build.projector] : build.files
}

export function ggufSize(build: GgufBuild): number {
  return ggufFiles(build).reduce((total, file) => total + file.sizeBytes, 0)
}

/** A GGUF build's files as the downloader takes them. */
export function ggufHubFiles(build: GgufBuild): HubFile[] {
  return ggufFiles(build).map((file) => ({
    path: file.path,
    sizeBytes: file.sizeBytes,
    sha256: file.sha256,
    gitOid: '',
  }))
}

/** What the interface shows of an entry, with the build for this computer's format. */
export function toCatalogModel(entry: CatalogEntry, format: ModelFormat): CatalogModel | null {
  const build = buildFor(entry, format)
  if (!build) return null
  const { mlx, gguf, ...model } = entry
  return {
    ...model,
    repo: build.repo,
    revision: build.revision,
    sizeBytes: build.sizeBytes,
    architecture: build.architecture,
    capabilities: {
      ...model.capabilities,
      // llama.cpp shows a GGUF model images only with its image encoder.
      vision: model.capabilities.vision && (format !== 'gguf' || gguf?.projector != null),
      tools: model.capabilities.tools && (format !== 'mlx' || mlx?.tools === true),
    },
  }
}
