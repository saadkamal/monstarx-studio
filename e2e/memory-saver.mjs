// Real-checkpoint test for a mixture-of-experts MLX model on Apple silicon, such
// as Qwen4 35B-A3B. Set MXS_E2E_MODEL and MXS_E2E_PYTHON as in smoke.mjs. For
// Qwen4, set MXS_E2E_DRAFT to a folder with its draft model to download nothing.
import assert from 'node:assert/strict'
import { cp, mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { _electron as electron } from 'playwright'

const model = process.env.MXS_E2E_MODEL
const python = process.env.MXS_E2E_PYTHON
if (!model || !python) throw new Error('Set MXS_E2E_MODEL and MXS_E2E_PYTHON.')
const { model_type } = JSON.parse(await readFile(join(model, 'config.json'), 'utf8'))
const qwen4 = model_type.startsWith('qwen4')
const root = resolve(import.meta.dirname, '..')
const data = await mkdtemp(join(tmpdir(), 'studio-saver-test-'))
const appPath = process.env.MXS_E2E_APP
let app
try {
  // An existing draft cache keeps the isolated test offline. The engine
  // still verifies each file before using it.
  if (process.env.MXS_E2E_DRAFT) {
    await cp(process.env.MXS_E2E_DRAFT, join(data, 'engine', 'memory-saver', 'draft'), {
      recursive: true,
    })
  }
  // Versions up to 0.8.0 kept copies of experts here. The app removes them.
  const oldCopies = join(data, 'engine', 'memory-saver', 'models')
  await mkdir(join(oldCopies, 'some-model'), { recursive: true })
  await writeFile(join(oldCopies, 'some-model', 'experts-v1-abc.bin'), 'old')
  await writeFile(
    join(data, 'settings.json'),
    JSON.stringify({
      customPython: python,
      language: 'en',
      apiPort: 18536,
      greetOnLoad: false,
      checkForUpdates: false,
      modelsFolder: join(data, 'models'),
      modelParams: {
        [model]: {
          contextLength: 2048,
          replyLength: 512,
          temperature: 0,
          reasoning: { enabled: false, effort: null },
          topP: 1,
          systemPrompt: '',
        },
      },
    }),
  )
  // This isolated profile never shares a model. Keep the desktop keychain out of this test.
  await writeFile(join(data, 'access-keys.json'), JSON.stringify({ share: 'test-local-key' }))
  app = await electron.launch({
    ...(appPath
      ? { executablePath: appPath, args: ['--use-mock-keychain'] }
      : { args: [root, '--use-mock-keychain'] }),
    env: { ...process.env, MONSTARX_STUDIO_DATA: data, MONSTARX_STUDIO_E2E: '1' },
  })
  const page = await app.firstWindow({ timeout: 60_000 })
  page.setDefaultTimeout(60_000)
  await page.getByRole('button', { name: 'I understand' }).click()
  await app.evaluate(({ dialog }, chosen) => {
    dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [chosen] })
  }, model)
  const pick = () => page.getByRole('button', { name: 'Choose model folder' }).click()
  await pick()
  const preset = page.getByLabel('Memory Saver', { exact: true })
  assert.equal(await preset.inputValue(), '0')
  await preset.selectOption('compact')
  await page.getByText(/Smaller batches use less temporary memory/).waitFor()
  await preset.selectOption('5')
  await page.getByRole('button', { name: 'Load model' }).click()
  const engineWhen = async (predicate) => {
    const deadline = Date.now() + 600_000
    let state
    while (Date.now() < deadline) {
      state = await page.evaluate(() => window.studio.engine.get())
      if (state.phase === 'failed') throw new Error(JSON.stringify(state.error))
      if (predicate(state)) return state
      await delay(250)
    }
    throw new Error(`Timed out waiting for the engine. Last state ${JSON.stringify(state)}`)
  }
  const ready = async (gb) => {
    const engine = await engineWhen(
      (state) => state.phase === 'ready' && state.target.memorySaverGB === gb,
    )
    console.log('Ready', gb, 'GB in', engine.loadSeconds, 's')
    assert.equal(engine.target.compactMemory, undefined)
    if (gb === 5 && qwen4) assert.equal(engine.acceptsImages, false)
    const response = await fetch(`${engine.api.baseUrl}/models`)
    assert.equal(response.status, 200)
    const { capabilities } = (await response.json()).data[0]
    assert.equal(capabilities.vision, engine.acceptsImages)
    assert.equal(capabilities.memory_saver_gb, gb)
    return engine
  }
  const first = await ready(5)
  const composer = page.getByRole('textbox', { name: 'Message' })
  await composer.fill('What is six plus five? Reply with digits only.')
  await composer.press('Enter')
  // A reply of a few tokens shows no speed, but every one shows this.
  await page.getByText('to first token').first().waitFor({ timeout: 120_000 })
  assert.match(await page.locator('article .markdown').last().textContent(), /\b11\b/)
  await page.getByRole('button', { name: 'Show model settings' }).click()
  await assert.rejects(stat(oldCopies), 'the old copies are gone')
  const checkApi = async ({ api }, gb) => {
    const response = await fetch(`${api.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        model: api.modelId,
        max_tokens: 512,
        temperature: 0,
        messages: [{ role: 'user', content: 'What is six times seven? Reply with digits only.' }],
        chat_template_kwargs: { enable_thinking: false },
        logprobs: true,
        top_logprobs: 2,
      }),
    })
    assert.equal(response.status, 200)
    const result = await response.json()
    assert.match(result.choices[0].message.content, /\b42\b/)
    assert.ok(result.choices[0].logprobs.content.length > 0)
    const memory = await page.evaluate(() => window.studio.engine.memory())
    console.log(
      'Verified answer and log probabilities at',
      gb,
      'GB. Last reported footprint',
      memory,
    )
  }
  await checkApi(first, 5)
  // The largest preset is there only for a model that takes more when it is fully loaded.
  const presets = await preset.locator('option').evaluateAll((all) => all.map((o) => o.value))
  const largest = Number(presets.find((value) => Number(value) >= 10))
  for (const gb of largest === 10 ? [10] : [10, largest]) {
    await preset.selectOption(String(gb))
    await page.getByRole('button', { name: 'Reload', exact: true }).click()
    await checkApi(await ready(gb), gb)
  }
  const showPanel = page.getByRole('button', { name: 'Show model settings' })
  if (await showPanel.isVisible()) await showPanel.click()
  await page.getByRole('button', { name: 'Unload', exact: true }).click()
  await engineWhen((state) => state.phase === 'idle')
  const choose = page.getByRole('button', { name: 'Choose model', exact: true }).first()
  if (await choose.isVisible()) await choose.click()
  if (!(await page.getByRole('button', { name: 'Choose model folder' }).isVisible())) {
    await page.getByRole('button', { name: 'New chat', exact: true }).first().click()
  }
  await pick()
  assert.equal(await preset.inputValue(), String(largest))
  assert.ok((await stat(join(model, 'config.json'))).isFile())
  console.log('Every preset up to', largest, 'GB, switching, persistence and unload passed.')
} finally {
  await app?.close()
  await rm(data, { recursive: true, force: true })
}
