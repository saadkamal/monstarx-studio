/**
 * Drives the engine manager with a stand-in engine: a small Node script that
 * behaves like `mlx_server.py` as far as the manager can tell. That covers the
 * whole lifecycle without Python or a model.
 */

import { chmod, writeFile } from 'node:fs/promises'
import { createServer } from 'node:net'
import { join } from 'node:path'
import { generationParams, modelInfo } from '@shared/testing'
import type { EngineState, EnvironmentState } from '@shared/types'
import { afterEach, describe, expect, it } from 'vitest'
import { temporaryFolder } from '../testing'
import type { EngineRuntime } from './environment'
import { MlxLauncher } from './launch'
import { EngineManager, type EngineSource } from './manager'
import { PROBE_VERSION } from './probe'

const FAKE_ENGINE = `#!/usr/bin/env node
const http = require('node:http')
const args = process.argv.slice(2)
const mode = process.env.FAKE_ENGINE_MODE || 'ok'
const port = Number(args[args.indexOf('--port') + 1])
const emit = (event) => console.log('@@mxs ' + JSON.stringify(event))

console.error('INFO fake engine starting in mode ' + mode)
emit({ event: 'loading' })
if (mode === 'fail') {
  console.error('ValueError: Model type made_up not supported.')
  emit({ event: 'load_failed', error: 'ValueError: Model type made_up not supported.' })
  process.exit(1)
}
if (mode !== 'slow') {
  http
    .createServer((request, response) => {
      if (request.url === '/crash') process.exit(9)
      response.end('{"status": "ok"}')
    })
    .listen(port, '127.0.0.1', () => {
      emit({ event: 'loaded', seconds: 0.5, active_memory: 1234, context_bytes_per_token: 20480 })
      emit({ event: 'memory', bytes: 5000 })
    })
}
process.stdin.on('end', () => process.exit(0)).resume()
`

const target = { model: modelInfo({ name: 'base' }), adapter: null }

/** An engine that is already installed, or none at all. */
function installed(runtime: EngineRuntime | null): EngineSource {
  return {
    launcher: () => launcherFor(runtime),
    getState: () => ({ phase: 'missing' }),
    installOnDemand: false,
    install: async () => {},
  }
}

/** What starts the stand-in engine, as an installed MLX environment would start mlx_server.py. */
function launcherFor(runtime: EngineRuntime | null) {
  return runtime ? new MlxLauncher(runtime.pythonPath, 'mlx_server.py', '/cache') : null
}

async function fakeRuntime(): Promise<EngineRuntime> {
  const fake = join(await temporaryFolder(), 'fake-engine')
  await writeFile(fake, FAKE_ENGINE)
  await chmod(fake, 0o755)
  return {
    pythonPath: fake,
    source: 'managed',
    probe: {
      pythonVersion: '3.12',
      mlxLmVersion: '0',
      modelTypes: [],
      imageModelTypes: [],
      memorySaver: false,
      memoryLimitBytes: null,
      version: PROBE_VERSION,
    },
  }
}

describe.skipIf(process.platform === 'win32')('EngineManager', () => {
  const managers: EngineManager[] = []
  afterEach(() => {
    for (const manager of managers.splice(0)) manager.dispose()
    delete process.env.FAKE_ENGINE_MODE
  })

  async function setup(mode: 'ok' | 'fail' | 'slow', preferredPort = 0) {
    process.env.FAKE_ENGINE_MODE = mode
    const states: EngineState[] = []
    const memory: (number | null)[] = []
    const source = installed(await fakeRuntime())
    const manager = new EngineManager({
      preferredPort: () => preferredPort,
      onState: (state) => states.push(state),
      onMemory: (bytes) => memory.push(bytes),
    })
    managers.push(manager)
    const phase = (wanted: EngineState['phase']) =>
      expect.poll(() => manager.getState().phase, { timeout: 10_000 }).toBe(wanted)
    return { manager, states, memory, phase, source }
  }

  it('loads a model and reports where its API is', async () => {
    const { manager, states, phase, source } = await setup('ok')
    await manager.load(target, generationParams(), source)
    await phase('ready')

    expect(states.map((state) => state.phase)).toEqual(['loading', 'ready'])
    const state = manager.getState()
    if (state.phase !== 'ready') throw new Error('not ready')
    expect(state.api.baseUrl).toBe(`http://127.0.0.1:${state.api.port}/v1`)
    expect(state.api.modelId).toBe('base')
    expect(state).toMatchObject({
      loadSeconds: 0.5,
      memoryBytes: 1234,
      contextBytesPerToken: 20_480,
    })
    expect(manager.getLog().join('\n')).toContain('fake engine starting')
  })

  it('passes on the memory the engine takes, until it is unloaded', async () => {
    const { manager, memory, phase, source } = await setup('ok')
    await manager.load(target, generationParams(), source)
    await phase('ready')
    await expect.poll(() => manager.getMemory()).toBe(5000)

    await manager.unload()
    expect(manager.getMemory()).toBeNull()
    expect(memory).toEqual([5000, null])
  })

  it('explains a model that fails to load', async () => {
    const { manager, phase, source } = await setup('fail')
    await manager.load(target, generationParams(), source)
    await phase('failed')

    const state = manager.getState()
    if (state.phase !== 'failed') throw new Error('not failed')
    expect(state.error.message).toContain('"made_up"')
    expect(state.error.details).toContain('Model type made_up not supported')
  })

  it('reports an engine that dies after loading', async () => {
    const { manager, phase, source } = await setup('ok')
    await manager.load(target, generationParams(), source)
    await phase('ready')
    const state = manager.getState()
    if (state.phase !== 'ready') throw new Error('not ready')

    await fetch(`http://127.0.0.1:${state.api.port}/crash`).catch(() => {})
    await phase('failed')
    expect(manager.getState()).toMatchObject({
      error: { message: 'The engine stopped unexpectedly.' },
    })
  })

  it('unloads by ending the process, even in the middle of a load', async () => {
    const { manager, states, phase, source } = await setup('slow')
    await manager.load(target, generationParams(), source)
    await phase('loading')
    await manager.unload()

    expect(manager.getState()).toEqual({ phase: 'idle' })
    // A cancelled load is not a failure.
    expect(states.map((state) => state.phase)).toEqual(['loading', 'idle'])
  })

  it('moves to a free port when the preferred one is taken', async () => {
    const blocker = createServer()
    await new Promise<void>((resolve) => blocker.listen(0, '127.0.0.1', resolve))
    const taken = (blocker.address() as { port: number }).port
    try {
      const { manager, phase, source } = await setup('ok', taken)
      await manager.load(target, generationParams(), source)
      await phase('ready')
      const state = manager.getState()
      if (state.phase !== 'ready') throw new Error('not ready')
      expect(state.api.usingFallbackPort).toBe(true)
      expect(state.api.port).not.toBe(taken)
    } finally {
      blocker.close()
    }
  })

  it('fails clearly when no engine is installed', async () => {
    const states: EngineState[] = []
    const manager = new EngineManager({
      preferredPort: () => 0,
      onState: (state) => states.push(state),
    })
    await manager.load(target, generationParams(), installed(null))
    expect(states).toEqual([
      expect.objectContaining({
        phase: 'failed',
        error: expect.objectContaining({ message: 'The engine is not set up yet.' }),
      }),
    ])
  })

  describe('with an engine installed on demand', () => {
    /** An engine that installs when asked, reporting steps, and resolves when `finish` is called. */
    function onDemand(outcome: EngineRuntime | Error) {
      let runtime: EngineRuntime | null = null
      let state: EnvironmentState = { phase: 'missing' }
      let finish: () => void = () => {}
      const source: EngineSource = {
        launcher: () => launcherFor(runtime),
        getState: () => state,
        installOnDemand: true,
        install: (onState) =>
          new Promise<void>((resolve) => {
            onState?.({ phase: 'installing', step: 'engine', detail: 'Resolving mlx-lm' })
            finish = () => {
              if (outcome instanceof Error) {
                state = { phase: 'failed', error: { message: outcome.message } }
              } else {
                runtime = outcome
              }
              resolve()
            }
          }),
      }
      return { source, finish: () => finish() }
    }

    function manager(states: EngineState[]) {
      const created = new EngineManager({
        preferredPort: () => 0,
        onState: (state) => states.push(state),
      })
      managers.push(created)
      return created
    }

    it('installs the engine first, showing its steps, then loads', async () => {
      process.env.FAKE_ENGINE_MODE = 'ok'
      const states: EngineState[] = []
      const engine = manager(states)
      const { source, finish } = onDemand(await fakeRuntime())
      const loading = engine.load(target, generationParams(), source)
      await expect.poll(() => states.length).toBe(2)
      finish()
      await loading
      await expect.poll(() => engine.getState().phase, { timeout: 10_000 }).toBe('ready')

      const setups = states.map((state) => (state.phase === 'loading' ? state.setup : state.phase))
      expect(setups).toEqual([
        { step: 'tools', detail: null },
        { step: 'engine', detail: 'Resolving mlx-lm' },
        null,
        'ready',
      ])
    })

    it('reports an install that fails', async () => {
      const states: EngineState[] = []
      const engine = manager(states)
      const { source, finish } = onDemand(new Error('uv could not reach the network.'))
      const loading = engine.load(target, generationParams(), source)
      await expect.poll(() => states.length).toBe(2) // the install has started
      finish()
      await loading
      expect(engine.getState()).toMatchObject({
        phase: 'failed',
        error: { message: 'uv could not reach the network.' },
      })
    })

    it('starts nothing when unloaded during the install', async () => {
      process.env.FAKE_ENGINE_MODE = 'ok'
      const states: EngineState[] = []
      const engine = manager(states)
      const { source, finish } = onDemand(await fakeRuntime())
      const loading = engine.load(target, generationParams(), source)
      await expect.poll(() => states.length).toBe(2) // the install has started
      await engine.unload()
      finish()
      await loading
      expect(engine.getState()).toEqual({ phase: 'idle' })
      expect(states.at(-1)).toEqual({ phase: 'idle' })
    })
  })
})
