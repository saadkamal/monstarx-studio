/**
 * Screenshots for the Microsoft Store listing, taken from the app on Windows
 * with a real model: the download list, a chat, code next to the local API,
 * and reasoning in dark mode. Each is the app's window as Windows draws it,
 * caption buttons included, at 150% scale.
 *
 *   MXS_SHOTS_MODEL=C:\models\Qwen3.5-4B-Q4_K_M.gguf ^
 *   MXS_SHOTS_LLAMA=C:\path\to\llama-server.exe node e2e/store-screenshots.mjs
 *
 * Run it after `npm run build`, on a screen of at least 1920 by 1080. The
 * "Store screenshots" workflow does all of this on GitHub's Windows machines.
 * The pictures go to e2e/store-shots. The app runs on a temporary data
 * folder, so real settings and chats are never touched.
 */

import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { _electron as electron } from 'playwright'

if (process.platform !== 'win32') {
  console.error('The Store screenshots are taken on Windows.')
  process.exit(2)
}

const root = resolve(import.meta.dirname, '..')
const out = join(root, 'e2e', 'store-shots')
const model = requireEnv('MXS_SHOTS_MODEL')
const llama = requireEnv('MXS_SHOTS_LLAMA')

/**
 * The window in points: 16:9, as the Store shows pictures, and at 150% just
 * inside a 1920 by 1080 screen, above the taskbar.
 */
const SIZE = { width: 1216, height: 684 }
const SCALE = 1.5
/** A reply on the processor takes a while. */
const REPLY_MS = 15 * 60_000

function requireEnv(name) {
  const value = process.env[name]
  if (!value) {
    console.error(`Set ${name}. See the top of e2e/store-screenshots.mjs.`)
    process.exit(2)
  }
  return value
}

const dataFolder = await mkdtemp(join(tmpdir(), 'mxs-store-shots-'))
await mkdir(out, { recursive: true })
await writeFile(
  join(dataFolder, 'settings.json'),
  JSON.stringify({
    modelsFolder: join(dataFolder, 'models'),
    theme: 'light',
    language: 'en',
    // The chats hold only the questions and their answers.
    greetOnLoad: false,
  }),
)

const app = await electron.launch({
  args: [root, `--force-device-scale-factor=${SCALE}`],
  env: {
    ...process.env,
    MONSTARX_STUDIO_DATA: dataFolder,
    MONSTARX_STUDIO_BUNDLED_LLAMA: llama,
  },
  // Playwright emulates a colour scheme of its own, which would override the app's setting.
  colorScheme: 'light',
})

/** The window, placed where the whole of it is on the screen. */
async function place() {
  const page = await app.firstWindow()
  page.setDefaultTimeout(120_000)
  const placed = await app.evaluate(({ BrowserWindow, screen }, size) => {
    const window = BrowserWindow.getAllWindows()[0]
    const area = screen.getPrimaryDisplay().workArea
    window.setBounds({
      x: area.x + Math.round((area.width - size.width) / 2),
      y: area.y + Math.max(0, Math.round((area.height - size.height) / 2)),
      ...size,
    })
    window.focus()
    return { area, scale: screen.getPrimaryDisplay().scaleFactor }
  }, SIZE)
  if (placed.area.width < SIZE.width || placed.area.height < SIZE.height) {
    throw new Error(`The screen is too small for the window: ${JSON.stringify(placed)}`)
  }
  return page
}

/** The window as it is on the screen, saved as `name`. */
async function capture(page, name) {
  // Off anything that shows a hover: the empty middle of the sidebar.
  await page.mouse.move(40, SIZE.height / 2)
  await page.waitForTimeout(1200)
  const rect = await app.evaluate(({ BrowserWindow, screen }) => {
    const window = BrowserWindow.getAllWindows()[0]
    window.moveTop()
    return screen.dipToScreenRect(window, window.getBounds())
  })
  const path = join(out, `${name}.png`)
  const script = [
    'Add-Type -AssemblyName System.Drawing',
    `$image = New-Object System.Drawing.Bitmap ${rect.width}, ${rect.height}`,
    '$graphics = [System.Drawing.Graphics]::FromImage($image)',
    `$graphics.CopyFromScreen(${rect.x}, ${rect.y}, 0, 0, $image.Size)`,
    `$image.Save('${path.replaceAll("'", "''")}', [System.Drawing.Imaging.ImageFormat]::Png)`,
  ].join('; ')
  execFileSync('powershell.exe', ['-NoProfile', '-Command', script])
  console.log(`   ${name}: ${rect.width} by ${rect.height}`)
}

/** Asks a question and waits for the whole reply: its speed line shows when it ends. */
async function ask(page, text) {
  const before = await page.getByText('tokens/s').count()
  const composer = page.getByRole('textbox', { name: 'Message' })
  await composer.fill(text)
  await composer.press('Enter')
  await page.getByText(text).first().waitFor()
  await page.getByText('tokens/s').nth(before).waitFor({ timeout: REPLY_MS })
}

/** Turns thinking on or off for the loaded model, with the switch in the composer. */
async function think(page, on) {
  const pill = page.getByRole('button', { name: /^Thinking/ }).last()
  if (((await pill.getAttribute('aria-pressed')) === 'true') !== on) await pill.click()
}

/** Scrolls every scrolled area back to its top, so a chat shows its question. */
async function toTop(page) {
  await page.evaluate(() => {
    for (const element of document.querySelectorAll('*')) {
      const { overflowY } = getComputedStyle(element)
      if (/(auto|scroll)/.test(overflowY) && element.scrollHeight > element.clientHeight) {
        element.scrollTop = 0
      }
    }
  })
}

try {
  const page = await place()

  console.log('The download list, at the models most computers run')
  const welcome = page.getByRole('dialog', { name: 'Before you start' })
  await welcome.getByRole('button', { name: 'I understand' }).click()
  await page.getByRole('heading', { name: 'Choose a model' }).waitFor()
  const list = page.locator('section', { hasText: 'Download a model' })
  await list
    .getByText('Qwen3.5 9B', { exact: true })
    .evaluate((name) => name.scrollIntoView({ block: 'start' }))
  await capture(page, '2-models')

  console.log('A chat')
  await app.evaluate(({ dialog }, chosen) => {
    dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [chosen] })
  }, model)
  await page.getByRole('button', { name: 'Choose GGUF file' }).click()
  await page.getByRole('button', { name: 'Load model' }).click()
  await page.getByRole('textbox', { name: 'Message' }).waitFor({ timeout: 600_000 })
  await page.getByText(/ · Ready · /).waitFor({ timeout: 600_000 })
  await think(page, false)
  await ask(
    page,
    'I have a long flight with no Wi-Fi. Give me a short plan to learn the basics of watercolour painting during it, with one exercise per hour.',
  )
  await toTop(page)
  await capture(page, '1-chat')

  console.log('Code, with the model panel down to its local API')
  await page.getByRole('button', { name: 'New chat' }).click()
  await ask(
    page,
    'Write a short Python function that checks whether a sentence is a palindrome, ignoring case, spaces and punctuation.',
  )
  await toTop(page)
  await page.getByRole('button', { name: 'Show model settings' }).click()
  await page
    .getByRole('heading', { name: 'Local API' })
    .evaluate((heading) => heading.parentElement?.scrollIntoView({ block: 'end' }))
  await capture(page, '4-model-panel')
  await page.getByRole('button', { name: 'Hide model settings' }).click()

  console.log('Reasoning, in dark mode')
  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  const settings = page.getByRole('dialog', { name: 'Settings' })
  await settings
    .getByRole('radio', { name: 'Dark' })
    .or(settings.getByRole('button', { name: 'Dark', exact: true }))
    .first()
    .click()
  await page.keyboard.press('Escape')
  await settings.waitFor({ state: 'hidden' })
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.getByRole('button', { name: 'New chat' }).click()
  await think(page, true)
  await ask(
    page,
    "Ana, Ben and Cleo each have one pet: a cat, a dog or a parrot. Ana is allergic to fur. Ben's pet can't fly. Cleo doesn't have the dog. Who has which pet?",
  )
  await page
    .getByRole('button', { name: /^Thought for/ })
    .last()
    .click()
  await toTop(page)
  await capture(page, '3-reasoning-dark')
} finally {
  // The app stays in the system tray when its window closes: end it if it lingers.
  const child = app.process()
  await Promise.race([app.close(), new Promise((done) => setTimeout(done, 15_000))])
  if (child.exitCode === null && child.signalCode === null) child.kill()
  await rm(dataFolder, { recursive: true, force: true, maxRetries: 5 })
}
