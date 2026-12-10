/**
 * Update test: serves a pretend release and checks that a packaged app notices
 * it and offers the new version.
 *
 *   npx electron-builder --mac --dir
 *   MXS_E2E_APP="dist/mac-arm64/MonstarX Studio.app/Contents/MacOS/MonstarX Studio" node e2e/update.mjs
 *
 * Updates only exist for packaged builds, so this cannot run against out/.
 * Nothing is downloaded or installed: the pretend release has no files behind
 * it, and a build without a Developer ID signature only announces updates.
 */

import assert from 'node:assert/strict'
import { mkdir, mkdtemp, rm } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { _electron as electron } from 'playwright'

const root = resolve(import.meta.dirname, '..')
const shots = join(root, 'e2e', 'shots', 'update')
const packagedApp = process.env.MXS_E2E_APP
if (!packagedApp) {
  console.error(
    'Set MXS_E2E_APP to the executable of a packaged build. See the top of e2e/update.mjs.',
  )
  process.exit(2)
}

const NEW_VERSION = '99.0.0'
const RELEASE = `version: ${NEW_VERSION}
files:
  - url: MonstarX-Studio-${NEW_VERSION}-arm64-mac.zip
    sha512: ${'A'.repeat(86)}==
    size: 1
path: MonstarX-Studio-${NEW_VERSION}-arm64-mac.zip
sha512: ${'A'.repeat(86)}==
releaseDate: '2030-01-01T00:00:00.000Z'
`

const requests = []
const server = createServer((request, response) => {
  requests.push(request.url)
  if (request.url?.startsWith('/latest-mac.yml')) response.end(RELEASE)
  else response.writeHead(404).end()
})
await new Promise((done) => server.listen(0, '127.0.0.1', done))
const feed = `http://127.0.0.1:${server.address().port}`

const dataFolder = await mkdtemp(join(tmpdir(), 'monstarx-studio-update-'))
await mkdir(shots, { recursive: true })
const app = await electron.launch({
  executablePath: resolve(packagedApp),
  args: [],
  env: { ...process.env, MONSTARX_STUDIO_DATA: dataFolder, MONSTARX_STUDIO_UPDATE_FEED: feed },
})
const shot = (page, name) =>
  page.screenshot({ path: join(shots, `${name}.png`), animations: 'disabled' })

try {
  const page = await app.firstWindow()
  page.on('pageerror', (error) => console.error('[renderer]', error))
  await page.setViewportSize({ width: 1200, height: 800 })

  // A new data folder means the first-launch step comes first.
  await page.getByRole('button', { name: 'I understand' }).click()

  console.log('1. The app checks for updates when it starts and shows the new version')
  const notice = page.getByText('Update available')
  await notice.waitFor({ timeout: 60_000 })
  await page.getByText(`Version ${NEW_VERSION}`).first().waitFor()
  assert.ok(
    requests.some((url) => url?.startsWith('/latest-mac.yml')),
    'the feed should be read',
  )
  await shot(page, '1-sidebar-notice')

  console.log('2. Settings say the same, with a way to get it')
  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  const settings = page.getByRole('dialog', { name: 'Settings' })
  await settings.getByText(`Version ${NEW_VERSION} is available to download.`).waitFor()
  await settings.getByRole('button', { name: 'Download' }).waitFor()
  await settings.getByText('Check for updates automatically').first().scrollIntoViewIfNeeded()
  await shot(page, '2-settings')

  console.log('\nAll steps passed. Screenshots are in e2e/shots/update.')
} finally {
  await app.close()
  server.close()
  await rm(dataFolder, { recursive: true, force: true })
}
