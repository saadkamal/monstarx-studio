/**
 * End-to-end smoke test: drives the built app through its main flow with a
 * real model and a real engine, and saves a screenshot of each step.
 *
 * On a Mac, with MLX:
 *
 *   MXS_E2E_PYTHON=/path/to/python MXS_E2E_MODEL=/path/to/model npm run test:e2e
 *
 * MXS_E2E_PYTHON is an interpreter with mlx-lm installed; MXS_E2E_MODEL is a
 * small MLX model folder (a 0.6B model keeps the run under a minute).
 *
 * On Windows, with llama.cpp, MXS_E2E_MODEL is a small GGUF file instead, and
 * the test sets up the engine through the app, downloading llama.cpp:
 *
 *   MXS_E2E_MODEL=C:\path\to\model.gguf npm run test:e2e
 *
 * MXS_E2E_ENGINE=llama runs the llama.cpp version on a Mac too.
 * MXS_E2E_BUNDLED=/path/to/llama-server runs it as a store build does, with
 * the llama.cpp build it ships (see scripts/bundle-llama.mjs) and no setup.
 *
 * MXS_E2E_ADAPTER is optional: an MLX adapter folder, or a GGUF LoRA file.
 * MXS_E2E_APP tests a packaged build instead of out/: set it to the
 * executable inside the .app, or MonstarX Studio.exe. The app runs against a
 * temporary data folder, so real settings and chats are never touched.
 *
 * The download list is tested against a stand-in for Hugging Face, started
 * here, that serves the same small model; downloads go to the temporary folder.
 */

import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { _electron as electron } from 'playwright'

const root = resolve(import.meta.dirname, '..')
const shots = join(root, 'e2e', 'shots')
/** llama.cpp on Windows, and on a Mac when asked for; MLX otherwise. */
const llama = process.platform === 'win32' || process.env.MXS_E2E_ENGINE === 'llama'
const python = llama ? null : requireEnv('MXS_E2E_PYTHON')
/** The llama-server a store build ships, which the app then uses without setting anything up. */
const bundled = process.env.MXS_E2E_BUNDLED ?? null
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

/** Engine processes running a model, by pid. */
function enginesFor(modelPath) {
  if (process.platform === 'win32') {
    const script =
      'Get-CimInstance Win32_Process -Filter "Name=\'llama-server.exe\'" | ForEach-Object { "$($_.ProcessId) $($_.CommandLine)" }'
    const listing = execFileSync('powershell.exe', ['-NoProfile', '-Command', script], {
      encoding: 'utf8',
    })
    return listing
      .split('\n')
      .filter((line) => line.includes(modelPath))
      .map((line) => line.split(' ')[0])
  }
  try {
    const pattern = `${llama ? 'llama-server' : 'mlx_server.py'}.*${modelPath}`
    return execFileSync('pgrep', ['-f', pattern], { encoding: 'utf8' }).split('\n').filter(Boolean)
  } catch {
    return [] // pgrep exits with 1 when nothing matches
  }
}

/** A PDF with one line of text on each page, written out by hand. */
function testPdf(pages) {
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>']
  const kids = pages.map((_, index) => `${3 + index * 2} 0 R`).join(' ')
  objects.push(`<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`)
  const font = 3 + pages.length * 2
  for (const text of pages) {
    const page = objects.length + 1
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${page + 1} 0 R /Resources << /Font << /F1 ${font} 0 R >> >> >>`,
    )
    const stream = `BT /F1 18 Tf 72 720 Td (${text}) Tj ET`
    objects.push(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`)
  }
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>')
  let pdf = '%PDF-1.4\n'
  const offsets = objects.map((body, index) => {
    const offset = pdf.length
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`
    return offset
  })
  const table = offsets.map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')
  const start = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${table}`
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`
  return pdf
}

/**
 * A stand-in for a model server on another computer, with an access key: an
 * OpenAI-compatible API and nothing else, as llama.cpp's server is.
 */
async function standInRemote(key, reply) {
  const requests = []
  const server = createServer((request, response) => {
    let body = ''
    request.on('data', (chunk) => {
      body += chunk
    })
    request.on('end', () => {
      if (request.headers.authorization !== `Bearer ${key}`) {
        response.writeHead(401, { 'content-type': 'application/json' })
        response.end('{"error":"An access key is needed."}')
        return
      }
      if (request.method === 'GET' && request.url === '/v1/models') {
        response.writeHead(200, { 'content-type': 'application/json' })
        response.end(JSON.stringify({ data: [{ id: 'remote-model', object: 'model' }] }))
        return
      }
      if (request.method === 'POST' && request.url === '/v1/chat/completions') {
        requests.push(JSON.parse(body))
        response.writeHead(200, { 'content-type': 'text/event-stream' })
        for (const word of reply.split(' ')) {
          const delta = { choices: [{ delta: { content: `${word} ` } }] }
          response.write(`data: ${JSON.stringify(delta)}\n\n`)
        }
        const usage = { choices: [], usage: { prompt_tokens: 12, completion_tokens: 6 } }
        response.write(`data: ${JSON.stringify(usage)}\n\ndata: [DONE]\n\n`)
        response.end()
        return
      }
      response.writeHead(404)
      response.end()
    })
  })
  await new Promise((done) => server.listen(0, '127.0.0.1', done))
  return { port: server.address().port, requests, close: () => server.close() }
}

/** A one-pixel PNG. */
const TEST_PNG =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='

/**
 * A stand-in for Hugging Face that serves one model as a repository: an MLX
 * folder, with its file list and checksums, or a GGUF file. Files continue
 * from a byte range.
 */
async function standInHub(source, repo, revision) {
  const files = new Map()
  if (llama) {
    files.set(basename(source), await readFile(source))
  } else {
    for (const name of await readdir(source)) {
      if ((await stat(join(source, name))).isFile())
        files.set(name, await readFile(join(source, name)))
    }
  }
  const tree = [...files].map(([path, content]) => ({
    type: 'file',
    path,
    size: content.length,
    oid: createHash('sha1').update(`blob ${content.length}\0`).update(content).digest('hex'),
    ...(path.endsWith('.safetensors')
      ? { lfs: { oid: createHash('sha256').update(content).digest('hex'), size: content.length } }
      : {}),
  }))
  const server = createServer((request, response) => {
    const url = new URL(request.url ?? '/', 'http://hub')
    if (url.pathname === `/api/models/${repo}/tree/${revision}`) {
      response.setHeader('content-type', 'application/json')
      response.end(JSON.stringify(tree))
      return
    }
    const prefix = `/${repo}/resolve/${revision}/`
    const content = url.pathname.startsWith(prefix)
      ? files.get(decodeURIComponent(url.pathname.slice(prefix.length)))
      : undefined
    if (!content) {
      response.writeHead(404).end()
      return
    }
    const start = Number(/bytes=(\d+)-/.exec(request.headers.range ?? '')?.[1] ?? 0)
    response.writeHead(start > 0 ? 206 : 200, { 'content-length': content.length - start })
    response.end(content.subarray(start))
  })
  await new Promise((done) => server.listen(0, '127.0.0.1', done))
  // The files the app downloads, as src/main/library/hub.ts picks them.
  const wanted = [...files].filter(([path]) =>
    /^([^/]+\.(json|txt|jsonl|jinja|tiktoken)|model[^/]*\.safetensors|tokenizer\.model|tiktoken\.model)$/.test(
      path,
    ),
  )
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    sizeBytes: wanted.reduce((total, [, content]) => total + content.length, 0),
    /** The GGUF build of the model, as the download list names it. */
    gguf: [...files].map(([path, content]) => ({
      path,
      sizeBytes: content.length,
      sha256: createHash('sha256').update(content).digest('hex'),
    })),
    close: () => server.close(),
  }
}

const dataFolder = await mkdtemp(join(tmpdir(), 'monstarx-studio-e2e-'))
await mkdir(shots, { recursive: true })

const hubRepo = llama ? 'test-org/test-model-GGUF' : 'test-org/test-model-4bit'
const hubRevision = '0123456789abcdef0123456789abcdef01234567'
const hub = await standInHub(model, hubRepo, hubRevision)
const catalogFile = join(dataFolder, 'catalog.json')
await writeFile(
  catalogFile,
  JSON.stringify({
    models: [
      {
        id: 'test-model',
        name: 'Test model 4-bit',
        maker: 'Test',
        sourceRepo: 'test-org/test-model',
        license: 'MIT',
        ...(llama
          ? {
              gguf: {
                repo: hubRepo,
                revision: hubRevision,
                quantization: 'Q4_K_M',
                architecture: 'qwen3',
                files: hub.gguf,
                projector: null,
              },
            }
          : {
              mlx: {
                repo: hubRepo,
                revision: hubRevision,
                sizeBytes: hub.sizeBytes,
                architecture: 'qwen3',
              },
            }),
        strength: 'lightweight',
        description: 'A small model for testing the app.',
        parameters: { total: 0.6, active: null },
        contextWindow: 40_960,
        capabilities: { thinking: true, vision: false, tools: true },
        released: '2025-04-29',
      },
    ],
  }),
)

await writeFile(
  join(dataFolder, 'settings.json'),
  JSON.stringify({
    ...(python ? { customPython: python } : {}),
    modelsFolder: join(dataFolder, 'models'),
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
/** Starts the app on the test's data folder; the last step starts it a second time. */
const launch = (env = {}) =>
  electron.launch({
    ...(packagedApp ? { executablePath: packagedApp, args: [] } : { args: [root] }),
    env: {
      ...process.env,
      MONSTARX_STUDIO_DATA: dataFolder,
      MONSTARX_STUDIO_HUB: hub.url,
      MONSTARX_STUDIO_CATALOG: catalogFile,
      // Lets the test read and use the menu bar icon's menu.
      MONSTARX_STUDIO_E2E: '1',
      ...(llama && process.platform === 'darwin' ? { MONSTARX_STUDIO_ENGINE: 'llama' } : {}),
      ...(bundled ? { MONSTARX_STUDIO_BUNDLED_LLAMA: bundled } : {}),
      ...env,
    },
    // Playwright emulates a colour scheme of its own, which would override the app's setting.
    colorScheme,
  })
let app = await launch()
let step = 0
const shot = async (page, name) => {
  step += 1
  await page.screenshot({
    path: join(shots, `${String(step).padStart(2, '0')}-${name}.png`),
    // Finish fade-ins first, so every screenshot shows the settled screen.
    animations: 'disabled',
  })
}

/** Reports errors in a window's page, and gives it the size the screenshots use. */
async function watch(page) {
  page.on('console', (message) => {
    if (message.type() === 'error') console.error('[renderer]', message.text())
  })
  page.on('pageerror', (error) => console.error('[renderer]', error))
  if (process.platform === 'win32') {
    // Windows draws its caption buttons over the page and tells the page where
    // they are from the real window, so the window itself takes the size.
    await app.evaluate(({ BrowserWindow }) =>
      BrowserWindow.getAllWindows()[0]?.setContentSize(1200, 800),
    )
  } else {
    await page.setViewportSize({ width: 1200, height: 800 })
  }
  return page
}

/**
 * The whole screen, on Windows, where the system draws parts of the app the
 * page cannot show: the caption buttons and the icon in the system tray.
 */
function desktopShot(name) {
  if (process.platform !== 'win32') return
  const path = join(shots, `${String(step).padStart(2, '0')}-${name}-desktop.png`)
  const script = [
    'Add-Type -AssemblyName System.Windows.Forms, System.Drawing',
    '$bounds = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds',
    '$image = New-Object System.Drawing.Bitmap $bounds.Width, $bounds.Height',
    '$graphics = [System.Drawing.Graphics]::FromImage($image)',
    '$graphics.CopyFromScreen($bounds.Location, [System.Drawing.Point]::Empty, $bounds.Size)',
    `$image.Save('${path.replaceAll("'", "''")}', [System.Drawing.Imaging.ImageFormat]::Png)`,
  ].join('; ')
  try {
    execFileSync('powershell.exe', ['-NoProfile', '-Command', script])
  } catch (error) {
    console.error(`   (no screen capture: ${error.message.split('\n')[0]})`)
  }
}

/** The menu of the icon in the menu bar, as the app builds it; empty while the app starts. */
const trayMenu = () => app.evaluate(() => globalThis.monstarxStudioTest?.trayItems() ?? [])
const trayAct = (action) =>
  app.evaluate((_electron, chosen) => globalThis.monstarxStudioTest.act(chosen), action)

try {
  let page = await watch(await app.firstWindow())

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

  if (bundled) {
    console.log(
      '1. The llama.cpp build the app ships is ready at once, and the app asks for a model',
    )
  } else if (llama) {
    console.log('1. llama.cpp is set up for this computer, and the app asks for a model')
    const setUp = page.getByRole('button', { name: 'Set up engine' })
    await setUp.waitFor({ timeout: 120_000 })
    await shot(page, 'engine-setup')
    await setUp.click()
    await page.getByText('Download llama.cpp').waitFor()
    await shot(page, 'engine-installing')
  } else {
    console.log('1. The engine is found and the app asks for a model')
  }
  await page.getByRole('heading', { name: 'Choose a model' }).waitFor({ timeout: 600_000 })
  await shot(page, 'choose-model')

  console.log('2. A model downloads from the list, and opens')
  const list = page.locator('section', { hasText: 'Download a model' })
  await list.getByText('Test model 4-bit', { exact: true }).waitFor()
  await list.getByRole('button', { name: 'Download', exact: true }).click()
  const open = list.getByRole('button', { name: 'Open', exact: true })
  await expectVisible(open)
  await shot(page, 'downloaded')
  // The models folder is a link that opens it. Finder is replaced, so no window opens.
  await app.evaluate(({ shell }) => {
    globalThis.openedPaths = []
    shell.openPath = async (path) => {
      globalThis.openedPaths.push(path)
      return ''
    }
  })
  await list.getByTitle('Show in folder').click()
  let opened = []
  for (let tries = 0; tries < 50 && opened.length === 0; tries += 1) {
    await page.waitForTimeout(100)
    opened = await app.evaluate(() => globalThis.openedPaths)
  }
  assert.deepEqual(opened, [join(dataFolder, 'models')], 'the link should open the models folder')
  await open.click()
  const downloadedName = llama ? basename(model).replace(/\.gguf$/i, '') : 'test-model-4bit'
  await page.getByRole('heading', { name: downloadedName }).waitFor()
  await page.getByRole('button', { name: 'Load model' }).waitFor()
  await page.getByRole('button', { name: 'All models' }).click()
  await page.locator('section', { hasText: 'Your models' }).getByText('Test model 4-bit').waitFor()

  console.log(llama ? '3. A GGUF file is inspected' : '3. A model folder is inspected')
  await pick(model)
  await page
    .getByRole('button', { name: llama ? 'Choose GGUF file' : 'Choose model folder' })
    .click()
  await page.getByRole('button', { name: 'Load model' }).waitFor()
  const memorySaver = page.getByLabel('Memory Saver', { exact: true })
  assert.equal(await memorySaver.inputValue(), '0')
  await memorySaver.selectOption('compact')
  await shot(page, 'model-card')

  if (adapter) {
    console.log('   …and an adapter is checked against it')
    await pick(adapter)
    await page.getByRole('button', { name: 'Add adapter' }).click()
    await page.getByRole('button', { name: 'Remove' }).waitFor()
    await shot(page, 'model-card-with-adapter')
  }

  console.log('4. The model loads, and says hello in the empty chat')
  await page.getByRole('button', { name: 'Load model' }).click()
  const composer = page.getByRole('textbox', { name: 'Message' })
  await expectVisible(composer, 600_000)
  const greeting = page.locator('article').first()
  await expectVisible(greeting.getByText('tokens/s'))
  const hello = (await greeting.locator('.markdown').textContent()) ?? ''
  assert.ok(hello.trim().length > 0, 'the greeting should have text')
  // A chat with only a greeting is not saved, so the list stays empty.
  await page.getByText('Your chats will appear here.').waitFor()
  await shot(page, 'ready')
  desktopShot('ready')

  console.log('5. A reply streams in, with thinking folded away')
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

  console.log('   …and can be reported, in an email the user sends')
  // The email app is the system's; note what the app asks it to open instead.
  await app.evaluate(({ shell }) => {
    globalThis.openedLinks = []
    shell.openExternal = async (url) => {
      globalThis.openedLinks.push(url)
    }
  })
  const lastReply = page.locator('article').last()
  await lastReply.hover()
  await lastReply.getByRole('button', { name: 'Report this reply' }).click()
  const report = page.getByRole('dialog', { name: 'Report this reply' })
  const reported = (await lastReply.locator('.markdown').textContent()) ?? ''
  await report.getByText('support@monstarx.com').waitFor()
  await shot(page, 'report-reply')
  await report.getByRole('button', { name: 'Open Email' }).click()
  await report.waitFor({ state: 'hidden' })
  const [mail] = await app.evaluate(() => globalThis.openedLinks)
  assert.ok(mail?.startsWith('mailto:support@monstarx.com?'), 'the report is an email to support')
  const mailBody = new URLSearchParams(mail.slice(mail.indexOf('?') + 1)).get('body') ?? ''
  assert.match(
    mailBody,
    /\nModel: .+\nApp: MonstarX Studio .+\nReply:\n\S/,
    `the email names the model and the app, then holds the reply: ${JSON.stringify(mailBody)}`,
  )
  // The email holds the reply as the model wrote it, Markdown included; the screen shows it formatted.
  const firstWord =
    reported
      .trim()
      .split(/\s+/)[0]
      ?.replace(/[^\p{L}\p{N}]/gu, '') ?? ''
  assert.ok(
    mailBody.includes(firstWord),
    `the email holds the reply: ${JSON.stringify(firstWord)} in ${JSON.stringify(mailBody)}`,
  )

  console.log('6. The model panel shows settings, the memory in use and the local API')
  await page.getByRole('button', { name: 'Show model settings' }).click()
  await page.getByText('Local API').waitFor()
  assert.equal(await memorySaver.inputValue(), 'compact')
  assert.equal(
    await page.evaluate(async () => (await window.studio.engine.get()).target.compactMemory),
    true,
  )
  // The engine reports what it takes, as Activity Monitor counts it.
  await page.getByText(/^Using [\d.]+ (MB|GB) of memory$/).waitFor({ timeout: 15_000 })
  const contextChoices = await page.getByLabel('Context').locator('option').allTextContents()
  console.log(`   context choices: ${contextChoices.join(' | ')}`)
  assert.ok(
    contextChoices.every((choice) => /tokens · [\d.]+ (MB|GB)/.test(choice)),
    'each context size should show the memory it uses',
  )
  await page.waitForTimeout(300)
  await shot(page, 'model-panel')
  desktopShot('model-panel')

  console.log('7. The local API answers another app, whatever model name it sends')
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

  console.log('8. Thinking can be turned off, and a reply can be stopped')
  const thinkingOff = page.getByRole('radio', { name: 'Off' })
  if ((await thinkingOff.count()) > 0) await thinkingOff.click()
  await page.getByRole('button', { name: 'Hide model settings' }).click()
  // A reply long enough to still be writing however fast the engine is.
  await composer.fill('Write out every number from one to one thousand in words, one per line.')
  await composer.press('Enter')
  await expectVisible(page.getByRole('button', { name: 'Stop (Esc)' }))
  await page.locator('article .markdown').last().getByText(/\w/).first().waitFor()
  await page.keyboard.press('Escape')
  await page.getByText('Stopped').waitFor({ timeout: 30_000 })
  await shot(page, 'stopped-reply')

  console.log('9. A reply that hits the length limit can be continued')
  await page.getByRole('button', { name: 'Show model settings' }).click()
  await page.getByLabel('Reply length').selectOption('256')
  await page.getByRole('button', { name: 'Hide model settings' }).click()
  // Writing far past a 256-token budget forces the reply to stop at the limit.
  await composer.fill('Write out every number from one to one thousand in words, one per line.')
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

  console.log('10. Thinking can be limited, and the model still answers')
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

  console.log('11. The chat is saved and listed')
  await page
    .getByRole('button', { name: /^In one short sentence/ })
    .first()
    .waitFor()
  await page.getByRole('button', { name: 'New chat' }).click()
  await page.getByRole('heading', { name: 'Ready when you are' }).waitFor()
  await shot(page, 'new-chat')
  await page.getByRole('button', { name: /^In one short sentence/ }).click()
  await page.getByText('Stopped').waitFor()

  console.log('12. Files are attached: documents are read, and a text-only model refuses images')
  const attached = join(dataFolder, 'attached')
  await mkdir(attached)
  await writeFile(join(attached, 'notes.md'), '# Notes\n\nThe secret word is PAPAYA.\n')
  await writeFile(
    join(attached, 'report.pdf'),
    testPdf(['Quarterly revenue was 42 million.', 'Costs fell by 3 percent.']),
  )
  await writeFile(join(attached, 'photo.png'), Buffer.from(TEST_PNG, 'base64'))
  await page.getByRole('button', { name: 'New chat' }).click()
  await page.getByRole('heading', { name: 'Ready when you are' }).waitFor()
  await page
    .locator('input[type=file]')
    .setInputFiles(['notes.md', 'report.pdf', 'photo.png'].map((name) => join(attached, name)))
  await page.getByText('photo.png is an image, and this model cannot read images.').waitFor()
  await page.locator('li', { hasText: 'report.pdf' }).getByText('PDF ·').waitFor()
  await shot(page, 'attached-files')
  await composer.fill('What is the secret word in notes.md? Answer with the word only.')
  await composer.press('Enter')
  const pdfButton = page.getByRole('button', { name: 'Show the text read from report.pdf' })
  await pdfButton.waitFor()
  await expectVisible(page.locator('article').last().getByText('tokens/s'), 180_000)
  const fileAnswer =
    (await page.locator('article .markdown:not(.reasoning)').last().textContent()) ?? ''
  console.log(`   the model answered: ${fileAnswer.trim().slice(0, 80)}`)
  await pdfButton.click()
  const pdfText = page.getByRole('dialog', { name: 'report.pdf' })
  await pdfText.getByText(/\[Page 2\]\s*Costs fell by 3 percent\./).waitFor()
  await shot(page, 'attached-text')
  await page.keyboard.press('Escape')
  await pdfText.waitFor({ state: 'hidden' })

  console.log('13. Settings open')
  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  await page.getByRole('dialog').waitFor()
  assert.doesNotMatch(await page.getByRole('dialog').textContent(), /Opensky|MiniCPM|Whisper/i)
  assert.equal(await page.evaluate(() => 'opensky' in window.studio), false)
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

  console.log('14. The model can be shared on the network, with an access key')
  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  const settingsDialog = page.getByRole('dialog', { name: 'Settings' })
  const shareSwitch = settingsDialog.getByRole('switch', { name: 'Share on this network' })
  assert.equal(await shareSwitch.getAttribute('aria-checked'), 'false', 'sharing starts off')
  await shareSwitch.click()
  const keyText = settingsDialog.getByText(/^[2-9A-HJ-NP-Z]{5}(-[2-9A-HJ-NP-Z]{5}){3}$/)
  await keyText.waitFor()
  const shareKey = (await keyText.textContent()) ?? ''
  await shot(page, 'sharing')
  const shared = 'http://127.0.0.1:8090/v1'
  assert.equal((await fetch(`${shared}/models`)).status, 401, 'sharing needs the key')
  const sharedModels = await (
    await fetch(`${shared}/models`, { headers: { authorization: `Bearer ${shareKey}` } })
  ).json()
  assert.ok(sharedModels.data[0].monstarx.name, 'the shared model describes itself')
  const sharedReply = await fetch(`${shared}/chat/completions`, {
    method: 'POST',
    headers: { authorization: `Bearer ${shareKey}`, 'content-type': 'application/json' },
    body: JSON.stringify({ max_tokens: 8, messages: [{ role: 'user', content: 'Say hi.' }] }),
  })
  assert.equal(sharedReply.status, 200, 'another computer can chat with the shared model')
  await sharedReply.text()

  console.log('   …and shows who uses it, in Settings and in the title bar')
  // The test's own requests come from Node, at this computer's address.
  await settingsDialog.getByText('Node.js').waitFor()
  await settingsDialog.getByText('127.0.0.1', { exact: true }).waitFor()
  await shot(page, 'sharing-connected')
  await page.keyboard.press('Escape')
  await settingsDialog.waitFor({ state: 'hidden' })
  const connections = page.getByRole('button', { name: 'Shared on this network' })
  assert.equal((await connections.textContent())?.trim(), '1', 'one computer is connected')
  await connections.click()
  await page.getByText('1 computer connected').waitFor()
  await shot(page, 'connections')
  await page.keyboard.press('Escape')
  const shareItems = await trayMenu()
  assert.ok(
    shareItems.some((item) => item.label === '1 computer connected'),
    'the menu bar menu counts connected computers',
  )

  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  await shareSwitch.click()
  await page.waitForTimeout(300)
  await assert.rejects(fetch(`${shared}/models`), 'turning sharing off closes the port')
  await connections.waitFor({ state: 'hidden' })
  await page.keyboard.press('Escape')
  await settingsDialog.waitFor({ state: 'hidden' })

  console.log('15. Unloading ends the engine process')
  assert.equal(enginesFor(model).length, 1, 'one engine should be running')
  await page.getByRole('button', { name: 'Show model settings' }).click()
  await memorySaver.selectOption('0')
  await page.getByRole('button', { name: 'Reload', exact: true }).click()
  await page.waitForFunction(
    async () => {
      const state = await window.studio.engine.get()
      return state.phase === 'ready' && !state.target.compactMemory
    },
    null,
    { timeout: 120_000 },
  )
  const showPanel = page.getByRole('button', { name: 'Show model settings' })
  if (await showPanel.isVisible()) await showPanel.click()
  assert.equal(await memorySaver.inputValue(), '0')
  await page.getByRole('button', { name: 'Unload' }).click()
  await page.getByText('No model loaded').waitFor()
  await page.getByRole('button', { name: 'Choose model' }).waitFor()
  assert.equal(enginesFor(model).length, 0, 'the engine should be gone after unloading')
  await shot(page, 'unloaded')

  console.log('16. A model on another computer is connected to, with its key, and chatted with')
  const remoteReply = 'Hello from the other computer.'
  const remote = await standInRemote('test-key', remoteReply)
  try {
    // A new chat, so the model on the other computer says hello in it. With no
    // model loaded, a new chat opens on the model chooser.
    await page.getByRole('button', { name: 'New chat' }).click()
    await page.getByRole('heading', { name: 'Choose a model' }).waitFor()
    await page.getByRole('button', { name: 'Connect to a server' }).click()
    const connect = page.getByRole('dialog', { name: 'Connect to a server' })
    await connect.getByLabel('Address').fill(`127.0.0.1:${remote.port}`)
    await connect.getByRole('button', { name: 'Connect', exact: true }).click()
    await connect.getByText('This server needs an access key.').waitFor()
    await connect.getByLabel('Access key').fill('test-key')
    await connect.getByRole('button', { name: 'Connect', exact: true }).click()
    await connect.getByText('remote-model').waitFor()
    await shot(page, 'remote-models')
    await connect.getByRole('button', { name: 'Use', exact: true }).click()
    await connect.waitFor({ state: 'hidden' })
    await page.getByText('remote-model · Ready · on 127.0.0.1').waitFor()
    // The greeting goes to the other computer too.
    await expectVisible(page.locator('article').first().getByText(remoteReply.split(' ')[0]))
    await composer.fill('Are you far away?')
    await composer.press('Enter')
    await page.waitForFunction(() => document.querySelectorAll('article').length >= 2)
    await expectVisible(page.locator('article').last().getByText('tokens/s'))
    const fromRemote = (await page.locator('article .markdown').last().textContent()) ?? ''
    assert.equal(fromRemote.trim(), remoteReply, 'the reply comes from the other computer')
    const lastRequest = remote.requests.at(-1)
    assert.equal(lastRequest.model, 'remote-model')
    assert.ok(!('context_length' in lastRequest), 'other servers get only standard fields')
    await shot(page, 'remote-chat')
    await page.getByRole('button', { name: 'Show model settings' }).click()
    assert.equal(await memorySaver.count(), 0)
    await page.getByRole('button', { name: 'Disconnect' }).click()
    await page.getByText('No model loaded').waitFor()
  } finally {
    remote.close()
  }

  console.log('17. The menu bar icon loads a model, and keeps it running with the window closed')
  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  const menuBarSwitch = settingsDialog.getByRole('switch', {
    name: process.platform === 'darwin' ? 'Show in the menu bar' : 'Show in the system tray',
  })
  await menuBarSwitch.click()
  assert.equal(await menuBarSwitch.getAttribute('aria-checked'), 'true')
  if (!packagedApp) {
    // Run from source, the login item would open Electron itself.
    await settingsDialog.getByText('Available in the installed app.').waitFor()
    assert.equal(
      await settingsDialog.getByRole('switch', { name: 'Open at login' }).isDisabled(),
      true,
    )
  }
  const startupChoice = settingsDialog.getByLabel('Load a model at start-up')
  const startupValue = (
    await startupChoice
      .locator('option')
      .evaluateAll((options) => options.map((option) => option.value))
  ).find((value) => value.startsWith('[') && JSON.parse(value)[0] === model.replace(/[\\/]$/, ''))
  assert.ok(startupValue, 'the model is offered for start-up')
  await startupChoice.selectOption(startupValue)
  // The whole Advanced section, down to its last row.
  await settingsDialog.getByText('Engine', { exact: true }).scrollIntoViewIfNeeded()
  await shot(page, 'settings-advanced')
  await page.keyboard.press('Escape')
  await settingsDialog.waitFor({ state: 'hidden' })

  const [modelPath, adapterPath] = JSON.parse(startupValue)
  await trayAct({ type: 'load', modelPath, adapterPath })
  await page.getByText(/ · Ready · /).waitFor({ timeout: 600_000 })
  const trayLines = async () =>
    (await trayMenu()).filter((item) => item.type === 'status').map((item) => item.label)
  let lines = []
  for (let tries = 0; tries < 50; tries += 1) {
    lines = await trayLines()
    if (lines.some((line) => line.startsWith('Using '))) break
    await page.waitForTimeout(200)
  }
  console.log(`   menu bar: ${lines.join(' | ')}`)
  assert.match(lines[1] ?? '', /^Using [\d.]+ (MB|GB) of memory$/, 'the menu shows the memory')

  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0]?.close())
  await page.waitForEvent('close')
  assert.equal(await app.evaluate(({ app }) => app.dock?.isVisible() ?? false), false)
  assert.equal(enginesFor(model).length, 1, 'the model keeps running')
  const localApi = await fetch('http://127.0.0.1:18471/v1/models')
  assert.equal(localApi.status, 200, 'the local API keeps answering')

  console.log('   …and opens Settings in a new window from the menu bar')
  const reopened = app.waitForEvent('window')
  await trayAct({ type: 'settings' })
  page = await watch(await reopened)
  await page.getByRole('dialog', { name: 'Settings' }).waitFor()
  assert.equal(await app.evaluate(({ app }) => app.dock?.isVisible() ?? true), true)
  await page.keyboard.press('Escape')

  console.log('   …and unloads the model from the menu bar')
  await trayAct({ type: 'unload' })
  await page.getByText('No model loaded').waitFor()
  assert.equal(enginesFor(model).length, 0, 'unloading from the menu bar ends the engine')

  console.log('18. Opened at login, the app starts in the menu bar and loads its model')
  await app.close()
  const settingsFile = join(dataFolder, 'settings.json')
  const saved = JSON.parse(await readFile(settingsFile, 'utf8'))
  assert.deepEqual(saved.startupModel, { modelPath, adapterPath }, 'the start-up model is saved')
  // Run from source, Settings cannot turn on opening at login, so the test sets what it would.
  await writeFile(settingsFile, JSON.stringify({ ...saved, startInMenuBar: true }))
  app = await launch({ MONSTARX_STUDIO_E2E_AT_LOGIN: '1' })
  let started = []
  for (let tries = 0; tries < 3000; tries += 1) {
    started = (await trayMenu()).filter((item) => item.type === 'status').map((item) => item.label)
    if (started.some((line) => line.startsWith('Using '))) break
    await new Promise((resolve) => setTimeout(resolve, 200))
  }
  console.log(`   menu bar: ${started.join(' | ')}`)
  assert.ok(
    started.some((line) => line.startsWith('Using ')),
    'the model loads with no window open',
  )
  assert.equal(await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows().length), 0)
  assert.equal(await app.evaluate(({ app }) => app.dock?.isVisible() ?? false), false)
  assert.equal(enginesFor(model).length, 1, 'the model loaded by itself')

  console.log('   …and opens its window from the menu bar, with the model ready')
  const fromMenuBar = app.waitForEvent('window')
  await trayAct({ type: 'open' })
  page = await watch(await fromMenuBar)
  await page.getByText(/ · Ready · /).waitFor()
  await shot(page, 'opened-from-menu-bar')
  desktopShot('opened-from-menu-bar')

  console.log('\nAll steps passed. Screenshots are in e2e/shots.')
} catch (error) {
  // What the window showed when the step failed, for working out why.
  const window = app.windows()[0]
  if (window) await window.screenshot({ path: join(shots, 'failure.png') }).catch(() => {})
  throw error
} finally {
  await app.close()
  hub.close()
  // Windows keeps the engine's files locked for a moment after it ends.
  await rm(dataFolder, { recursive: true, force: true, maxRetries: 20, retryDelay: 250 })
}
