/** The models folder and the download list on a computer that runs GGUF models. */

import { createHash } from 'node:crypto'
import { readdir } from 'node:fs/promises'
import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { join } from 'node:path'
import type { LibraryState } from '@shared/types'
import { afterEach, describe, expect, it } from 'vitest'
import { pathExists } from '../files'
import { gguf, temporaryFolder, writeFiles } from '../testing'
import { type CatalogEntry, readCatalog, toCatalogModel } from './catalog'
import { Hub } from './hub'
import { ModelLibrary } from './library'

const REPO = 'ggml-org/Tiny-GGUF'
const REVISION = 'b'.repeat(40)
const MODEL = Buffer.concat([gguf({ 'general.architecture': 'qwen3' }), Buffer.alloc(64 * 1024, 3)])
const PROJECTOR = gguf({ 'general.type': 'mmproj', 'general.architecture': 'clip' })

const sha256 = (content: Buffer) => createHash('sha256').update(content).digest('hex')

const ENTRY: CatalogEntry = {
  id: 'tiny',
  name: 'Tiny',
  maker: 'Test',
  sourceRepo: 'Test/Tiny',
  license: 'MIT',
  strength: 'lightweight',
  description: 'A small test model.',
  parameters: { total: 0.6, active: null },
  contextWindow: 40_960,
  capabilities: { thinking: true, vision: true, tools: false },
  released: '2026-01-01',
  mlx: null,
  gguf: {
    repo: REPO,
    revision: REVISION,
    quantization: 'Q4_K_M',
    architecture: 'qwen3',
    // In a folder of its own in the repository, as some repositories keep large quantizations.
    files: [{ path: 'Q4_K_M/Tiny-Q4_K_M.gguf', sizeBytes: MODEL.length, sha256: sha256(MODEL) }],
    projector: { path: 'mmproj-F16.gguf', sizeBytes: PROJECTOR.length, sha256: sha256(PROJECTOR) },
  },
}

const servers: Server[] = []
afterEach(() => {
  for (const server of servers.splice(0)) {
    server.closeAllConnections()
    server.close()
  }
})

/** Serves the two files at the pinned revision, and records what was asked for. */
async function standInHub(): Promise<{ url: string; asked: string[] }> {
  const files: Record<string, Buffer> = {
    'Q4_K_M/Tiny-Q4_K_M.gguf': MODEL,
    'mmproj-F16.gguf': PROJECTOR,
  }
  const asked: string[] = []
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url ?? '/', 'http://hub').pathname)
    asked.push(path)
    const prefix = `/${REPO}/resolve/${REVISION}/`
    const content = path.startsWith(prefix) ? files[path.slice(prefix.length)] : undefined
    if (!content) {
      response.writeHead(404).end()
      return
    }
    response.writeHead(200, { 'content-length': content.length })
    response.end(content)
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  servers.push(server)
  return { url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, asked }
}

async function setup(folder?: string) {
  const hub = await standInHub()
  const modelsFolder = folder ?? (await temporaryFolder())
  const states: LibraryState[] = []
  const library = new ModelLibrary({
    hub: new Hub(hub.url),
    catalog: [
      ENTRY,
      {
        ...ENTRY,
        id: 'mac-only',
        gguf: null,
        mlx: {
          repo: 'a/b',
          revision: REVISION,
          sizeBytes: 1,
          architecture: 'qwen3',
          engine: 'main',
          tools: true,
        },
      },
    ],
    folder: () => modelsFolder,
    format: 'gguf',
    memory: () => ({ limitBytes: 8e9, spillBytes: 16e9 }),
    onState: (state) => states.push(state),
    freeSpace: async () => 1e12,
    retryDelayMs: 1,
  })
  return { library, hub, folder: modelsFolder, states }
}

describe('the models folder with GGUF models', () => {
  it('offers the GGUF build of each model that has one', async () => {
    const { library } = await setup()
    const state = library.getState()
    expect(state.catalog.map((model) => model.id)).toEqual(['tiny'])
    expect(state.catalog[0]).toMatchObject({
      repo: REPO,
      sizeBytes: MODEL.length + PROJECTOR.length,
      architecture: 'qwen3',
      capabilities: { vision: true },
    })
    expect(state.memorySpillBytes).toBe(16e9)
  })

  it('downloads the files the list names, checked, into a folder of their own', async () => {
    const { library, hub, folder } = await setup()
    library.download('tiny')
    await expect
      .poll(() => library.getState().models.map((model) => model.catalogId), { timeout: 10_000 })
      .toEqual(['tiny'])

    const target = join(folder, 'Tiny-GGUF')
    expect((await readdir(target)).sort()).toEqual([
      '.monstarx-download.json',
      'Tiny-Q4_K_M.gguf',
      'mmproj-F16.gguf',
    ])
    expect(library.getState().models).toEqual([
      {
        path: join(target, 'Tiny-Q4_K_M.gguf'),
        name: 'Tiny',
        sizeBytes: MODEL.length,
        catalogId: 'tiny',
      },
    ])
    // Named files need no file list from the repository.
    expect(hub.asked.some((path) => path.startsWith('/api/'))).toBe(false)

    await library.remove(join(target, 'Tiny-Q4_K_M.gguf'))
    expect(await pathExists(target)).toBe(false)
    expect(library.getState().models).toEqual([])
  })

  it('lists GGUF files put there another way, a split model once', async () => {
    const folder = await temporaryFolder()
    await writeFiles(folder, {
      'Loose-Q8_0.gguf': MODEL,
      'lmstudio-community/Gemma-GGUF/gemma-Q4_K_M.gguf': MODEL,
      'lmstudio-community/Gemma-GGUF/mmproj-gemma-F16.gguf': PROJECTOR,
      'Big/Big-00001-of-00002.gguf': MODEL,
      'Big/Big-00002-of-00002.gguf': Buffer.alloc(1000),
      'Notes/readme.txt': 'not a model',
    })
    const { library } = await setup(folder)
    await library.refresh()
    expect(library.getState().models).toEqual([
      {
        path: join(folder, 'Big', 'Big-00001-of-00002.gguf'),
        name: 'Big',
        sizeBytes: MODEL.length + 1000,
        catalogId: null,
      },
      {
        path: join(folder, 'lmstudio-community', 'Gemma-GGUF', 'gemma-Q4_K_M.gguf'),
        name: 'gemma-Q4_K_M',
        sizeBytes: MODEL.length,
        catalogId: null,
      },
      {
        path: join(folder, 'Loose-Q8_0.gguf'),
        name: 'Loose-Q8_0',
        sizeBytes: MODEL.length,
        catalogId: null,
      },
    ])

    // A model put there another way goes file by file, its parts included.
    await library.remove(join(folder, 'Big', 'Big-00001-of-00002.gguf'))
    expect(await readdir(join(folder, 'Big'))).toEqual([])
    await library.remove(join(folder, 'Loose-Q8_0.gguf'))
    expect(
      await pathExists(join(folder, 'lmstudio-community', 'Gemma-GGUF', 'mmproj-gemma-F16.gguf')),
    ).toBe(true)
    expect(library.getState().models.map((model) => model.name)).toEqual(['gemma-Q4_K_M'])
  })
})

describe('GGUF builds in the download list', () => {
  const { mlx: _mlx, ...valid } = ENTRY
  const gguf_ = ENTRY.gguf as NonNullable<CatalogEntry['gguf']>
  const withGguf = (patch: object) => ({ ...valid, gguf: { ...gguf_, ...patch } })

  it('are read strictly', () => {
    expect(readCatalog({ models: [valid] })[0]?.gguf).toEqual(ENTRY.gguf)
    const file = gguf_.files[0] as NonNullable<(typeof gguf_.files)[0]>
    expect(() => readCatalog({ models: [withGguf({ files: [] })] })).toThrow('GGUF files')
    expect(() =>
      readCatalog({ models: [withGguf({ files: [{ ...file, sha256: 'abc' }] })] }),
    ).toThrow('sha256')
    expect(() =>
      readCatalog({ models: [withGguf({ files: [{ ...file, path: '../escape.gguf' }] })] }),
    ).toThrow('path')
    expect(() =>
      readCatalog({ models: [withGguf({ files: [{ ...file, path: 'model.safetensors' }] })] }),
    ).toThrow('path')
  })

  it('read images only with their image encoder', () => {
    expect(toCatalogModel(ENTRY, 'gguf')?.capabilities.vision).toBe(true)
    const textOnly = { ...ENTRY, gguf: { ...gguf_, projector: null } }
    expect(toCatalogModel(textOnly, 'gguf')?.capabilities.vision).toBe(false)
    expect(toCatalogModel(ENTRY, 'mlx')).toBeNull()
  })
})
