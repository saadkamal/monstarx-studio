import type { CatalogModel, LibraryModel, LibraryState, RecentModel } from '@shared/types'
import { describe, expect, it } from 'vitest'
import { catalogRows, downloadFraction, secondsLeft, yourModels } from './library'

function recent(modelPath: string, adapterPath: string | null = null): RecentModel {
  return {
    modelPath,
    modelName: modelPath.split('/').at(-1) ?? '',
    adapterPath,
    adapterName: adapterPath ? 'adapter' : null,
    sizeBytes: 1,
    lastUsedAt: 0,
  }
}

function inFolder(path: string, name: string, catalogId: string | null = null): LibraryModel {
  return { path, name, sizeBytes: 5e9, catalogId }
}

function catalogModel(id: string, sizeBytes: number): CatalogModel {
  return {
    id,
    name: id,
    maker: 'Maker',
    repo: `org/${id}`,
    revision: 'a'.repeat(40),
    sourceRepo: `org/${id}`,
    license: 'MIT',
    sizeBytes,
    architecture: 'qwen3',
    strength: 'everyday',
    description: 'A small test model.',
    parameters: { total: 0.6, active: null },
    contextWindow: 40_960,
    capabilities: { thinking: true, vision: false, tools: true },
    released: '2025-04-29',
  }
}

describe('yourModels', () => {
  it('lists recent models first, then the rest of the models folder', () => {
    const rows = yourModels(
      [recent('/Models/b'), recent('/elsewhere/c')],
      [inFolder('/Models/a', 'A'), inFolder('/Models/b', 'B from the list', 'b')],
    )
    expect(rows.map((row) => [row.name, row.inModelsFolder])).toEqual([
      ['B from the list', true],
      ['c', false],
      ['A', true],
    ])
  })

  it('keeps a model and the same model with an adapter as two rows, deletable only alone', () => {
    const rows = yourModels([recent('/Models/b', '/adapters/x')], [inFolder('/Models/b', 'B')])
    expect(rows.map((row) => [row.adapterPath, row.inModelsFolder])).toEqual([
      ['/adapters/x', false],
      [null, true],
    ])
  })
})

describe('catalogRows', () => {
  const library: LibraryState = {
    folder: '/Models',
    catalog: [catalogModel('small', 5e9), catalogModel('huge', 80e9), catalogModel('big', 90e9)],
    models: [inFolder('/Models/big', 'big', 'big')],
    downloads: {},
    freeBytes: 1e12,
    memoryLimitBytes: 40e9,
  }

  it('sets apart what this computer cannot run, unless it is already here', () => {
    const { rows, tooLarge } = catalogRows(library)
    expect(rows.map((row) => [row.model.id, row.fit, row.path])).toEqual([
      ['small', 'fits', null],
      ['big', 'too-large', '/Models/big'],
    ])
    expect(tooLarge.map((row) => row.model.id)).toEqual(['huge'])
  })

  it('shows every model as fitting when memory is not known yet', () => {
    const { rows, tooLarge } = catalogRows({ ...library, memoryLimitBytes: null })
    expect(rows).toHaveLength(3)
    expect(tooLarge).toEqual([])
  })
})

describe('download progress', () => {
  it('works out the share done and the time left', () => {
    const download = {
      phase: 'downloading' as const,
      receivedBytes: 25e8,
      totalBytes: 10e9,
      bytesPerSecond: 50e6,
    }
    expect(downloadFraction(download)).toBe(0.25)
    expect(secondsLeft(download)).toBe(150)
    expect(secondsLeft({ ...download, bytesPerSecond: null })).toBeNull()
    expect(secondsLeft({ phase: 'paused', receivedBytes: 1, totalBytes: 2 })).toBeNull()
  })
})
