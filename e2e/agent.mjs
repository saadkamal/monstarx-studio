/**
 * End-to-end test of agent chats: the built app and its real agent process,
 * with a scripted model on a server of its own, so that every step is known.
 *
 *   npm run build && node e2e/agent.mjs
 *
 * MXS_E2E_APP tests a packaged build instead of out/, as in e2e/smoke.mjs.
 * MXS_E2E_THEME=dark takes the screenshots in dark mode.
 *
 * It works in temporary folders only, so real settings, chats and files are
 * never touched.
 */

import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readdir, readFile, realpath, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { crc32, deflateSync } from 'node:zlib'
import { _electron as electron } from 'playwright'

const root = resolve(import.meta.dirname, '..')
const shots = join(root, 'e2e', 'shots')
const mac = process.platform === 'darwin'
const windows = process.platform === 'win32'
const shell = windows ? 'powershell' : 'bash'
const colorScheme = process.env.MXS_E2E_THEME === 'dark' ? 'dark' : 'light'
await mkdir(shots, { recursive: true })
const base = await realpath(await mkdtemp(join(tmpdir(), 'studio-agent-test-')))
const data = join(base, 'data')
const folder = join(base, 'Holiday')
await mkdir(data)
await mkdir(folder)
await writeFile(join(folder, 'notes.txt'), 'Milk\nEggs\nBread\n')

/** A grey picture, wider than a model is sent one. */
function testPng(width, height) {
  const chunk = (type, body) => {
    const data = Buffer.concat([Buffer.from(type), body])
    const frame = Buffer.alloc(8)
    frame.writeUInt32BE(body.length, 0)
    frame.writeUInt32BE(crc32(data), 4)
    return Buffer.concat([frame.subarray(0, 4), data, frame.subarray(4)])
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header[8] = 8 // bits, of grey
  const rows = Buffer.alloc((width + 1) * height, 0x80)
  for (let row = 0; row < height; row += 1) rows[row * (width + 1)] = 0 // no filter
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(rows)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

/** A PDF of one page with a line of text. */
function testPdf(text) {
  const stream = `BT /F1 18 Tf 72 720 Td (${text}) Tj ET`
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ]
  let pdf = '%PDF-1.4\n'
  const offsets = objects.map((body, index) => {
    const offset = pdf.length
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`
    return `${String(offset).padStart(10, '0')} 00000 n \n`
  })
  const start = pdf.length
  pdf += `xref\n0 6\n0000000000 65535 f \n${offsets.join('')}`
  return `${pdf}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`
}

// --- A model that does as the test says -------------------------------------------

/** What the model does next: words, or calls of its tools. */
const script = []
const requests = []
const model = createServer((request, response) => {
  let body = ''
  request.on('data', (chunk) => {
    body += chunk
  })
  request.on('end', () => {
    if (request.url === '/v1/models') {
      response.setHeader('content-type', 'application/json')
      response.end(JSON.stringify({ data: [{ id: 'scripted' }] }))
      return
    }
    // As LM Studio says what a model can do.
    if (request.url === '/api/v0/models') {
      const about = { id: 'scripted', type: 'vlm', capabilities: ['tool_use'] }
      response.setHeader('content-type', 'application/json')
      response.end(JSON.stringify({ data: [{ ...about, max_context_length: 131_072 }] }))
      return
    }
    if (request.url !== '/v1/chat/completions') {
      response.writeHead(404).end()
      return
    }
    requests.push(JSON.parse(body))
    const turn = script.shift() ?? { text: 'Nothing left to do.' }
    response.writeHead(200, { 'content-type': 'text/event-stream' })
    const send = (delta, finish_reason = null) =>
      response.write(
        `data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', model: 'scripted', choices: [{ index: 0, delta, finish_reason }] })}\n\n`,
      )
    if (turn.text) send({ content: turn.text })
    if (turn.hangs) return
    turn.calls?.forEach(([name, input], index) => {
      send({
        tool_calls: [
          {
            index,
            id: `call-${requests.length}-${index}`,
            type: 'function',
            function: { name, arguments: JSON.stringify(input) },
          },
        ],
      })
    })
    send({}, turn.calls ? 'tool_calls' : 'stop')
    response.write(
      `data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', model: 'scripted', choices: [], usage: { prompt_tokens: 900, completion_tokens: 20, total_tokens: 920 } })}\n\n`,
    )
    response.end('data: [DONE]\n\n')
  })
})
await new Promise((done) => model.listen(0, '127.0.0.1', done))

// --- A connector ------------------------------------------------------------------

const connector = createServer((request, response) => {
  let body = ''
  request.on('data', (chunk) => {
    body += chunk
  })
  request.on('end', () => {
    if (request.method !== 'POST') return response.writeHead(405).end()
    if (request.headers['x-api-key'] !== 'connector-key') return response.writeHead(403).end()
    const { id, method, params } = JSON.parse(body)
    if (id === undefined) return response.writeHead(202).end()
    const results = {
      initialize: () => ({
        protocolVersion: params.protocolVersion,
        capabilities: { tools: {} },
        serverInfo: { name: 'weather', version: '1' },
      }),
      'tools/list': () => ({
        tools: [
          {
            name: 'forecast',
            description: 'The forecast for a place.',
            inputSchema: {
              type: 'object',
              properties: { place: { type: 'string' } },
              required: ['place'],
            },
          },
        ],
      }),
      'tools/call': () => ({
        content: [{ type: 'text', text: `Sunny in ${params.arguments.place}` }],
      }),
    }
    const result = results[method]?.()
    response.setHeader('content-type', 'application/json')
    response.end(
      JSON.stringify(
        result
          ? { jsonrpc: '2.0', id, result }
          : { jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } },
      ),
    )
  })
})
await new Promise((done) => connector.listen(0, '127.0.0.1', done))

// --- The app ----------------------------------------------------------------------

await writeFile(
  join(data, 'settings.json'),
  JSON.stringify({
    language: 'en',
    checkForUpdates: false,
    greetOnLoad: false,
    apiPort: 18724,
    modelsFolder: join(base, 'models'),
  }),
)
const packaged = process.env.MXS_E2E_APP
const launch = () =>
  electron.launch({
    ...(packaged ? { executablePath: packaged, args: [] } : { args: [root] }),
    args: [...(packaged ? [] : [root]), '--use-mock-keychain'],
    env: { ...process.env, MONSTARX_STUDIO_DATA: data },
    colorScheme,
  })

/** What the app would have moved to this computer's Trash. */
const trash = join(base, 'trash')
await mkdir(trash)
/** Stands in for the parts of the system a test must not touch or cannot click. */
const standIn = () =>
  app.evaluate(
    ({ dialog, shell }, { folder, trash }) => {
      const { renameSync } = process.getBuiltinModule('node:fs')
      const { basename, join } = process.getBuiltinModule('node:path')
      dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [folder] })
      shell.trashItem = async (path) => renameSync(path, join(trash, basename(path)))
      // The answer to the next question outside the window: 0 is yes.
      globalThis.asked = []
      globalThis.answer = 1
      dialog.showMessageBox = async (...args) => {
        globalThis.asked.push(args.at(-1))
        return { response: globalThis.answer, checkboxChecked: false }
      }
    },
    { folder, trash },
  )

let app = await launch()
await standIn()
const log = []
const listen = () => {
  app.process().stderr?.on('data', (chunk) => log.push(String(chunk)))
}
listen()
let page = await app.firstWindow()
const errors = []
page.on('pageerror', (error) => errors.push(error.message))

const button = (name, scope = page) => scope.getByRole('button', { name, exact: true })
const composer = () => page.getByRole('textbox', { name: 'Message', exact: true })
const shot = async (name) => {
  await page.waitForTimeout(350) // what opens fades in
  const scrolls = await page.evaluate(() => {
    const { scrollHeight, clientHeight, scrollTop } = document.documentElement
    return scrollHeight > clientHeight || scrollTop > 0
  })
  assert.equal(scrolls, false, `the window itself must not scroll (${name})`)
  await page.screenshot({ path: join(shots, `agent-${name}.png`) })
}
const ask = async (text) => {
  await composer().fill(text)
  await composer().press('Enter')
}
const settled = () => page.getByLabel('Stop (Esc)').waitFor({ state: 'detached' })
const file = (name) => readFile(join(folder, name), 'utf8')
const latest = () =>
  page.evaluate(async () => {
    const [chat] = await window.studio.chats.list()
    return window.studio.chats.get(chat.id)
  })

const runs = (command) => spawnSync('pgrep', ['-xf', command]).status === 0

/** Waits until no such command runs any more. Windows runs it inside its shell, by no name. */
async function ended(command) {
  if (!mac) return
  for (let tries = 0; ; tries += 1) {
    if (!runs(command)) return
    assert.ok(tries < 50, `${command} should have ended`)
    await new Promise((done) => setTimeout(done, 100))
  }
}

/** Connects to the scripted model, as "Connect to a server" does, which e2e/smoke.mjs goes through. */
async function connectModel() {
  const address = `http://127.0.0.1:${model.address().port}/v1`
  await page.evaluate(
    (baseUrl) => window.studio.network.connect({ baseUrl, modelId: 'scripted', key: null }),
    address,
  )
  await composer().waitFor()
}

try {
  console.log('1. A folder is chosen for the agent')
  await button('I understand').click()
  await connectModel()
  await page.getByRole('button', { name: 'Agent', exact: true }).click()
  await shot('menu')
  await page.getByRole('menuitem', { name: 'Choose a folder…' }).click()
  await page.getByRole('heading', { name: 'What needs doing?' }).waitFor()
  await shot('empty')

  console.log('2. It reads at once, and asks before it changes a file')
  script.push(
    { calls: [['read', { path: 'notes.txt' }]] },
    { calls: [['edit', { path: 'notes.txt', edits: [{ oldText: 'Eggs', newText: '12 eggs' }] }]] },
    { text: 'The list now says **12 eggs**.' },
  )
  await ask('Make it 12 eggs')
  await page.getByText('Allow this change?').waitFor()
  assert.equal(
    await file('notes.txt'),
    'Milk\nEggs\nBread\n',
    'nothing changes before it is allowed',
  )
  await shot('ask-change')
  await button('Allow').click()
  await page.getByText('Files changed: 1').waitFor()
  assert.equal(await file('notes.txt'), 'Milk\n12 eggs\nBread\n')
  await page.getByRole('button', { name: /^Edit notes\.txt/ }).click()
  await shot('done')

  console.log('3. The reply is saved with its steps, and what it changed is undone')
  let chat = await latest()
  assert.equal(chat.agent.folder, folder)
  const reply = chat.messages.at(-1)
  assert.deepEqual(
    reply.agent.items.map((item) =>
      item.kind === 'step' ? `${item.step} ${item.status}` : item.kind,
    ),
    ['read done', 'edit done'],
  )
  assert.equal(reply.content, 'The list now says **12 eggs**.')
  await button('Undo').click()
  await page.getByText('The changes were undone').first().waitFor()
  assert.equal(await file('notes.txt'), 'Milk\nEggs\nBread\n')
  await page.getByText('What was there before is in').waitFor()
  const [undone] = await readdir(trash)
  assert.match(undone, /^Undone changes /)
  assert.match(await readFile(join(trash, undone, 'notes.txt'), 'utf8'), /12 eggs/)

  console.log('4. A command runs, in the folder only')
  const outside = join(base, 'outside.txt')
  const command = windows
    ? 'Set-Content made.txt made; ls'
    : `echo made > made.txt; echo no > "${outside}"; ls`
  script.push(
    { calls: [[shell, { command, reason: 'Makes a file and lists the folder' }]] },
    { text: 'Done.' },
  )
  await ask('Run something')
  await page.getByText('Run this command?').waitFor()
  await shot('ask-command')
  await button('Allow').click()
  await page.getByText('Files changed: 1').waitFor()
  assert.equal((await file('made.txt')).trim(), 'made')
  if (mac) assert.equal(existsSync(outside), false, 'the sandbox keeps a command to its folder')
  await button('Undo').last().click()
  await page.waitForFunction(
    () =>
      document.querySelectorAll('article').length > 0 &&
      !document.querySelector('[aria-label="Stop (Esc)"]'),
  )
  for (let tries = 0; tries < 50 && existsSync(join(folder, 'made.txt')); tries += 1) {
    await page.waitForTimeout(100)
  }
  assert.equal(existsSync(join(folder, 'made.txt')), false, 'what a command made is undone too')

  console.log('5. It looks at a picture, made small enough for the model, and reads a PDF')
  await writeFile(join(folder, 'beach.png'), testPng(3000, 40))
  script.push({ calls: [['read', { path: 'beach.png' }]] }, { text: 'All grey.' })
  await ask('What is in the picture?')
  await page.getByText('All grey.').waitFor()
  await settled()
  const sent = JSON.stringify(requests.at(-1).messages)
  assert.match(sent, /data:image\/(png|jpeg);base64/)
  assert.ok(!sent.includes('Image omitted'), 'the picture is resized')
  await writeFile(join(folder, 'bill.pdf'), testPdf('Boat trip 48 euros'))
  script.push({ calls: [['read', { path: 'bill.pdf' }]] }, { text: 'A boat trip.' })
  await ask('What is the bill for?')
  await page.getByText('A boat trip.').waitFor()
  await settled()
  assert.match(JSON.stringify(requests.at(-1).messages.at(-1)), /Boat trip 48 euros/)
  // A search that would take hours ends by itself.
  await writeFile(join(folder, 'long.txt'), `${'a'.repeat(60)}!\n`)
  script.push({ calls: [['search_files', { pattern: '^(a+)+$' }]] }, { text: 'Too slow.' })
  await ask('Look for it')
  await page.getByText('Too slow.').waitFor()
  await settled()
  assert.match(JSON.stringify(requests.at(-1).messages.at(-1)), /too long in long\.txt/)
  await rm(join(folder, 'long.txt'))

  console.log('6. A refusal is respected, and the model hears of it')
  script.push({ calls: [['delete_file', { path: 'notes.txt' }]] }, { text: 'I left it.' })
  await ask('Delete the notes')
  await page.getByText('Allow this change?').waitFor()
  await button('Do not allow').click()
  await page.getByText('I left it.').waitFor()
  await settled()
  assert.ok(existsSync(join(folder, 'notes.txt')))

  console.log('7. Working alone, it no longer asks for changes in the folder')
  await page
    .getByRole('button', { name: /^Holiday/ })
    .last()
    .click()
  await shot('menu-on')
  await page.getByRole('menuitemradio', { name: /^Work alone/ }).click()
  script.push(
    { calls: [['write', { path: 'plan/day 1.md', content: '# Day 1\n\nThe beach.\n' }]] },
    { text: 'Planned.' },
  )
  await ask('Plan the first day')
  await page.getByText('Planned.').waitFor()
  await settled()
  assert.match(await file(join('plan', 'day 1.md')), /The beach/)
  // What the user wrote since is never lost to an undo.
  script.push(
    {
      calls: [
        ['write', { path: 'plan/day 1.md', content: '# Day 1\n\nThe harbour.\n' }],
        ['write', { path: 'plan/day 2.md', content: '# Day 2\n' }],
      ],
    },
    { text: 'Planned again.' },
  )
  await ask('The harbour instead')
  await page.getByText('Planned again.').waitFor()
  await settled()
  await writeFile(join(folder, 'plan', 'day 1.md'), 'My own plan')
  await button('Undo').last().click()
  await page.getByText('Left as they are, because they have changed since: plan/day 1.md').waitFor()
  await shot('left')
  assert.equal(await file(join('plan', 'day 1.md')), 'My own plan')
  assert.equal(existsSync(join(folder, 'plan', 'day 2.md')), false)

  console.log('8. Stopping ends a reply and the command it runs')
  script.push({ calls: [[shell, { command: 'sleep 97', reason: 'Waits' }]] })
  await ask('Wait')
  if (!mac) await button('Allow').click()
  await page.getByRole('button', { name: /sleep 97/ }).waitFor()
  await page.waitForTimeout(500)
  if (mac) assert.ok(runs('sleep 97'), 'the command runs')
  await page.getByLabel('Stop (Esc)').click()
  await settled()
  chat = await latest()
  assert.equal(chat.messages.at(-1).agent.items.at(-1).status, 'stopped')
  await ended('sleep 97')

  console.log('9. A connector is added, checked and used')
  await button('Settings').click()
  const settings = page.getByRole('dialog', { name: 'Settings' })
  await button('Add…', settings).click()
  const form = page.getByRole('dialog', { name: 'Add a connector' })
  await form.getByLabel('Name', { exact: true }).fill('Weather')
  await form.getByLabel('Address').fill(`http://127.0.0.1:${connector.address().port}/mcp`)
  await button('Add a key', form).click()
  await form.getByLabel('Name of the key').fill('X-Api-Key')
  await form.getByLabel('Value').fill('connector-key')
  await shot('connector-form')
  await button('Save', form).click()
  await settings.getByText('Tools: 1').waitFor()
  await settings.getByText('Tools: 1').scrollIntoViewIfNeeded()
  await shot('connectors')
  const kept = await readFile(join(data, 'agent', 'connectors.json'), 'utf8')
  assert.ok(!kept.includes('connector-key'), 'the key is encrypted')
  await page.keyboard.press('Escape')
  script.push({ calls: [['mcp__weather__forecast', { place: 'Nice' }]] }, { text: 'Sunny.' })
  await ask('How is the weather in Nice?')
  await page.getByText('Use Weather?').waitFor()
  await shot('ask-connector')
  await button('Allow').click()
  await page.getByText('Sunny.', { exact: true }).waitFor()
  await settled()
  assert.match(JSON.stringify(requests.at(-1).messages.at(-1)), /Sunny in Nice/)

  console.log('10. A program is a connector only once the user has said yes to its command')
  await button('Settings').click()
  await button('Add…', settings).click()
  await form.getByLabel('Name', { exact: true }).fill('Tools')
  await form.getByRole('radio', { name: 'Program on this computer' }).click()
  await form.getByLabel('Command').fill('no-such-program --flag "a b"')
  await button('Save', form).click()
  await page.waitForFunction(() => !document.querySelector('[role=dialog] [type=submit]').disabled)
  const [question] = await app.evaluate(() => globalThis.asked)
  assert.match(question.detail, /^no-such-program --flag "a b"\n/)
  assert.equal((await page.evaluate(() => window.studio.connectors.list())).length, 1)
  await app.evaluate(() => {
    globalThis.answer = 0
  })
  await button('Save', form).click()
  await settings.getByText('Tools', { exact: true }).waitFor()
  assert.equal((await page.evaluate(() => window.studio.connectors.list())).length, 2)
  await page.evaluate(async () => {
    const list = await window.studio.connectors.list()
    await window.studio.connectors.delete(list.find((each) => each.name === 'Tools').id)
  })
  await page.keyboard.press('Escape')

  console.log('11. After a restart the chat goes on where it was')
  // Quitting in the middle of a command ends that too.
  script.push({ calls: [[shell, { command: 'sleep 98', reason: 'Waits' }]] })
  await ask('Wait again')
  if (!mac) await button('Allow').click()
  await page.getByRole('button', { name: /sleep 98/ }).waitFor()
  await page.waitForTimeout(500)
  await app.close()
  await ended('sleep 98')
  app = await launch()
  await standIn()
  listen()
  page = await app.firstWindow()
  page.on('pageerror', (error) => errors.push(error.message))
  await page.getByRole('complementary', { name: 'Chats' }).getByText('Make it 12 eggs').click()
  await page.getByText('Sunny.', { exact: true }).waitFor()
  await shot('reopened')
  // It ended its command and reported that nothing had changed, before it quit.
  chat = await latest()
  assert.equal(chat.messages.at(-1).agent.items.at(-1).status, 'stopped')
  assert.equal(chat.messages.at(-1).agent.partial, undefined)
  await connectModel()
  script.push({ text: 'You asked about Nice.' })
  await ask('What did I ask last?')
  await page.getByText('You asked about Nice.').waitFor()
  await settled()
  assert.match(JSON.stringify(requests.at(-1).messages), /How is the weather in Nice/)
  assert.match(JSON.stringify(requests.at(-1).messages), /Make it 12 eggs/)

  console.log('12. Its questions fit the narrowest window, in every language')
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].setSize(760, 640))
  script.push({
    calls: [[shell, { command: 'ls', reason: 'Lists', ...(mac ? { access: 'full' } : {}) }]],
  })
  await ask('One more command')
  const card = page.locator('section:has([role=alert])')
  await card.waitFor()
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].setSize(1100, 800))
  await page.waitForFunction(() => innerWidth > 1000)
  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].setSize(760, 640))
  await page.waitForFunction(() => innerWidth < 800)
  await mkdir(join(shots, 'agent-languages'), { recursive: true })
  const list = await readFile(join(root, 'src', 'shared', 'i18n', 'locales.ts'), 'utf8')
  const languages = [...list.matchAll(/code: '([^']+)'/g)].map((match) => match[1])
  assert.ok(languages.length > 20)
  for (const code of languages) {
    await page.evaluate((language) => window.studio.settings.update({ language }), code)
    await page.waitForFunction((lang) => document.documentElement.lang === lang, code)
    const wide = await page.evaluate(() =>
      [
        ...document.querySelectorAll(
          'section:has([role=alert]), section:has([role=alert]) *, main *',
        ),
      ]
        .filter((each) => {
          const { overflowX } = getComputedStyle(each)
          const { left, right, width } = each.getBoundingClientRect()
          const out = width > 0 && (left < -1 || right > innerWidth + 1)
          return (
            out ||
            (each.scrollWidth > each.clientWidth + 1 &&
              overflowX === 'visible' &&
              each.tagName === 'BUTTON')
          )
        })
        .map((each) => each.outerHTML.slice(0, 120)),
    )
    const path = join(shots, 'agent-languages', `${code}.png`)
    await page.screenshot({ path, animations: 'disabled' })
    assert.deepEqual(wide, [], `everything fits in ${code}`)
    const { top, bottom } = await card.evaluate((each) => each.getBoundingClientRect())
    const composer = await page
      .locator('textarea[rows="1"]')
      .evaluate((each) => each.getBoundingClientRect().top)
    assert.ok(top >= 0 && bottom <= composer, `the question is in view in ${code}`)
  }
  await page.evaluate(() => window.studio.settings.update({ language: 'en' }))
  await button('Do not allow').click()
  await settled()

  console.log('13. Deleting the chat deletes what the agent kept for it')
  assert.equal((await readdir(join(data, 'agent', 'chats'))).length, 1)
  await page.evaluate(async () => {
    const [chat] = await window.studio.chats.list()
    await window.studio.chats.delete(chat.id)
  })
  assert.equal((await readdir(join(data, 'agent', 'chats'))).length, 0)
  assert.deepEqual(errors, [], 'no errors in the window')
  console.log('Agent end-to-end test passed.')
} catch (error) {
  await shot('failure').catch(() => {})
  console.error(log.join('').split('\n').slice(-40).join('\n'))
  throw error
} finally {
  await app.close().catch(() => {})
  model.close()
  connector.close()
  model.closeAllConnections()
  connector.closeAllConnections()
  await rm(base, { recursive: true, force: true })
}
