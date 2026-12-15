import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterEach, expect, it } from 'vitest'
import { companionPlan, LocalCompanion } from './opensky'

const roots: string[] = []
function home() {
  const dir = mkdtempSync(join(tmpdir(), 'opensky-test-'))
  roots.push(dir)
  return dir
}
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true })
})

it('keeps MiniCPM on loopback with a separate cache policy for each launch', () => {
  const dir = home()
  const normal = companionPlan('minicpm', dir)
  const saver = companionPlan('minicpm', dir, true)
  expect(normal.args.slice(0, 4)).toEqual(['--host', '127.0.0.1', '--port', '9060'])
  expect(normal.args).toContain('8192')
  expect(normal.args).not.toContain('-ctk')
  expect(saver.args).toContain('4096')
  expect(saver.args.slice(-6)).toEqual(['-ctk', 'q8_0', '-ctv', 'q8_0', '-fa', 'on'])
  expect(saver.saving).toBe(true)
  expect(saver.file).toEqual(normal.file)
  expect(saver.model).toEqual(normal.model)
})
it('never applies MiniCPM arguments to Whisper or launches an unknown service', () => {
  const dir = home()
  const speech = companionPlan('whisper', dir, true)
  expect(speech.saving).toBe(false)
  expect(speech.args.slice(0, 4)).toEqual(['--host', '127.0.0.1', '--port', '8178'])
  expect(speech.model).toMatch(/ggml-base\.bin$/)
  expect(speech.args.slice(-2)).toEqual(['--language', 'auto'])
  expect(speech.args).not.toContain('--ctx-size')
  expect(() => companionPlan('../any' as 'whisper', dir)).toThrow(/Unknown/)
})
it('uses the old English model until multilingual setup finishes', () => {
  const server = new LocalCompanion('whisper', home())
  const { model } = server.plan
  mkdirSync(dirname(model), { recursive: true })
  writeFileSync(join(dirname(model), 'ggml-base.en.bin'), '')
  expect(server.info().speech).toBe('base.en')
  expect(server.plan.args.slice(-2)).toEqual(['--language', 'en'])
  writeFileSync(model, '')
  expect(server.plan.model).toBe(model)
  expect(server.plan.args.slice(-2)).toEqual(['--language', 'auto'])
  expect(server.info().speech).toBe('base')
  // A small model left on disk does not override the user's choice.
  writeFileSync(join(dirname(model), 'ggml-small.bin'), '')
  expect(server.info().speech).toBe('base')
  writeFileSync(join(server.plan.cwd, 'use-small'), '')
  expect(server.info().speech).toBe('small')
  expect(server.plan.model).toMatch(/ggml-small\.bin$/)
  expect(server.plan.args.slice(-2)).toEqual(['--language', 'auto'])
})
it('reports missing files and respects Stop during startup without launching a child', async () => {
  const server = new LocalCompanion('whisper', home())
  expect(await server.start()).toBe('missing')
  const { file, model } = server.plan
  mkdirSync(dirname(model), { recursive: true })
  writeFileSync(file, '')
  expect(server.status()).toBe('missing')
  writeFileSync(model, '')
  expect(server.status()).toBe('idle')
  const pending = server.start()
  expect(server.status()).toBe('starting')
  server.stop()
  expect(await pending).toBe('idle')
  expect(server.info()).toEqual({ state: 'idle', saving: false, speech: 'base' })
})
