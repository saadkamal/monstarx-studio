/**
 * Drives the model library against a stand-in for Hugging Face: a small HTTP
 * server with the same file-list API and file URLs, which can cut a download
 * short, ignore a range request, send damaged bytes or never finish. That
 * covers downloading, continuing and checking without a network.
 */

import { createHash } from 'node:crypto'
import { readdir, readFile, stat } from 'node:fs/promises'
import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { join } from 'node:path'
import type { LibraryState } from '@shared/types'
import { afterEach, describe, expect, it } from 'vitest'
import { EXTRA_ENGINES, MAIN_ENGINE } from '../engine/catalog'
import supported from '../engine/llama/architectures.json'
import { pathExists } from '../files'
import { temporaryFolder, writeFiles } from '../testing'
import {
  buildFor,
  CATALOG,
  type CatalogEntry,
  folderName,
  readCatalog,
  toCatalogModel,
} from './catalog'
import { MANIFEST_FILE } from './download'
import { Hub, isWantedFile } from './hub'
import { ModelLibrary } from './library'

const REVISION = 'a'.repeat(40)
const REPO = 'mlx-community/tiny-4bit'

/** The stand-in model: a weights file large enough to cut in the middle, and small files. */
const FILES: Record<string, Buffer> = {
  'config.json': Buffer.from('{"model_type": "qwen3"}'),
  'tokenizer.json': Buffer.from('{"version": "1.0"}'),
  'model.safetensors': Buffer.alloc(256 * 1024, 7),
  'README.md': Buffer.from('not downloaded'),
  'convert.py': Buffer.from('not downloaded either'),
}

const WEIGHTS = FILES['model.safetensors'] as Buffer

interface Behaviour {
  /** Cut the first response for this file after this many bytes. */
  cutAfter?: number
  /** Runs once those bytes are sent, and the cut waits for it. */
  beforeCut?: () => Promise<void>
  /** Answer range requests with the whole file. */
  ignoreRange?: boolean
  /** Send different bytes than the checksum promises. */
  corrupt?: boolean
  /** Send the first part of the file, then nothing more. */
  stall?: boolean
}

interface Hub_ {
  url: string
  /** The Range header of every request for a file, or null for a request without one. */
  ranges: Map<string, (string | null)[]>
  behaviour: Map<string, Behaviour>
}

const servers: Server[] = []
afterEach(() => {
  for (const server of servers.splice(0)) {
    server.closeAllConnections()
    server.close()
  }
})

/** The size of a file, or 0 before it exists. */
async function sizeOf(path: string): Promise<number> {
  try {
    return (await stat(path)).size
  } catch {
    return 0
  }
}

/** Waits until a condition holds, for at most ten seconds. */
async function until(condition: () => Promise<boolean>): Promise<void> {
  for (let waited = 0; waited < 10_000 && !(await condition()); waited += 10) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
}

function gitOid(content: Buffer): string {
  return createHash('sha1').update(`blob ${content.length}\0`).update(content).digest('hex')
}

async function standInHub(): Promise<Hub_> {
  const ranges = new Map<string, (string | null)[]>()
  const behaviour = new Map<string, Behaviour>()
  const server = createServer((request, response) => {
    const url = new URL(request.url ?? '/', 'http://hub')
    if (url.pathname === `/api/models/${REPO}/tree/${REVISION}`) {
      const tree = Object.entries(FILES).map(([path, content]) => ({
        type: 'file',
        path,
        size: content.length,
        oid: gitOid(content),
        ...(path.endsWith('.safetensors')
          ? {
              lfs: {
                oid: createHash('sha256').update(content).digest('hex'),
                size: content.length,
              },
            }
          : {}),
      }))
      response.setHeader('content-type', 'application/json')
      response.end(JSON.stringify([...tree, { type: 'directory', path: 'assets' }]))
      return
    }
    const prefix = `/${REPO}/resolve/${REVISION}/`
    const path = decodeURIComponent(url.pathname.slice(prefix.length))
    const content = url.pathname.startsWith(prefix) ? FILES[path] : undefined
    if (!content) {
      response.statusCode = 404
      response.end()
      return
    }
    const seen = ranges.get(path) ?? []
    seen.push(request.headers.range ?? null)
    ranges.set(path, seen)
    const rule = behaviour.get(path) ?? {}
    const body = rule.corrupt ? Buffer.alloc(content.length, 1) : content
    const start = Number(/bytes=(\d+)-/.exec(request.headers.range ?? '')?.[1] ?? 0)
    if (start > 0 && !rule.ignoreRange) {
      response.writeHead(206, { 'content-length': body.length - start })
      response.end(body.subarray(start))
      return
    }
    response.writeHead(200, { 'content-length': body.length })
    if (rule.stall) {
      response.write(body.subarray(0, 1024))
      return
    }
    if (rule.cutAfter !== undefined && seen.length === 1) {
      response.write(body.subarray(0, rule.cutAfter), () => {
        void (rule.beforeCut?.() ?? Promise.resolve()).finally(() => response.destroy())
      })
      return
    }
    response.end(body)
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  servers.push(server)
  const { port } = server.address() as AddressInfo
  return { url: `http://127.0.0.1:${port}`, ranges, behaviour }
}

const SIZE = ['config.json', 'tokenizer.json', 'model.safetensors'].reduce(
  (total, name) => total + (FILES[name] as Buffer).length,
  0,
)

const ENTRY: CatalogEntry = {
  id: 'tiny',
  name: 'Tiny 4-bit',
  maker: 'Test',
  sourceRepo: 'Test/tiny',
  license: 'MIT',
  strength: 'lightweight',
  description: 'A small test model.',
  parameters: { total: 0.6, active: null },
  contextWindow: 40_960,
  capabilities: { thinking: true, vision: false, tools: true },
  released: '2025-04-29',
  mlx: {
    repo: REPO,
    revision: REVISION,
    sizeBytes: SIZE,
    architecture: 'qwen3',
    engine: 'main',
    tools: true,
  },
  gguf: null,
}

async function setup(options: { freeBytes?: number } = {}) {
  const hub = await standInHub()
  const folder = await temporaryFolder()
  const states: LibraryState[] = []
  const library = new ModelLibrary({
    hub: new Hub(hub.url),
    catalog: [ENTRY],
    folder: () => folder,
    format: 'mlx',
    memory: () => ({ limitBytes: 64e9, spillBytes: 0 }),
    onState: (state) => states.push(state),
    freeSpace: async () => options.freeBytes ?? 1e12,
    retryDelayMs: 1,
  })
  const settled = () =>
    expect
      .poll(() => {
        const phase = library.getState().downloads.tiny?.phase
        return phase === undefined || phase === 'failed' || phase === 'paused'
      })
      .toBe(true)
  return { hub, folder, library, states, settled }
}

describe('downloading a model', () => {
  it('fetches the files the engine reads, checks them and moves the model into place', async () => {
    const { folder, library, states, settled } = await setup()
    library.download('tiny')
    await settled()

    const target = join(folder, 'tiny-4bit')
    expect(library.getState().models).toEqual([
      { path: target, name: 'Tiny 4-bit', sizeBytes: WEIGHTS.length, catalogId: 'tiny' },
    ])
    expect((await readdir(target)).sort()).toEqual(
      ['.monstarx-download.json', 'config.json', 'model.safetensors', 'tokenizer.json'].sort(),
    )
    expect(await readFile(join(target, 'model.safetensors'))).toEqual(WEIGHTS)
    // Nothing is left of the download itself.
    expect(await pathExists(join(folder, '.downloads'))).toBe(false)
    expect(states.map((state) => state.downloads.tiny?.phase)).toContain('downloading')
    expect(library.getState().downloads).toEqual({})
  })

  it('continues a file that stopped part-way, from where it stopped', async () => {
    const { hub, folder, library, settled } = await setup()
    const partial = join(folder, '.downloads', 'tiny-4bit', 'model.safetensors')
    hub.behaviour.set('model.safetensors', {
      cutAfter: 100_000,
      // The connection drops once the first part is on disk. Dropped the moment
      // the bytes leave, they may still be on their way to the disk, and a
      // slow machine would start the file over, which is also correct.
      beforeCut: () => until(async () => (await sizeOf(partial)) === 100_000),
    })
    library.download('tiny')
    await settled()

    expect(library.getState().models).toHaveLength(1)
    expect(hub.ranges.get('model.safetensors')).toEqual([null, 'bytes=100000-'])
  })

  it('starts a file over when the server ignores the range it was asked for', async () => {
    const { hub, folder, library, settled } = await setup()
    hub.behaviour.set('model.safetensors', { cutAfter: 100_000, ignoreRange: true })
    library.download('tiny')
    await settled()

    expect(await readFile(join(folder, 'tiny-4bit', 'model.safetensors'))).toEqual(WEIGHTS)
  })

  it('refuses a file that does not match its checksum', async () => {
    const { hub, folder, library, settled } = await setup()
    hub.behaviour.set('model.safetensors', { corrupt: true })
    library.download('tiny')
    await settled()

    expect(library.getState().downloads.tiny).toMatchObject({
      phase: 'failed',
      error: { message: 'A downloaded file was damaged.' },
    })
    expect(library.getState().models).toEqual([])
    expect(await pathExists(join(folder, 'tiny-4bit'))).toBe(false)
  })

  it('does not start when the disk is too full', async () => {
    const { hub, library, settled } = await setup({ freeBytes: 1000 })
    library.download('tiny')
    await settled()

    expect(library.getState().downloads.tiny).toMatchObject({
      phase: 'failed',
      error: { message: 'There is not enough free space.' },
    })
    expect(hub.ranges.size).toBe(0)
  })

  it('deletes what a cancelled download saved', async () => {
    const { hub, folder, library } = await setup()
    hub.behaviour.set('model.safetensors', { stall: true })
    library.download('tiny')
    await expect.poll(() => hub.ranges.has('model.safetensors')).toBe(true)
    await library.cancel('tiny')

    expect(library.getState().downloads).toEqual({})
    expect(await pathExists(join(folder, '.downloads'))).toBe(false)
  })

  it('keeps a stopped download, shows it as paused and continues it later', async () => {
    const { hub, folder, library } = await setup()
    hub.behaviour.set('model.safetensors', { stall: true })
    library.download('tiny')
    await expect.poll(() => library.getState().downloads.tiny?.phase).toBe('downloading')
    await expect.poll(() => hub.ranges.has('model.safetensors')).toBe(true)
    library.stopAll() // as when the app quits
    await expect.poll(() => library.getState().downloads.tiny?.phase).toBe('paused')

    // The next start of the app finds it.
    hub.behaviour.clear()
    const restarted = new ModelLibrary({
      hub: new Hub(hub.url),
      catalog: [ENTRY],
      folder: () => folder,
      format: 'mlx',
      memory: () => ({ limitBytes: null, spillBytes: 0 }),
      onState: () => {},
      freeSpace: async () => 1e12,
      retryDelayMs: 1,
    })
    await restarted.refresh()
    expect(restarted.getState().downloads.tiny).toMatchObject({ phase: 'paused', totalBytes: SIZE })
    restarted.download('tiny')
    await expect.poll(() => restarted.getState().models.length).toBe(1)
    expect(await readFile(join(folder, 'tiny-4bit', 'model.safetensors'))).toEqual(WEIGHTS)
  })
})

describe('the models folder', () => {
  it('lists every model folder in it, one level deep, and matches them to the list', async () => {
    const { folder, library } = await setup()
    const model = { 'config.json': {}, 'model.safetensors': Buffer.alloc(10) }
    await writeFiles(join(folder, 'tiny-4bit'), model)
    await writeFiles(join(folder, 'lmstudio-community', 'Other-MLX-4bit'), model)
    await writeFiles(join(folder, '.hidden'), model)
    await writeFiles(join(folder, 'notes'), { 'readme.txt': 'not a model' })
    await library.refresh()

    expect(library.getState().models.map(({ name, catalogId }) => ({ name, catalogId }))).toEqual([
      { name: 'Other-MLX-4bit', catalogId: null },
      { name: 'Tiny 4-bit', catalogId: 'tiny' },
    ])
  })

  it('deletes a model in it, and refuses anything else', async () => {
    const { folder, library } = await setup()
    await writeFiles(join(folder, 'tiny-4bit'), {
      'config.json': {},
      'model.safetensors': Buffer.alloc(10),
    })
    await library.refresh()
    await expect(library.remove('/tmp')).rejects.toThrow('Only models in the models folder')
    await library.remove(join(folder, 'tiny-4bit'))

    expect(library.getState().models).toEqual([])
    expect(await pathExists(join(folder, 'tiny-4bit'))).toBe(false)
  })
})

describe('the download list', () => {
  const engines = new Map([MAIN_ENGINE, ...EXTRA_ENGINES].map((spec) => [spec.name, spec]))

  it('is complete, with unique models and folders', () => {
    expect(CATALOG.length).toBeGreaterThan(0)
    expect(new Set(CATALOG.map((entry) => entry.id)).size).toBe(CATALOG.length)
    for (const format of ['mlx', 'gguf'] as const) {
      const repos = CATALOG.flatMap((entry) => buildFor(entry, format)?.repo ?? [])
      expect(new Set(repos.map(folderName)).size, format).toBe(repos.length)
    }
  })

  it("offers no tools with a model whose calls the Mac's engine cannot read", () => {
    const llama = CATALOG.find(({ id }) => id === 'llama-3.1-8b') as CatalogEntry
    expect(toCatalogModel(llama, 'mlx')?.capabilities.tools).toBe(false)
    expect(toCatalogModel(llama, 'gguf')?.capabilities.tools).toBe(true)
  })

  it('names, for each MLX build, the engine that runs its architecture', () => {
    for (const { id, mlx } of CATALOG) {
      if (!mlx) continue
      const extra = EXTRA_ENGINES.find((spec) => spec.architectures.includes(mlx.architecture))
      expect(engines.has(mlx.engine), id).toBe(true)
      expect(mlx.engine, id).toBe(extra?.name ?? 'main')
    }
  })

  it('names, for each GGUF build, an architecture the pinned llama.cpp runs', () => {
    const runs = new Set(supported.architectures)
    for (const { id, gguf } of CATALOG) {
      if (gguf) expect(runs.has(gguf.architecture), id).toBe(true)
    }
  })

  it('refuses an entry that is incomplete or could leave its folder', () => {
    const { gguf: _none, ...valid } = ENTRY
    const mlx = ENTRY.mlx as NonNullable<CatalogEntry['mlx']>
    const withMlx = (patch: object) => ({ ...valid, mlx: { ...mlx, ...patch } })
    expect(readCatalog({ models: [valid] })).toHaveLength(1)
    expect(() => readCatalog({ models: [withMlx({ repo: '../escape' })] })).toThrow('repo')
    expect(() => readCatalog({ models: [withMlx({ revision: 'main' })] })).toThrow('revision')
    expect(() => readCatalog({ models: [withMlx({ sizeBytes: 0 })] })).toThrow('size')
    expect(() => readCatalog({ models: [{ ...valid, mlx: undefined }] })).toThrow('build')
    expect(() => readCatalog({ models: [{ ...valid, strength: 'magic' }] })).toThrow('strength')
    expect(() => readCatalog({ models: [{ ...valid, released: 'December' }] })).toThrow('released')
    expect(() =>
      readCatalog({ models: [{ ...valid, parameters: { total: 3, active: 30 } }] }),
    ).toThrow('parameter')
    expect(() => readCatalog({ models: [{ ...valid, description: 'x'.repeat(301) }] })).toThrow(
      'description',
    )
  })

  it('downloads the files the engine reads, and nothing else', () => {
    for (const name of ['config.json', 'model-00001-of-00002.safetensors', 'tokenizer.model']) {
      expect(isWantedFile(name), name).toBe(true)
    }
    for (const name of [
      'README.md',
      'modeling.py',
      'original/model.safetensors',
      '.gitattributes',
    ]) {
      expect(isWantedFile(name), name).toBe(false)
    }
    expect(MANIFEST_FILE.startsWith('.')).toBe(true)
  })
})
