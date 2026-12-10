/**
 * First-launch test: installs the engine through the app's own setup screen,
 * the way a new user would, and checks that the app is then ready for a model.
 *
 *   npm run build && node e2e/install.mjs [data-folder]
 *
 * It downloads a few hundred megabytes, so run it when the install flow or the
 * pinned engine changes rather than on every commit. Without a data folder it
 * installs into a temporary one and removes it afterwards.
 */

import { mkdir, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { _electron as electron } from 'playwright'

const root = resolve(import.meta.dirname, '..')
const shots = join(root, 'e2e', 'shots', 'install')
const keepFolder = process.argv[2] ? resolve(process.argv[2]) : null
const dataFolder = keepFolder ?? (await mkdtemp(join(tmpdir(), 'monstarx-studio-install-')))
const INSTALL_TIMEOUT_MS = 45 * 60 * 1000

await mkdir(shots, { recursive: true })
await mkdir(dataFolder, { recursive: true })
const app = await electron.launch({
  args: [root],
  env: { ...process.env, MONSTARX_STUDIO_DATA: dataFolder },
})
const shot = (page, name) =>
  page.screenshot({ path: join(shots, `${name}.png`), animations: 'disabled' })

try {
  const page = await app.firstWindow()
  page.on('pageerror', (error) => console.error('[renderer]', error))
  await page.setViewportSize({ width: 1200, height: 800 })

  // A new data folder means the first-launch step comes first.
  await page.getByRole('button', { name: 'I understand' }).click()

  const ready = page.getByRole('heading', { name: 'Choose a model' })
  const setup = page.getByRole('button', { name: 'Set up engine' })
  await ready.or(setup).first().waitFor({ timeout: 180_000 })

  if (await ready.isVisible()) {
    console.log('The engine is already installed in this data folder.')
  } else {
    await shot(page, '1-welcome')
    const started = Date.now()
    await setup.click()
    await page.getByRole('heading', { name: 'Setting up the engine' }).waitFor()
    console.log('Installing…')

    let lastStep = ''
    const failure = page.getByRole('alert')
    while (!(await ready.isVisible())) {
      if (await failure.isVisible()) {
        await shot(page, 'failed')
        throw new Error(`The install failed: ${await failure.textContent()}`)
      }
      if (Date.now() - started > INSTALL_TIMEOUT_MS) throw new Error('The install timed out.')
      const step = (await page.locator('ol li:has(.animate-spin)').first().textContent()) ?? ''
      const name = step.replace(/\d+%$/, '').slice(0, 40)
      if (name && !lastStep.startsWith(name.slice(0, 12))) {
        console.log(`  ${Math.round((Date.now() - started) / 1000)}s  ${step.slice(0, 110)}`)
        await shot(page, `2-installing-${name.trim().toLowerCase().replaceAll(/\W+/g, '-')}`)
        lastStep = name
      }
      await page.waitForTimeout(1000)
    }
    console.log(`Installed in ${Math.round((Date.now() - started) / 1000)} seconds.`)
  }
  await shot(page, '3-ready')

  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  const engine = await page
    .getByRole('dialog')
    .getByText(/^mlx-lm /)
    .textContent()
  console.log(`Engine: ${engine}`)
  await shot(page, '4-settings')
} finally {
  await app.close()
  if (!keepFolder) await rm(dataFolder, { recursive: true, force: true })
}
