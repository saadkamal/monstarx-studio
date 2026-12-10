/**
 * End-to-end smoke test: drives the built app through its main flow with a
 * real model and a real engine, and saves a screenshot of each step.
 *
 *   MXS_E2E_PYTHON=/path/to/python MXS_E2E_MODEL=/path/to/model npm run test:e2e
 *
 * MXS_E2E_PYTHON is an interpreter with mlx-lm installed; MXS_E2E_MODEL is a
 * small MLX model folder (a 0.6B model keeps the run under a minute).
 * MXS_E2E_ADAPTER is optional. MXS_E2E_APP tests a packaged build instead of
 * out/: set it to the executable inside the .app. The app runs against a
 * temporary data folder, so real settings and chats are never touched.
 */

import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { _electron as electron } from 'playwright'

const root = resolve(import.meta.dirname, '..')
const shots = join(root, 'e2e', 'shots')
const python = requireEnv('MXS_E2E_PYTHON')
const model = requireEnv('MXS_E2E_MODEL')
const adapter = process.env.MXS_E2E_ADAPTER ?? null
const colorScheme = process.env.MXS_E2E_THEME === 'dark' ? 'dark' : 'light'

function requireEnv(name) {
  const value = process.env[name]
  if (!value) {
    console.error(`Set ${name} to run the end-to-end test. See the top of e2e/smoke.mjs.`)
    process.exit(2)
  }
  return value
}

/** Engine processes started from this data folder, by pid. */
function enginesFor(dataFolder) {
  try {
    return execFileSync('pgrep', ['-f', `mlx_server.py.*${dataFolder}`], { encoding: 'utf8' })
      .split('\n')
      .filter(Boolean)
  } catch {
    return [] // pgrep exits with 1 when nothing matches
  }
}

const dataFolder = await mkdtemp(join(tmpdir(), 'monstarx-studio-e2e-'))
await mkdir(shots, { recursive: true })
await writeFile(
  join(dataFolder, 'settings.json'),
  JSON.stringify({
    customPython: python,
    apiPort: 18_471,
    theme: colorScheme,
    language: 'en',
    // Temperature 0 makes a small test model answer the same way on every run.
    modelParams: {
      [model]: {
        reasoning: { enabled: true, effort: null },
        contextLength: 16_384,
        replyLength: 4096,
        temperature: 0,
        topP: 1,
        systemPrompt: '',
      },
    },
  }),
)

const packagedApp = process.env.MXS_E2E_APP
const app = await electron.launch({
  ...(packagedApp ? { executablePath: packagedApp, args: [] } : { args: [root] }),
  env: { ...process.env, MONSTARX_STUDIO_DATA: dataFolder },
  // Playwright emulates a colour scheme of its own, which would override the app's setting.
  colorScheme,
})
let step = 0
const shot = async (page, name) => {
  step += 1
  await page.screenshot({
    path: join(shots, `${String(step).padStart(2, '0')}-${name}.png`),
    // Finish fade-ins first, so every screenshot shows the settled screen.
    animations: 'disabled',
  })
}

try {
  const page = await app.firstWindow()
  page.on('console', (message) => {
    if (message.type() === 'error') console.error('[renderer]', message.text())
  })
  page.on('pageerror', (error) => console.error('[renderer]', error))
  await page.setViewportSize({ width: 1200, height: 800 })

  /** Waits for something to appear, failing at once if the app shows an error instead. */
  const expectVisible = async (locator, timeout = 120_000) => {
    const failure = page.getByRole('alert')
    await locator.or(failure).first().waitFor({ timeout })
    if (await failure.isVisible())
      throw new Error(`The app reported: ${await failure.textContent()}`)
  }

  // The file pickers are native; answer them from here.
  const pick = (path) =>
    app.evaluate(({ dialog }, chosen) => {
      dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [chosen] })
    }, path)

  console.log('0. A new user has to accept the disclaimer before anything else')
  const welcome = page.getByRole('dialog', { name: 'Before you start' })
  await welcome.getByText('experiment and research only').waitFor({ timeout: 120_000 })
  await shot(page, 'first-launch')
  await page.keyboard.press('Escape')
  await welcome.waitFor() // it cannot be dismissed
  await welcome.getByRole('button', { name: 'Read the full disclaimer' }).click()
  await welcome.getByRole('heading', { name: 'No liability' }).waitFor()
  await welcome.getByRole('button', { name: 'Back to the summary' }).click()
  await welcome.getByRole('button', { name: 'I understand' }).click()
  await welcome.waitFor({ state: 'hidden' })

  console.log('1. The engine is found and the app asks for a model')
  await page.getByRole('heading', { name: 'Choose a model' }).waitFor({ timeout: 120_000 })
  await shot(page, 'choose-model')

  console.log('2. A model folder is inspected')
  await pick(model)
  await page.getByRole('button', { name: 'Choose model folder' }).click()
  await page.getByRole('button', { name: 'Load model' }).waitFor()
  await shot(page, 'model-card')

  if (adapter) {
    console.log('   …and an adapter is checked against it')
    await pick(adapter)
    await page.getByRole('button', { name: 'Add adapter' }).click()
    await page.getByRole('button', { name: 'Remove' }).waitFor()
    await shot(page, 'model-card-with-adapter')
  }

  console.log('3. The model loads')
  await page.getByRole('button', { name: 'Load model' }).click()
  const composer = page.getByRole('textbox', { name: 'Message' })
  await expectVisible(composer, 600_000)
  await shot(page, 'ready')

  console.log('4. A reply streams in, with thinking folded away')
  await composer.fill('In one short sentence, what is the capital of France?')
  await composer.press('Enter')
  await expectVisible(page.getByText('tokens/s').first())
  // A tiny test model may answer anything; what matters is that an answer arrived.
  const firstReply = (await page.locator('article .markdown').last().textContent()) ?? ''
  assert.ok(firstReply.trim().length > 0, 'the reply should have text')
  await shot(page, 'first-reply')

  const thought = page.getByRole('button', { name: /^Thought for/ })
  if ((await thought.count()) > 0) {
    await thought.first().click()
    await shot(page, 'thinking-open')
    await thought.first().click()
  }

  console.log('5. The model panel shows settings and the local API')
  await page.getByRole('button', { name: 'Show model settings' }).click()
  await page.getByText('Local API').waitFor()
  const contextChoices = await page.getByLabel('Context').locator('option').allTextContents()
  console.log(`   context choices: ${contextChoices.join(' | ')}`)
  assert.ok(
    contextChoices.every((choice) => /tokens · [\d.]+ (MB|GB)/.test(choice)),
    'each context size should show the memory it uses',
  )
  await page.waitForTimeout(300)
  await shot(page, 'model-panel')

  console.log('6. The local API answers another app, whatever model name it sends')
  const address = await page.locator('dd', { hasText: 'http://127.0.0.1' }).first().textContent()
  const response = await fetch(`${address}/chat/completions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      model: 'any-name-at-all',
      max_tokens: 16,
      messages: [{ role: 'user', content: 'Say hi.' }],
    }),
  })
  assert.equal(response.status, 200, 'the local API should answer')
  const completion = await response.json()
  assert.ok(completion.usage.completion_tokens > 0, 'the local API should generate tokens')

  console.log('7. Thinking can be turned off, and a reply can be stopped')
  const thinkingOff = page.getByRole('radio', { name: 'Off' })
  if ((await thinkingOff.count()) > 0) await thinkingOff.click()
  await page.getByRole('button', { name: 'Hide model settings' }).click()
  await composer.fill('Count from 1 to 400, one number per line.')
  await composer.press('Enter')
  await expectVisible(page.getByRole('button', { name: 'Stop (Esc)' }))
  await page.waitForTimeout(700)
  await page.keyboard.press('Escape')
  await page.getByText('Stopped').waitFor({ timeout: 30_000 })
  await shot(page, 'stopped-reply')

  console.log('8. A reply that hits the length limit can be continued')
  await page.getByRole('button', { name: 'Show model settings' }).click()
  await page.getByLabel('Reply length').selectOption('256')
  await page.getByRole('button', { name: 'Hide model settings' }).click()
  // Counting far past a 256-token budget forces the reply to stop at the limit.
  await composer.fill('Count from 1 to 400, one number per line. Only the numbers.')
  await composer.press('Enter')
  const continueButton = page.getByRole('button', { name: 'Continue' })
  await expectVisible(continueButton, 120_000)
  const beforeContinue = (await page.locator('article .markdown').last().textContent()) ?? ''
  await continueButton.click()
  // The same message keeps growing; a brand-new turn would add another article.
  await page.waitForFunction(
    (before) => {
      const replies = document.querySelectorAll('article .markdown')
      const last = replies[replies.length - 1]?.textContent ?? ''
      return last.length > before.length
    },
    beforeContinue,
    { timeout: 120_000 },
  )
  // The reply shows its speed line again only once the continuation has finished.
  await expectVisible(page.locator('article').last().getByText('tokens/s'), 120_000)
  await shot(page, 'continued-reply')
  const continued = (await page.locator('article .markdown').last().textContent()) ?? ''
  assert.ok(
    continued.startsWith(beforeContinue.slice(0, 40)),
    'continuation keeps the earlier text',
  )

  console.log('9. Thinking can be limited, and the model still answers')
  await page.getByRole('button', { name: 'Show model settings' }).click()
  await page.getByRole('radio', { name: 'On' }).click()
  await page.getByLabel('Reply length').selectOption('1024')
  await page.getByLabel('Thinking limit').selectOption('256')
  await page.getByText(/Thinking stops after 256 tokens/).waitFor()
  await page.getByRole('button', { name: 'Hide model settings' }).click()
  // Without a limit, the test model thinks about this in circles until the reply runs out.
  const repliesBefore = await page.locator('article').count()
  await composer.fill(
    'A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?',
  )
  await composer.press('Enter')
  // Earlier replies show speed lines too, so wait for this reply's own.
  await page.waitForFunction(
    (count) => document.querySelectorAll('article').length > count,
    repliesBefore,
  )
  const limitedReply = page.locator('article').last()
  await expectVisible(limitedReply.getByText('tokens/s'), 180_000)
  await limitedReply.getByRole('button', { name: /^Thought for/ }).click()
  const limitedThought = (await limitedReply.locator('.markdown.reasoning').textContent()) ?? ''
  assert.match(limitedThought, /reached my thinking limit/, 'thinking should end at the limit')
  const limitedAnswer =
    (await limitedReply.locator('.markdown:not(.reasoning)').textContent()) ?? ''
  assert.ok(limitedAnswer.trim().length > 0, 'the model should answer after its thinking is cut')
  await limitedReply.locator('.markdown:not(.reasoning)').scrollIntoViewIfNeeded()
  await shot(page, 'thinking-limit')

  console.log('10. The chat is saved and listed')
  await page
    .getByRole('button', { name: /^In one short sentence/ })
    .first()
    .waitFor()
  await page.getByRole('button', { name: 'New chat' }).click()
  await page.getByRole('heading', { name: 'Ready when you are' }).waitFor()
  await shot(page, 'new-chat')
  await page.getByRole('button', { name: /^In one short sentence/ }).click()
  await page.getByText('Stopped').waitFor()

  console.log('11. Settings open')
  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  await page.getByRole('dialog').waitFor()
  await shot(page, 'settings')

  console.log('   …and lead to the About page and the disclaimer')
  await page.getByRole('button', { name: 'About and disclaimer' }).click()
  const about = page.getByRole('dialog', { name: 'About MonstarX Studio' })
  await about.getByText('Saad Kamal').waitFor()
  await about.getByText('Monstar Lab Pte Ltd').waitFor()
  await about.getByText('open-source project').waitFor()
  await shot(page, 'about')
  await about.getByRole('radio', { name: 'Disclaimer' }).click()
  await about.getByRole('heading', { name: 'For experiment and research only' }).waitFor()
  await about.getByRole('heading', { name: 'Abliterated and modified models' }).waitFor()
  await shot(page, 'disclaimer')
  await page.keyboard.press('Escape')
  await about.waitFor({ state: 'hidden' })

  console.log('12. Unloading ends the engine process')
  assert.equal(enginesFor(model).length, 1, 'one engine should be running')
  await page.getByRole('button', { name: 'Show model settings' }).click()
  await page.getByRole('button', { name: 'Unload' }).click()
  await page.getByText('No model loaded').waitFor()
  await page.getByRole('button', { name: 'Choose model' }).waitFor()
  assert.equal(enginesFor(model).length, 0, 'the engine should be gone after unloading')
  await shot(page, 'unloaded')

  console.log('\nAll steps passed. Screenshots are in e2e/shots.')
} finally {
  await app.close()
  await rm(dataFolder, { recursive: true, force: true })
}
