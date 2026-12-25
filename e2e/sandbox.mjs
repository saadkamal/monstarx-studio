/**
 * Runs the Mac App Store build in Apple's sandbox, where it has to work
 * without reaching anything the sandbox keeps from it.
 *
 * The build is unsigned (see e2e/electron-builder.sandbox.yml). This test
 * copies it, gives the copy a bundle ID of its own, so its sandbox container
 * is never the one a real install would use, signs it ad hoc with the Mac
 * App Store entitlements, and runs it:
 *
 *   npm run build
 *   node scripts/bundle-mlx.mjs
 *   npx electron-builder --mac mas --arm64 --config e2e/electron-builder.sandbox.yml
 *   MXS_E2E_MODEL=/path/to/small-mlx-model node e2e/sandbox.mjs
 *
 * What a sandbox could break, and is checked: the MLX engine it ships runs,
 * nothing outside the container can be read, a model in the container loads
 * and answers, the local API and network sharing answer, the app listens for
 * Bonjour questions, and Bonjour finds the shared model. Screenshots go to
 * e2e/shots.
 *
 * MXS_E2E_LOCAL_NETWORK=0 leaves out finding it with Bonjour, on a machine
 * that keeps apps off the local network. macOS asks the user before an app
 * reaches it, and on a CI machine nobody can answer: GitHub's Macs keep even
 * a plain Node process off it.
 */

import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { homedir, tmpdir } from 'node:os'
import { basename, join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const require = createRequire(join(root, 'package.json'))
const { _electron: electron } = require('playwright')
const { signAsync } = require('@electron/osx-sign')

const LSREGISTER =
  '/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister'
const BUNDLE_ID = 'com.monstarx.studio.sandboxtest'
const TEAM_ID = '5X6Q328GUD'
const built = join(root, 'dist', 'mas-arm64', 'MonstarX Studio.app')
const model = process.env.MXS_E2E_MODEL
if (!model) throw new Error('Set MXS_E2E_MODEL to the folder of a small MLX model.')
const shots = join(root, 'e2e', 'shots')
const localNetwork = process.env.MXS_E2E_LOCAL_NETWORK !== '0'
const container = join(homedir(), 'Library', 'Containers', BUNDLE_ID, 'Data')

const started = Date.now()
const step = (text) => console.log(`[${Math.round((Date.now() - started) / 1000)} s] ${text}`)

const work = mkdtempSync(join(tmpdir(), 'mxs-sandbox-'))
const app = join(work, 'MonstarX Studio.app')
try {
  await prepare()
  await run()
  console.log('All sandbox steps passed. Screenshots are in e2e/shots.')
} finally {
  // macOS registered the copy and its login helper when it ran; they are
  // forgotten before they go.
  const helper = join(app, 'Contents', 'Library', 'LoginItems', 'MonstarX Studio Login Helper.app')
  for (const bundle of [app, helper]) {
    try {
      execFileSync(LSREGISTER, ['-u', bundle])
    } catch {
      // Never ran, so never registered.
    }
  }
  rmSync(work, { recursive: true, force: true })
  // The container's own record stays: macOS protects it.
  rmSync(container, { recursive: true, force: true, maxRetries: 5 })
}

/** A copy of the build with the test's bundle ID, signed ad hoc with the sandbox's entitlements. */
async function prepare() {
  execFileSync('ditto', [built, app])
  const plist = join(app, 'Contents', 'Info.plist')
  execFileSync('plutil', ['-replace', 'CFBundleIdentifier', '-string', BUNDLE_ID, plist])
  // Electron's processes find each other through an app group named after the bundle ID.
  const main = join(work, 'entitlements.plist')
  writeFileSync(
    main,
    readFileSync(join(root, 'build', 'entitlements.mas.plist'), 'utf8').replace(
      `${TEAM_ID}.com.monstarx.studio<`,
      `${TEAM_ID}.${BUNDLE_ID}<`,
    ),
  )
  const inherit = join(root, 'build', 'entitlements.mas.inherit.plist')
  await signAsync({
    app,
    identity: '-',
    identityValidation: false,
    platform: 'mas',
    type: 'development',
    preAutoEntitlements: false,
    preEmbedProvisioningProfile: false,
    // Only code, as electron-builder.mas.yml signs it: not the engine's compiled modules.
    ignore: (file) =>
      /\/Contents\/Resources\/python\/(?!bin\/python3)(?!.*\.(so|dylib)$)/.test(file),
    optionsForFile: (file) => ({
      entitlements: file === app || file.includes('/Library/LoginItems/') ? main : inherit,
      hardenedRuntime: false,
      // An ad hoc signature takes no timestamp.
      timestamp: 'none',
    }),
  })
  rmSync(container, { recursive: true, force: true })
  mkdirSync(shots, { recursive: true })
}

/** A screenshot for review. One that cannot be taken is noted, and fails nothing. */
async function shot(page, name) {
  await page
    .screenshot({ path: join(shots, `${name}.png`), timeout: 15_000 })
    .catch((error) => console.log(`   (no screenshot ${name}: ${String(error).split('\n')[0]})`))
}

/** Closes the app, or ends it when it will not close, so a failure is reported instead of hanging. */
async function quit(instance) {
  const child = instance.process()
  await Promise.race([instance.close(), new Promise((done) => setTimeout(done, 15_000))])
  if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL')
}

async function launch() {
  const instance = await electron.launch({
    executablePath: join(app, 'Contents', 'MacOS', 'MonstarX Studio'),
    // The ad-hoc test copy has its own identity and uses an isolated test keychain.
    args: ['--use-mock-keychain'],
  })
  const page = await instance.firstWindow()
  page.on('pageerror', (error) => console.error('[renderer]', error))
  // Waits that set no time of their own fail after a minute instead of never.
  page.setDefaultTimeout(60_000)
  await page.setViewportSize({ width: 1200, height: 800 })
  return { instance, page }
}

async function run() {
  let { instance, page } = await launch()
  try {
    step('1. The app runs in its sandbox')
    const inside = await instance.evaluate(async ({ app: electronApp }) => {
      const { readdir } = process.getBuiltinModule('node:fs/promises')
      const { userInfo } = process.getBuiltinModule('node:os')
      let documents = 'readable'
      try {
        await readdir(`/Users/${userInfo().username}/Documents`)
      } catch (error) {
        documents = error.code
      }
      return { mas: process.mas, home: electronApp.getPath('home'), documents }
    })
    assert.equal(inside.mas, true, 'it is a Mac App Store build')
    assert.equal(inside.home, container, 'its home folder is its container')
    assert.equal(inside.documents, 'EPERM', 'it cannot read the user’s own folders')

    step('2. A store copy welcomes people, and the MLX engine it ships is ready without setup')
    const welcome = page.getByRole('dialog', { name: 'Welcome to MonstarX Studio' })
    await welcome.getByText('Works offline.', { exact: false }).waitFor({ timeout: 60_000 })
    await shot(page, 'sandbox-welcome')
    await welcome.getByRole('button', { name: 'Get Started' }).click()
    // Checking the engine it ships takes a moment, the first time only.
    await page.getByRole('heading', { name: 'Choose a model' }).waitFor({ timeout: 120_000 })
    await page.getByRole('button', { name: 'Settings', exact: true }).click()
    const settings = page.getByRole('dialog', { name: 'Settings' })
    await settings.waitFor()
    await settings.getByText(/^mlx-lm \S+ · Python 3\./).waitFor()
    await settings.getByText('Comes with the app.').waitFor()
    // Downloads go to its container, and Settings say so, not "~/Models".
    await settings.getByText(`~/Library/Containers/${BUNDLE_ID}/Data/Models`).waitFor()
    await shot(page, 'sandbox-engine')

    // The stores do not let an app run commands: no agents, and nothing they run on.
    assert.equal(await settings.getByText('Connectors', { exact: true }).count(), 0)
    assert.equal(existsSync(join(app, 'Contents', 'Resources', 'agent')), false)
    const refused = await page.evaluate(() =>
      Promise.allSettled([
        window.studio.agent.newFolder(),
        window.studio.agent.start({}),
        window.studio.connectors.save({}),
      ]).then((results) => results.map((result) => String(result.reason))),
    )
    for (const reason of refused) assert.match(reason, /not part of the store version/)
    await page.keyboard.press('Escape')
  } catch (error) {
    await shot(page, 'sandbox-failure')
    throw error
  } finally {
    await quit(instance)
  }

  step('3. A model in its models folder, where downloads go, loads and answers')
  const models = join(container, 'Models', 'test')
  mkdirSync(models, { recursive: true })
  const copied = join(models, basename(model))
  copyModel(model, copied)
  ;({ instance, page } = await launch())
  try {
    await page.getByRole('heading', { name: 'Choose a model' }).waitFor({ timeout: 60_000 })
    // The file picker is native; answer it from here.
    await instance.evaluate(({ dialog }, chosen) => {
      dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [chosen] })
    }, copied)
    await page.getByRole('button', { name: 'Choose model folder' }).click()
    await page.getByRole('button', { name: 'Load model' }).click()
    const composer = page.getByRole('textbox', { name: 'Message' })
    await composer.waitFor({ timeout: 300_000 })
    await page.locator('article').first().getByText('tokens/s').waitFor({ timeout: 120_000 })
    await composer.fill('In one short sentence, what is the capital of France?')
    await composer.press('Enter')
    await page.getByText('tokens/s').nth(1).waitFor({ timeout: 120_000 })
    const reply = (await page.locator('article .markdown').last().textContent()) ?? ''
    assert.ok(reply.trim().length > 0, 'the reply should have text')
    await shot(page, 'sandbox-reply')

    step('4. The local API answers another program')
    const answer = await fetch('http://127.0.0.1:8080/v1/chat/completions', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ max_tokens: 8, messages: [{ role: 'user', content: 'Say hi.' }] }),
    })
    assert.equal(answer.status, 200, 'the local API answers')
    await answer.text()

    step('5. Shared on the network, it answers with its key and takes the Bonjour port')
    await page.getByRole('button', { name: 'Settings', exact: true }).click()
    const settings = page.getByRole('dialog', { name: 'Settings' })
    const share = settings.getByRole('switch', { name: 'Share on this network' })
    await share.click()
    const keyText = settings.getByText(/^[2-9A-HJ-NP-Z]{5}(-[2-9A-HJ-NP-Z]{5}){3}$/)
    await keyText.waitFor()
    const key = (await keyText.textContent()) ?? ''
    const shared = await fetch('http://127.0.0.1:8090/v1/models', {
      headers: { authorization: `Bearer ${key}` },
    })
    assert.equal(shared.status, 200, 'the shared model answers with its key')
    await shared.text()
    // The sandbox lets it take the Bonjour port, to answer other computers' questions.
    const listening = execFileSync(
      'lsof',
      ['-nP', '-a', '-p', String(instance.process().pid), '-iUDP:5353'],
      {
        encoding: 'utf8',
      },
    )
    assert.match(listening, /UDP \*:5353/, 'the app listens for Bonjour questions')
    if (localNetwork) {
      step('   …and Bonjour finds it')
      const browsed = await browse('_monstarx._tcp', 4000)
      assert.match(
        browsed,
        /Add .*_monstarx\._tcp\./,
        `Bonjour finds the shared model:\n${browsed}`,
      )
    } else {
      console.log('   (not looked for with Bonjour: this machine keeps apps off the local network)')
    }
    await shot(page, 'sandbox-sharing')
    await share.click()
  } catch (error) {
    await shot(page, 'sandbox-failure')
    throw error
  } finally {
    await quit(instance)
  }
}

/**
 * Copies a model folder's files as files. A Hugging Face cache keeps them as
 * links to a folder elsewhere, which the sandbox would rightly not follow.
 */
function copyModel(from, to) {
  mkdirSync(to, { recursive: true })
  for (const name of readdirSync(from)) {
    if (statSync(join(from, name)).isFile()) copyFileSync(join(from, name), join(to, name))
  }
}

/**
 * What Bonjour finds of a service type in a few seconds. `dns-sd` never exits
 * by itself, and writes to a pipe only once it finds something, so it runs
 * under `script`, which gives it a terminal: what it prints shows up even
 * when it finds nothing.
 */
function browse(service, ms) {
  return new Promise((done) => {
    let text = ''
    const child = spawn('script', ['-q', '/dev/null', 'dns-sd', '-B', service, 'local.'], {
      stdio: ['ignore', 'pipe', 'ignore'],
    })
    child.stdout.setEncoding('utf8').on('data', (chunk) => {
      text += chunk
    })
    setTimeout(() => child.kill(), ms)
    child.once('close', () => done(text))
  })
}
