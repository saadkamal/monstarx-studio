/**
 * Language test: puts the app through every language it offers and saves a
 * screenshot of the main screens in each, for a person to look over.
 *
 *   MXS_E2E_PYTHON=/path/to/python MXS_E2E_MODEL=/path/to/model node e2e/languages.mjs
 *
 * It checks what a machine can: every language can be chosen, the page reports
 * the right language and direction, and nothing throws. Whether a translation
 * reads well, fits its button or mirrors properly is for the screenshots in
 * e2e/shots/languages.
 */

import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { _electron as electron } from 'playwright'

const root = resolve(import.meta.dirname, '..')
const shots = join(root, 'e2e', 'shots', 'languages')
const python = process.env.MXS_E2E_PYTHON
const model = process.env.MXS_E2E_MODEL
if (!python || !model) {
  console.error('Set MXS_E2E_PYTHON and MXS_E2E_MODEL. See the top of e2e/languages.mjs.')
  process.exit(2)
}

// The list of languages comes from the app's own source, so it cannot go stale.
const source = await readFile(join(root, 'src/shared/i18n/locales.ts'), 'utf8')
const languages = [...source.matchAll(/code: '([^']+)', name: '([^']+)'/g)].map(
  ([, code, name]) => ({ code, name }),
)
assert.ok(languages.length > 20, 'the language list should be read from locales.ts')
const rightToLeft = new Set(['ar'])

const dataFolder = await mkdtemp(join(tmpdir(), 'monstarx-studio-languages-'))
await mkdir(shots, { recursive: true })
await writeFile(
  join(dataFolder, 'settings.json'),
  JSON.stringify({ customPython: python, apiPort: 18_472, language: 'en', theme: 'light' }),
)

const app = await electron.launch({
  args: [root],
  env: { ...process.env, MONSTARX_STUDIO_DATA: dataFolder },
  colorScheme: 'light',
})
const problems = []

try {
  const page = await app.firstWindow()
  page.on('pageerror', (error) => problems.push(String(error)))
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text())
  })
  await page.setViewportSize({ width: 1200, height: 800 })
  const shot = (name) =>
    page.screenshot({ path: join(shots, `${name}.png`), animations: 'disabled' })

  /** Picks a language in the list that the visible language button opens. */
  const choose = async ({ code, name }) => {
    await page.locator('button[aria-haspopup="dialog"]').last().click()
    await page.locator('button[aria-pressed]', { hasText: name }).first().click()
    await page.locator(`html[lang="${code}"]`).waitFor({ state: 'attached' })
    const direction = await page.evaluate(() => document.documentElement.dir)
    assert.equal(direction, rightToLeft.has(code) ? 'rtl' : 'ltr', `direction for ${code}`)
  }

  console.log('1. The first-launch step, in every language')
  await page.getByRole('button', { name: 'I understand' }).waitFor({ timeout: 120_000 })
  await page.locator('button[aria-haspopup="dialog"]').click()
  await page.getByRole('searchbox').waitFor()
  await shot('language-list')
  await page.keyboard.press('Escape')
  for (const language of languages) {
    await choose(language)
    await shot(`welcome-${language.code}`)
  }
  await choose(languages[0])
  await page.getByRole('button', { name: 'I understand' }).click()

  console.log('2. A model is loaded and answers, in English')
  await app.evaluate(({ dialog }, chosen) => {
    dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [chosen] })
  }, model)
  await page.getByRole('button', { name: 'Choose model folder' }).click()
  await page.getByRole('button', { name: 'Load model' }).click()
  const composer = page.getByRole('textbox', { name: 'Message' })
  await composer.waitFor({ timeout: 600_000 })
  await composer.fill('Say hello in one short sentence.')
  await composer.press('Enter')
  await page.getByText('tokens/s').first().waitFor({ timeout: 120_000 })
  await page.getByRole('button', { name: 'Show model settings' }).click()

  console.log('3. The chat, the model panel and Settings, in every language')
  const openSettings = () => page.locator('aside').first().locator('button').last().click()
  for (const language of languages) {
    await openSettings()
    await page.getByRole('dialog').waitFor()
    await choose(language)
    await page.getByRole('dialog').waitFor()
    await shot(`settings-${language.code}`)
    await page.keyboard.press('Escape')
    await page.getByRole('dialog').waitFor({ state: 'hidden' })
    await shot(`chat-${language.code}`)
  }

  assert.deepEqual(problems, [], 'the interface should not report errors')
  console.log(`\nAll ${languages.length} languages passed. Screenshots are in e2e/shots/languages.`)
} finally {
  await app.close()
  await rm(dataFolder, { recursive: true, force: true })
}
