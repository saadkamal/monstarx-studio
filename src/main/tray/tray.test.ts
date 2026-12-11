import { yourModels } from '@shared/models'
import { modelInfo, recentModel } from '@shared/testing'
import type { EngineState, ShareClient } from '@shared/types'
import { describe, expect, it } from 'vitest'
import { type TrayItem, type TrayStatus, trayIconState, trayItems, trayToolTip } from './items'

function status(overrides: Partial<TrayStatus> = {}): TrayStatus {
  return {
    appName: 'MonstarX Studio',
    engine: { phase: 'idle' },
    memoryBytes: null,
    sharing: false,
    share: { phase: 'off' },
    models: yourModels(
      [recentModel('/Models/qwen', '/adapters/abliterated')],
      [{ path: '/Models/gemma', name: 'Gemma 4', sizeBytes: 1, catalogId: null }],
    ),
    ...overrides,
  }
}

const qwen = modelInfo({ path: '/Models/qwen', name: 'qwen' })
const abliterated = {
  path: '/adapters/abliterated',
  name: 'abliterated',
  kind: 'lora',
  rank: 8,
  targetCount: 1,
  sizeBytes: 1,
  issues: [],
}

const ready: EngineState = {
  phase: 'ready',
  target: { model: qwen, adapter: abliterated },
  api: {
    baseUrl: 'http://127.0.0.1:8080/v1',
    modelId: 'qwen',
    port: 8080,
    usingFallbackPort: false,
  },
  loadSeconds: 6,
  memoryBytes: 18e9,
  contextBytesPerToken: null,
  acceptsImages: false,
  contextSize: null,
}

function client(overrides: Partial<ShareClient>): ShareClient {
  return {
    address: '192.168.1.40',
    name: null,
    app: null,
    present: false,
    replying: 0,
    lastSeenAt: 0,
    ...overrides,
  }
}

/** The menu as lines of text: greyed lines in brackets, check boxes ticked or not, submenus indented. */
function outline(items: TrayItem[], depth = 0): string[] {
  const pad = '  '.repeat(depth)
  return items.flatMap((item) => {
    if (item.type === 'separator') return [`${pad}---`]
    if (item.type === 'status') return [`${pad}(${item.label})`]
    if (item.type === 'submenu') return [`${pad}${item.label} >`, ...outline(item.items, depth + 1)]
    const box = item.checked === undefined ? '' : item.checked ? '[x] ' : '[ ] '
    return [`${pad}${box}${item.label}`]
  })
}

describe('the menu bar icon', () => {
  it('offers the models on this computer while none is loaded', () => {
    expect(outline(trayItems(status()))).toEqual([
      '(No model loaded)',
      '---',
      'Load Model >',
      '  [ ] qwen + abliterated',
      '  [ ] Gemma 4',
      '  ---',
      '  All Models…',
      '---',
      '[ ] Share on This Network',
      '---',
      'Open MonstarX Studio',
      'Settings…',
      '---',
      'Quit MonstarX Studio',
    ])
    expect(trayIconState(status())).toBe('idle')
    expect(trayToolTip(status())).toBe('MonstarX Studio\nNo model loaded')
  })

  it('shows the loaded model, the memory it takes and who is connected', () => {
    const serving = status({
      engine: ready,
      memoryBytes: 19_800_000_000,
      sharing: true,
      share: {
        phase: 'on',
        port: 8090,
        addresses: ['http://192.168.1.20:8090'],
        clients: [
          client({ address: '192.168.1.30', name: 'Saad’s MacBook Air', replying: 1 }),
          client({ address: '192.168.1.40', app: 'curl' }),
        ],
      },
    })
    expect(outline(trayItems(serving))).toEqual([
      '(qwen + abliterated)',
      '(Using 19.8 GB of memory)',
      '2 computers connected >',
      '  (Saad’s MacBook Air (writing a reply))',
      '  (192.168.1.40)',
      '---',
      'Unload Model',
      'Load Model >',
      '  [x] qwen + abliterated',
      '  [ ] Gemma 4',
      '  ---',
      '  All Models…',
      '---',
      '[x] Share on This Network',
      '---',
      'Open MonstarX Studio',
      'Settings…',
      '---',
      'Quit MonstarX Studio',
    ])
    expect(trayIconState(serving)).toBe('ready')
    expect(trayToolTip(serving)).toBe('MonstarX Studio\nqwen + abliterated')
  })

  it('says when no one is connected, and when sharing could not start', () => {
    const on = status({
      sharing: true,
      share: { phase: 'on', port: 8090, addresses: [], clients: [] },
    })
    expect(outline(trayItems(on))).toContain('(No computers connected)')
    const failed = status({
      sharing: true,
      share: { phase: 'failed', error: { message: 'Port 8090 is in use.' } },
    })
    const lines = outline(trayItems(failed))
    expect(lines.slice(lines.indexOf('[x] Share on This Network'))[1]).toBe(
      '(Port 8090 is in use.)',
    )
  })

  it('stops a load, and disconnects from a model on another computer', () => {
    const loading = status({
      engine: {
        phase: 'loading',
        target: { model: qwen, adapter: null },
        startedAt: 0,
        setup: null,
      },
    })
    expect(outline(trayItems(loading)).slice(0, 4)).toEqual([
      '(Loading qwen)',
      '---',
      'Stop Loading',
      'Load Model >',
    ])

    const remote: EngineState = {
      ...ready,
      target: {
        model: modelInfo({
          name: 'remote-model',
          format: 'remote',
          remote: {
            baseUrl: 'http://studio.local:8090/v1',
            modelId: 'remote-model',
            kind: 'monstarx',
            host: 'studio.local',
          },
        }),
        adapter: null,
      },
    }
    // Memory taken on another computer is not this computer's.
    expect(outline(trayItems(status({ engine: remote, memoryBytes: 1e9 }))).slice(0, 5)).toEqual([
      '(remote-model)',
      '(On studio.local)',
      '---',
      'Disconnect',
      'Load Model >',
    ])
  })

  it('names the model that did not load, and says when there are no models yet', () => {
    const failed = status({
      engine: {
        phase: 'failed',
        target: { model: qwen, adapter: null },
        error: { message: 'Out of memory.' },
      },
      models: [],
    })
    expect(outline(trayItems(failed)).slice(0, 7)).toEqual([
      '(qwen did not load)',
      '---',
      'Load Model >',
      '  (No models yet)',
      '  ---',
      '  All Models…',
      '---',
    ])
  })
})
