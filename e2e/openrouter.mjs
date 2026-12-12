// Built desktop app, isolated profile, simulated OpenRouter. Supply MXS_E2E_MODEL and
// MXS_E2E_PYTHON to also exercise comparisons with a real local MLX model.
import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { _electron as electron } from 'playwright'

const root = resolve(import.meta.dirname, '..')
const shots = join(root, 'e2e', 'shots')
await mkdir(shots, { recursive: true })
const data = await mkdtemp(join(tmpdir(), 'studio-router-test-'))
const model = process.env.MXS_E2E_MODEL
const profile = {
  language: 'en',
  checkForUpdates: false,
  greetOnLoad: false,
  apiPort: 18723,
  modelsFolder: join(data, 'models'),
  customPython: process.env.MXS_E2E_PYTHON,
  modelParams: model
    ? {
        [model]: {
          contextLength: 2048,
          replyLength: 128,
          temperature: 0,
          topP: 1,
          systemPrompt: '',
          reasoning: { enabled: false, effort: null },
        },
      }
    : {},
}
await writeFile(join(data, 'settings.json'), JSON.stringify(profile))
await writeFile(join(data, 'access-keys.json'), JSON.stringify({ share: 'isolated-test' }))
const launch = () =>
  electron.launch({
    args: [root, '--use-mock-keychain'],
    env: { ...process.env, MONSTARX_STUDIO_DATA: data },
  })
let app = await launch()

// Only the external service is substituted. Local inference still uses Studio's real engine.
async function installProvider() {
  await app.evaluate(() => {
    const realFetch = globalThis.fetch
    const trace = { hosted: [], local: [], failNext: false, holdNext: false }
    globalThis.routerTest = trace
    globalThis.fetch = async (input, options) => {
      const url = new URL(input)
      if (url.origin !== 'https://openrouter.ai') {
        if (url.hostname === '127.0.0.1' && url.pathname.endsWith('/chat/completions')) {
          trace.local.push(JSON.parse(options.body))
        }
        return realFetch(input, options)
      }
      if (new Headers(options.headers).get('authorization') !== 'Bearer sk-or-desktop-fixture') {
        return Response.json({ error: { message: 'Invalid test key' } }, { status: 401 })
      }
      if (url.pathname.endsWith('/key')) return Response.json({ data: {} })
      if (url.pathname.endsWith('/models/user')) {
        const base = {
          context_length: 131072,
          architecture: { input_modalities: ['text'], output_modalities: ['text'] },
          endpoints: ['/api/v1/chat/completions'],
          top_provider: { max_completion_tokens: 2048 },
          supported_parameters: ['temperature'],
        }
        return Response.json({
          data: [
            {
              ...base,
              id: 'example/atlas',
              name: 'Atlas',
              pricing: { prompt: '0.000001', completion: '0.000004' },
            },
            {
              ...base,
              id: 'example/ember:free',
              name: 'Ember',
              pricing: { prompt: '0', completion: '0' },
            },
          ],
        })
      }
      if (url.pathname !== '/api/v1/chat/completions') throw new Error('Unexpected URL')
      const body = JSON.parse(options.body)
      trace.hosted.push(body)
      if (trace.holdNext) {
        trace.holdNext = false
        return new Promise((_resolve, reject) =>
          options.signal.addEventListener('abort', () => reject(options.signal.reason), {
            once: true,
          }),
        )
      }
      if (trace.failNext) {
        trace.failNext = false
        return Response.json({ error: { message: 'Fixture rate limit' } }, { status: 429 })
      }
      const reply = `Hosted answer ${trace.hosted.length}`
      const part = (value) => `data: ${JSON.stringify(value)}\n\n`
      const wire =
        part({ choices: [{ delta: { content: reply } }] }) +
        part({
          choices: [{ delta: {}, finish_reason: 'stop' }],
          usage: { prompt_tokens: 18, completion_tokens: 4, cost: 0.000017 },
        }) +
        'data: [DONE]\n\n'
      return new Response(wire, { headers: { 'content-type': 'text/event-stream' } })
    }
  })
}

try {
  let page = await app.firstWindow()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await installProvider()
  await page.getByRole('button', { name: 'I understand' }).click()
  const button = (name, scope = page) => scope.getByRole('button', { name, exact: true })
  const open = () =>
    button('OpenRouter', page.getByRole('complementary', { name: 'Chats' })).click()
  const dialog = () => page.getByRole('dialog')
  const ask = async (text) => {
    const composer = page.getByRole('textbox', { name: 'Message', exact: true })
    await composer.fill(text)
    await composer.press('Enter')
    await page.getByText(text, { exact: true }).last().waitFor()
  }
  const settled = () =>
    page.waitForFunction(
      () =>
        !document.querySelector('[aria-label="Stop (Esc)"]') &&
        document.querySelectorAll('article').length > 0,
    )
  const history = async () => {
    await settled()
    return page.evaluate(async () => {
      const [latest] = await window.studio.chats.list()
      return window.studio.chats.get(latest.id)
    })
  }
  const trace = () => app.evaluate(() => globalThis.routerTest)
  await open()
  await dialog().getByLabel('Connect your OpenRouter API key').fill('invalid')
  await button('Connect', dialog()).click()
  await page.getByRole('alert').getByText('Invalid test key').waitFor()
  await dialog().getByLabel('Connect your OpenRouter API key').fill('sk-or-desktop-fixture')
  await button('Connect', dialog()).click()
  const search = () => dialog().getByRole('searchbox')
  await search().waitFor()
  await dialog().getByLabel('Free', { exact: true }).check()
  await dialog().getByRole('radio', { name: /Ember/ }).waitFor()
  assert.equal(await dialog().getByRole('radio', { name: /Atlas/ }).count(), 0)
  await dialog().getByLabel('Free', { exact: true }).uncheck()
  await search().fill('example/atlas')
  await dialog()
    .getByRole('radio', { name: /Atlas.*\$1 input.*\$4 output/ })
    .click()
  await search().press('ArrowDown')
  assert.equal(await dialog().getByRole('radio', { checked: true }).count(), 1)
  assert.equal(
    await dialog()
      .getByRole('checkbox', { name: /Compare/ })
      .isDisabled(),
    true,
  )
  await page.screenshot({ path: join(shots, 'openrouter-picker.png'), animations: 'disabled' })
  await button('New chat', dialog()).click()
  await ask('Cloud-only question')
  await page.getByText('Hosted answer 1', { exact: true }).waitFor()
  const hosted = await history()
  assert.equal(hosted.openRouter.model.id, 'example/atlas')
  assert.equal(hosted.messages.at(-1).stats.costUsd, 0.000017)
  assert.equal(hosted.messages.at(-1).lane, 'openrouter')
  assert.equal((await trace()).local.length, 0)
  assert.ok(
    !(await readFile(join(data, 'openrouter-key.json'), 'utf8')).includes('sk-or-desktop-fixture'),
  )
  console.log('Hosted chat passed with the local engine idle.')
  let pairId
  if (model) {
    await button('Models', page.getByRole('complementary', { name: 'Chats' })).click()
    await app.evaluate(({ dialog }, path) => {
      dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [path] })
    }, model)
    await button('Choose model folder').click()
    await button('Load model').click()
    await page.waitForFunction(
      async () => {
        const e = await window.studio.engine.get()
        if (e.phase === 'failed') throw new Error(JSON.stringify(e.error))
        return e.phase === 'ready'
      },
      undefined,
      { timeout: 120000 },
    )
    await page
      .getByRole('complementary', { name: 'Chats' })
      .getByRole('button', { name: /^New chat/ })
      .click()
    await ask('Private local message. Reply with the number 17.')
    await settled()
    assert.equal((await trace()).hosted.length, 1)
    await page.getByRole('textbox', { name: 'Message', exact: true }).fill('Unsent private draft')
    await page.locator('input[type=file]').setInputFiles({
      name: 'private.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Unsent private attachment'),
    })
    await page.getByText('private.txt', { exact: true }).waitFor()
    await open()
    await search().fill('atlas')
    await dialog()
      .getByRole('radio', { name: /Atlas.*example/ })
      .click()
    await dialog()
      .getByRole('checkbox', { name: /Compare/ })
      .check()
    await button('Compare with local model', dialog()).click()
    await ask('What is two plus two? Reply with digits only.')
    await page.getByText('Hosted answer 2', { exact: true }).waitFor()
    await settled()
    const pair = await history()
    pairId = pair.id
    assert.ok(pair.openRouter.local)
    const local = pair.messages.find((m) => m.lane === 'local')
    assert.match(local.content, /4|four/i)
    assert.equal(local.status, 'complete')
    assert.equal(pair.messages.find((m) => m.lane === 'openrouter').content, 'Hosted answer 2')
    const localCard = page
      .getByRole('region', { name: pair.openRouter.local.name, exact: true })
      .first()
    const firstCloud = page.getByRole('region', { name: 'Atlas', exact: true }).first()
    const position = (locator) =>
      locator.evaluate((el) => {
        const r = el.getBoundingClientRect()
        return { x: r.x, y: r.y }
      })
    const width = (value) =>
      app.evaluate(
        ({ BrowserWindow }, w) => BrowserWindow.getAllWindows()[0].setContentSize(w, 800),
        value,
      )
    await width(1200)
    await page.waitForFunction(() => innerWidth === 1200)
    assert.equal((await position(localCard)).y, (await position(firstCloud)).y)
    assert.notEqual((await position(localCard)).x, (await position(firstCloud)).x)
    await page.screenshot({
      path: join(shots, 'openrouter-comparison.png'),
      animations: 'disabled',
    })
    await width(760)
    await page.waitForFunction(() => innerWidth === 760)
    assert.equal((await position(localCard)).x, (await position(firstCloud)).x)
    assert.ok((await position(firstCloud)).y > (await position(localCard)).y)
    await width(1200)
    let requests = await trace()
    assert.deepEqual(requests.hosted.at(-1).messages, requests.local.at(-1).messages)
    assert.ok(!JSON.stringify(requests.hosted).includes('Private local message'))
    assert.ok(!JSON.stringify(requests.hosted).includes('Unsent private'))
    await ask('Multiply the answer by two. Reply with digits only.')
    await page.getByText('Hosted answer 3', { exact: true }).waitFor()
    await settled()
    requests = await trace()
    assert.deepEqual(
      requests.hosted
        .at(-1)
        .messages.filter((m) => m.role === 'assistant')
        .map((m) => m.content),
      ['Hosted answer 2'],
    )
    assert.deepEqual(
      requests.local
        .at(-1)
        .messages.filter((m) => m.role === 'assistant')
        .map((m) => m.content),
      [local.content],
    )
    await app.evaluate(() => {
      globalThis.routerTest.failNext = true
    })
    await ask('Add one. Reply with digits only.')
    await page.getByText('Fixture rate limit').waitFor()
    await settled()
    const localCount = (await trace()).local.length
    const cloudCard = page.getByRole('region', { name: 'Atlas', exact: true }).last()
    await button('Try again', cloudCard).click()
    await page.getByText('Hosted answer 5', { exact: true }).waitFor()
    assert.equal((await trace()).local.length, localCount)
    await button('Continue with this model', cloudCard).click()
    const fork = await history()
    assert.equal(fork.openRouter.local, undefined)
    assert.ok(!fork.messages.some((m) => m.lane === 'local'))
    assert.notEqual(pair.id, fork.id)
    assert.equal((await trace()).hosted.length, 5)
    await button(pair.title, page.getByRole('navigation')).click()
    const editor = page.getByRole('textbox', { name: 'Message', exact: true })
    await button('Review with other model', localCard).click()
    const review = await editor.inputValue()
    assert.ok(review.endsWith(local.content))
    assert.equal((await trace()).hosted.length, 5)
    await editor.fill(`${review} Please be concise.`)
    await editor.press('Enter')
    await page.getByText('Hosted answer 6', { exact: true }).waitFor()
    assert.deepEqual((await trace()).hosted.at(-1).messages, [
      { role: 'user', content: `${review} Please be concise.` },
    ])
    await button(pair.title, page.getByRole('navigation')).click()
    await button('Review with other model', cloudCard).click()
    assert.ok((await editor.inputValue()).endsWith('Hosted answer 5'))
    await ask('Review this claim: 2 + 2 = 4. Reply with one word.')
    await settled()
    assert.equal((await trace()).hosted.length, 6)
    assert.equal((await trace()).local.at(-1).messages.length, 1)
    // Stop the paid side alone while the local model answers.
    await button(pair.title, page.getByRole('navigation')).click()
    await app.evaluate(() => {
      globalThis.routerTest.holdNext = true
    })
    await ask('What is three plus three? Reply with digits.')
    await button('Cancel', cloudCard).click()
    await settled()
    const stopped = await history()
    assert.equal(stopped.messages.at(-1).status, 'stopped')
    assert.equal(stopped.messages.at(-2).lane, 'local')
    assert.equal(stopped.messages.at(-2).status, 'complete')
    console.log(
      'Real local comparison, independent histories, retry, cancellation, review handoff and fork passed.',
    )
  }

  await app.close()
  app = await launch()
  page = await app.firstWindow()
  await installProvider()
  await open()
  await search().waitFor()
  await button('Close', dialog()).click()
  await button(hosted.title, page.getByRole('navigation')).click()
  await page.getByText('Hosted answer 1', { exact: true }).waitFor()
  await ask('Resume the hosted chat')
  await settled()
  assert.equal((await trace()).hosted.at(-1).messages[1].content, 'Hosted answer 1')
  if (pairId) {
    const persisted = await page.evaluate((id) => window.studio.chats.get(id), pairId)
    assert.equal(persisted.messages.length, 12)
    assert.equal(persisted.messages.filter((m) => m.lane === 'local').length, 4)
  }
  await open()
  await button('Disconnect', dialog()).click()
  await dialog().getByLabel('Connect your OpenRouter API key').waitFor()
  await button('Close', dialog()).click()
  assert.equal(await page.getByRole('textbox', { name: 'Message', exact: true }).count(), 0)
  await assert.rejects(readFile(join(data, 'openrouter-key.json')), { code: 'ENOENT' })
  await button('Connect').click()
  await dialog().getByLabel('Connect your OpenRouter API key').fill('sk-or-desktop-fixture')
  await button('Connect', dialog()).click()
  await dialog().waitFor({ state: 'hidden' })
  await page.getByRole('textbox', { name: 'Message', exact: true }).waitFor()
  assert.equal((await trace()).hosted.length, 1)
  assert.deepEqual(errors, [])
  console.log('Key validation, catalogue, hosted chat, cost, persistence and disconnect passed.')
} finally {
  await app.close()
  await rm(data, { recursive: true, force: true })
}
