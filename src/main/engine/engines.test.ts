/** Which engine runs which model, with engines that are installed or not, as their marker files say. */

import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { temporaryFolder, writeFiles } from '../testing'
import { type EngineSpec, MAIN_ENGINE } from './catalog'
import { Engines } from './engines'
import { type EngineProbe, PROBE_VERSION } from './probe'

const EXTRA: EngineSpec = {
  id: 'mlx-lm-extra',
  name: 'extra',
  additionalRequirements: [],
  python: '3.12',
  requirement: 'mlx-lm',
  buildEnv: {},
  architectures: ['inkling2_loop', 'qwen3'],
}

/** Makes an engine look installed: its marker, as the installer writes it last, and its Python. */
async function install(
  root: string,
  spec: EngineSpec,
  modelTypes: string[],
  memorySaver: boolean,
): Promise<void> {
  const probe: EngineProbe = {
    pythonVersion: '3.12',
    mlxLmVersion: '0.32',
    modelTypes,
    imageModelTypes: [],
    memorySaver,
    memoryLimitBytes: 40e9,
    version: PROBE_VERSION,
  }
  await writeFiles(join(root, 'environments', spec.id), {
    'installed.json': probe,
    [process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python']: '',
  })
}

async function engines(installed: {
  main?: string[]
  extra?: string[]
  /** The installed engines that can keep experts on the SSD. */
  savers?: ('main' | 'extra')[]
}): Promise<Engines> {
  const root = await temporaryFolder()
  const saves = (name: 'main' | 'extra') => installed.savers?.includes(name) ?? false
  if (installed.main) await install(root, MAIN_ENGINE, installed.main, saves('main'))
  if (installed.extra) await install(root, EXTRA, installed.extra, saves('extra'))
  const found = new Engines({
    rootDir: root,
    probeScript: 'probe.py',
    serverScript: 'mlx_server.py',
    customPython: () => null,
    onMainState: () => {},
    extraEngines: [EXTRA],
  })
  await found.detect()
  return found
}

describe('Engines', () => {
  it('offers Memory Saver for what an engine that has it runs', async () => {
    const saver = async (installed: Parameters<typeof engines>[0]) =>
      [...((await engines(installed)).host().memorySaverArchitectures ?? [])].sort()

    expect(await saver({ main: ['qwen3'] })).toEqual([])
    // An engine that is not installed yet comes with the same MLX as the main one.
    expect(await saver({ main: ['qwen3'], savers: ['main'] })).toEqual(['inkling2_loop', 'qwen3'])
    const both = { main: ['qwen3'], extra: ['inkling2_loop'] }
    expect(await saver({ ...both, savers: ['main'] })).toEqual(['qwen3'])
    expect(await saver({ ...both, savers: ['main', 'extra'] })).toEqual(['inkling2_loop', 'qwen3'])
  })

  it('runs on the main engine what it supports, and the rest on the engine made for it', async () => {
    const found = await engines({ main: ['qwen3', 'qwen4_moe'] })

    expect(found.forArchitecture('qwen4_moe')).toBe(found.main)
    // The main engine runs qwen3, so the other engine is never used for it.
    expect(found.forArchitecture('qwen3')).toBe(found.main)
    expect(found.forArchitecture('inkling2_loop')).toBe(found.extras[0])
    expect(found.forArchitecture('made_up')).toBe(found.main)
  })

  it('counts an architecture as installable until its engine is installed', async () => {
    const before = (await engines({ main: ['qwen3'] })).host()
    expect([...(before.supportedArchitectures ?? [])]).toEqual(['qwen3'])
    expect([...(before.installableArchitectures ?? [])]).toEqual(['inkling2_loop'])
    expect(before.memoryLimitBytes).toBe(40e9)

    const after = (await engines({ main: ['qwen3'], extra: ['inkling2_loop', 'qwen3'] })).host()
    expect([...(after.supportedArchitectures ?? [])].sort()).toEqual(['inkling2_loop', 'qwen3'])
    expect(after.installableArchitectures?.size).toBe(0)
  })

  it('claims nothing about architectures before the main engine is installed', async () => {
    const host = (await engines({})).host()
    expect(host.supportedArchitectures).toBeNull()
    expect(host.installableArchitectures).toBeUndefined()
  })
})
