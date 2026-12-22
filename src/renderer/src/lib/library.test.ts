import type { CatalogModel, LibraryModel, LibraryState } from '@shared/types'
import { describe, expect, it } from 'vitest'
import { catalogRows, downloadFraction, secondsLeft } from './library'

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

describe('catalogRows', () => {
  const library: LibraryState = {
    folder: '/Models',
    catalog: [catalogModel('small', 5e9), catalogModel('huge', 80e9), catalogModel('big', 90e9)],
    models: [inFolder('/Models/big', 'big', 'big')],
    downloads: {},
    freeBytes: 1e12,
    memoryLimitBytes: 40e9,
    memorySpillBytes: 0,
  }

  it('sets apart what this computer cannot run, unless it is already here', () => {
    const { rows, tooLarge } = catalogRows(library)
    expect(rows.map((row) => [row.model.id, row.fit, row.path])).toEqual([
      ['small', 'fits', null],
      ['big', 'too-large', '/Models/big'],
    ])
    expect(tooLarge.map((row) => row.model.id)).toEqual(['huge'])
  })

  it('keeps mixture-of-experts models in view on smaller Macs that have Memory Saver', () => {
    const experts = { ...catalogModel('moe', 32e9), parameters: { total: 35, active: 3 } }
    const small = {
      ...library,
      catalog: [experts, catalogModel('dense', 32e9)],
      memoryLimitBytes: 12e9,
    }
    expect(catalogRows(small).tooLarge).toHaveLength(2)
    const { rows, tooLarge } = catalogRows({ ...small, memorySaverAvailable: true })
    expect(rows.map((row) => [row.model.id, row.memorySaver])).toEqual([['moe', true]])
    expect(tooLarge.map((row) => row.model.id)).toEqual(['dense'])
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
