import { createServer, type IncomingMessage, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { join } from 'node:path'
import { generationParams, modelInfo } from '@shared/testing'
import { afterEach, describe, expect, it } from 'vitest'
import { chooseBackends, nvidiaDriver } from './backend'
import { availableBackends, llamaDownload } from './build'
import { LlamaFront, rewriteEvent, THINKING_LIMIT_NOTE, withoutOldestTurn } from './front'
import { engineEnvironment, llamaArguments } from './launch'
import { errorText, isErrorLine, LoadMemory } from './log'
import { parseDevices, parseVersion } from './probe'

const NVIDIA_RTX_4070 = { vendorId: 0x10de, deviceId: 0x2786, driverVersion: '32.0.15.6094' }
const NVIDIA_GTX_1080 = { vendorId: 0x10de, deviceId: 0x1b80, driverVersion: '32.0.15.6094' }
const AMD = { vendorId: 0x1002, deviceId: 0x744c }
const INTEL = { vendorId: 0x8086, deviceId: 0x56a0 }
const BASIC_DISPLAY = { vendorId: 0x1414, deviceId: 0x8c }

describe('choosing a llama.cpp build', () => {
  it('reads NVIDIA’s version from the one Windows reports', () => {
    expect(nvidiaDriver('32.0.15.6094')).toBe(560)
    expect(nvidiaDriver('32.0.15.8180')).toBe(581)
    expect(nvidiaDriver(undefined)).toBeNull()
    expect(nvidiaDriver('not a version')).toBeNull()
  })

  it('picks CUDA for a recent NVIDIA card, Vulkan for other cards, and the processor last', () => {
    const recentDriver = { ...NVIDIA_RTX_4070, driverVersion: '32.0.15.8180' }
    expect(chooseBackends('auto', [recentDriver], 'win32', 'x64')).toEqual([
      'cuda',
      'vulkan',
      'cpu',
    ])
    // A driver too old for CUDA 13, or a card older than Turing, gets Vulkan.
    expect(chooseBackends('auto', [NVIDIA_RTX_4070], 'win32', 'x64')).toEqual(['vulkan', 'cpu'])
    expect(chooseBackends('auto', [NVIDIA_GTX_1080], 'win32', 'x64')).toEqual(['vulkan', 'cpu'])
    // Turing runs code the driver compiles, which needs a newer driver than RTX 30 and later.
    const rtx2080 = { vendorId: 0x10de, deviceId: 0x1e87, driverVersion: '32.0.15.8180' }
    expect(chooseBackends('auto', [rtx2080], 'win32', 'x64')).toEqual(['vulkan', 'cpu'])
    const newerDriver = { ...rtx2080, driverVersion: '32.0.16.2114' }
    expect(chooseBackends('auto', [newerDriver], 'win32', 'x64')).toEqual(['cuda', 'vulkan', 'cpu'])
    expect(chooseBackends('auto', [AMD], 'win32', 'x64')).toEqual(['vulkan', 'cpu'])
    expect(chooseBackends('auto', [INTEL, AMD], 'win32', 'x64')).toEqual(['vulkan', 'cpu'])
    expect(chooseBackends('auto', [BASIC_DISPLAY], 'win32', 'x64')).toEqual(['cpu'])
    expect(chooseBackends('auto', [], 'win32', 'x64')).toEqual(['cpu'])
    // On ARM the processor build is the better one, and there is no CUDA.
    expect(chooseBackends('auto', [INTEL], 'win32', 'arm64')).toEqual(['cpu'])
    expect(chooseBackends('auto', [], 'darwin', 'arm64')).toEqual(['metal'])
  })

  it('follows a choice made in Settings, with the processor to fall back on', () => {
    expect(chooseBackends('vulkan', [NVIDIA_RTX_4070], 'win32', 'x64')).toEqual(['vulkan', 'cpu'])
    expect(chooseBackends('cpu', [AMD], 'win32', 'x64')).toEqual(['cpu'])
    expect(chooseBackends('opencl', [], 'win32', 'arm64')).toEqual(['opencl', 'cpu'])
    expect(chooseBackends('opencl', [AMD], 'win32', 'x64')).toEqual(['vulkan', 'cpu'])
    // CUDA has no ARM build for Windows here: the choice falls back to the best there is.
    expect(chooseBackends('cuda', [], 'win32', 'arm64')).toEqual(['cpu'])
  })

  it('has a pinned download for every backend it offers', () => {
    expect(availableBackends('win32', 'x64')).toEqual(['cuda', 'vulkan', 'cpu'])
    expect(availableBackends('win32', 'arm64')).toEqual(['opencl', 'vulkan', 'cpu'])
    expect(availableBackends('linux', 'x64')).toEqual([])
    const cuda = llamaDownload('cuda', 'win32', 'x64')
    expect(cuda?.archives.map((archive) => archive.name)).toEqual([
      'llama-b12977-bin-win-cuda-13.5-x64.zip',
      'cudart-llama-bin-win-cuda-13.5-x64.zip',
    ])
    for (const platform of ['win32-x64', 'win32-arm64', 'darwin-arm64']) {
      const [os = '', arch = ''] = platform.split('-')
      for (const backend of availableBackends(os, arch)) {
        for (const archive of llamaDownload(backend, os, arch)?.archives ?? []) {
          expect(archive.sha256, archive.name).toMatch(/^[0-9a-f]{64}$/)
          expect(archive.sizeBytes, archive.name).toBeGreaterThan(1_000_000)
        }
      }
    }
  })
})

describe('what llama-server prints', () => {
  it('says its version and the graphics cards it can use', () => {
    expect(
      parseVersion('version: 1.1.1-dev (build 12977, commit 1579b0254)\nbuilt with ...'),
    ).toEqual({
      version: '1.1.1',
      build: 'b12977',
    })
    expect(parseVersion('nothing useful')).toBeNull()
    const devices = parseDevices(
      [
        'ggml_vulkan: Found 1 Vulkan devices:',
        'Available devices:',
        '  Vulkan0: NVIDIA GeForce RTX 4070 (12282 MiB, 11034 MiB free)',
        '  CUDA1: NVIDIA RTX A2000 (6144 MiB, 6000 MiB free)',
        '  MTL0: Apple M3 Max (38338 MiB, 38338 MiB free)',
        '  GPUOpenCL: Qualcomm(R) Adreno(TM) X1-85 GPU (15803 MiB, 14779 MiB free)',
        '  BLAS: Accelerate (0 MiB, 0 MiB free)',
      ].join('\n'),
    )
    expect(devices).toEqual([
      { name: 'NVIDIA GeForce RTX 4070', memoryBytes: 12282 * 1024 * 1024 },
      { name: 'NVIDIA RTX A2000', memoryBytes: 6144 * 1024 * 1024 },
      { name: 'Apple M3 Max', memoryBytes: 38338 * 1024 * 1024 },
      { name: 'Qualcomm(R) Adreno(TM) X1-85 GPU', memoryBytes: 15803 * 1024 * 1024 },
    ])
  })

  it('adds up the memory a model takes, apart from its context', () => {
    const memory = new LoadMemory()
    const log = [
      '0.00.202.385 I load_tensors:   CPU_Mapped model buffer size =   121.71 MiB',
      '0.00.202.386 I load_tensors:  CUDA0 model buffer size =   372.65 MiB',
      '0.00.203.586 I llama_context:        CPU  output buffer size =     0.58 MiB',
      '0.00.249.387 I llama_kv_cache:      CUDA0 KV buffer size =   896.00 MiB',
      '0.00.249.391 I llama_kv_cache: size =  896.00 MiB (  8192 cells,  28 layers,  1/1 seqs)',
      '0.00.255.389 I sched_reserve:      CUDA0 compute buffer size =    72.21 MiB',
      '0.00.255.391 I sched_reserve:        CPU compute buffer size =    16.02 MiB',
    ]
    expect(log.map((line) => memory.read(line))).toEqual([
      true,
      true,
      true,
      true,
      false,
      true,
      true,
    ])
    const mib = 1024 * 1024
    expect(memory.withoutContextBytes).toBe(
      Math.round(121.71 * mib) +
        Math.round(372.65 * mib) +
        Math.round(0.58 * mib) +
        Math.round(72.21 * mib) +
        Math.round(16.02 * mib),
    )
    expect(memory.totalBytes).toBe((memory.withoutContextBytes ?? 0) + 896 * mib)
    expect(memory.bytesPerToken(8192)).toBe(Math.round((896 * mib) / 8192))
    expect(new LoadMemory().totalBytes).toBeNull()
  })

  it('marks its errors', () => {
    const line =
      "0.00.049.095 E gguf_init_from_file: failed to open GGUF file '/x.gguf' (No such file)"
    expect(isErrorLine(line)).toBe(true)
    expect(isErrorLine('0.00.049.095 I srv  load_model: loading')).toBe(false)
    expect(errorText(line)).toBe("failed to open GGUF file '/x.gguf' (No such file)")
    expect(errorText('0.03.006.858 E srv  server_run_i: exiting due to HTTP server error')).toBe(
      'exiting due to HTTP server error',
    )
  })
})

describe('the llama-server command line', () => {
  const api = { baseUrl: '', modelId: 'qwen', port: 8080, usingFallbackPort: false }
  const thinking = modelInfo({
    path: '/m/model.gguf',
    format: 'gguf',
    capabilities: { reasoning: { canDisable: true, efforts: [] }, tools: false, vision: true },
    projectorPath: '/m/mmproj-F16.gguf',
  })

  it('sets the defaults other apps get, and the context to set aside', () => {
    const args = llamaArguments(
      { model: thinking, adapter: null },
      generationParams({
        contextLength: 16_384,
        replyLength: 4096,
        thinkingLimit: 1024,
        reasoning: { enabled: true, effort: null },
      }),
      52_311,
      api.modelId,
    )
    const value = (flag: string) => args[args.indexOf(flag) + 1]
    expect(value('--model')).toBe('/m/model.gguf')
    expect(value('--port')).toBe('52311')
    expect(value('--host')).toBe('127.0.0.1')
    expect(value('--ctx-size')).toBe('16384')
    expect(value('--parallel')).toBe('1')
    expect(value('--n-predict')).toBe('4096')
    // The front keeps the default thinking limit, so a request can turn it off.
    expect(args).not.toContain('--reasoning-budget')
    expect(value('--mmproj')).toBe('/m/mmproj-F16.gguf')
    expect(JSON.parse(value('--chat-template-kwargs') ?? '')).toEqual({ enable_thinking: true })
    expect(args).not.toContain('--lora')
    expect(args).not.toContain('--api-key')
    expect(args).not.toContain('--ubatch-size')
  })

  it('reduces temporary buffers without changing the context, projector or precision', () => {
    const params = generationParams()
    const target = { model: thinking, adapter: null }
    const normal = llamaArguments(target, params, 1234, 'test')
    const compact = llamaArguments({ ...target, compactMemory: true }, params, 1234, 'test')
    const index = compact.indexOf('--ubatch-size')
    expect(index).toBeGreaterThan(0)
    expect(compact.splice(index, 2)).toEqual(['--ubatch-size', '128'])
    expect(compact).toEqual(normal)
  })

  it('adds an adapter', () => {
    const adapter = {
      path: '/a/style.gguf',
      name: 'style',
      kind: 'lora',
      rank: null,
      targetCount: 4,
      sizeBytes: 10,
      issues: [],
    }
    const args = llamaArguments(
      { model: modelInfo({ path: '/m/plain.gguf', format: 'gguf' }), adapter },
      generationParams(),
      1,
      'plain',
    )
    expect(args).not.toContain('--mmproj')
    expect(args[args.indexOf('--lora') + 1]).toBe('/a/style.gguf')
  })
})

describe('the environment llama-server starts with', () => {
  it('leaves out llama.cpp settings, and points its settings folder at an empty one', () => {
    const windows = engineEnvironment(
      'C:\\Data\\engine\\llama\\settings',
      {
        PATH: 'C:\\Windows',
        APPDATA: 'C:\\Users\\me\\AppData\\Roaming',
        LLAMA_ARG_N_GPU_LAYERS: '0',
        GGML_VK_VISIBLE_DEVICES: '1',
      },
      'win32',
    )
    expect(windows).toEqual({
      PATH: 'C:\\Windows',
      APPDATA: 'C:\\Data\\engine\\llama\\settings',
      GGML_OPENCL_KERNEL_CACHE_DIR: join('C:\\Data\\engine\\llama\\settings', 'opencl'),
      CUDA_CACHE_PATH: join('C:\\Users\\me\\AppData\\Roaming', 'NVIDIA', 'ComputeCache'),
    })
    expect(
      engineEnvironment('/data/settings', { HOME: '/Users/me', LLAMA_CACHE: '/x' }, 'darwin'),
    ).toEqual({
      HOME: '/Users/me',
      XDG_CONFIG_HOME: '/data/settings',
    })
  })
})

describe('trimming a conversation', () => {
  const turn = (role: string, content: string) => ({ role, content })

  it('drops the oldest turn, keeping system messages and the last message', () => {
    const chat = [
      turn('system', 'Be brief.'),
      turn('user', 'one'),
      turn('assistant', 'reply one'),
      turn('user', 'two'),
      turn('assistant', 'reply two'),
      turn('user', 'three'),
    ]
    expect(withoutOldestTurn(chat)).toEqual([chat[0], chat[3], chat[4], chat[5]])
    expect(withoutOldestTurn([turn('system', 'x'), turn('user', 'only')])).toBeNull()
    // A reply being continued stays, with the question it answers.
    expect(withoutOldestTurn([turn('user', 'q'), turn('assistant', 'partial')])).toEqual([
      turn('assistant', 'partial'),
    ])
  })
})

describe('streamed replies', () => {
  const progress =
    'data: {"choices":[{"delta":{"role":"assistant","content":null}}],"prompt_progress":{"total":4096,"cache":0,"processed":512,"time_ms":90}}'

  it('turns llama.cpp’s reading progress into the comments the app reads', () => {
    expect(rewriteEvent(progress, false)).toBe(': keepalive 512/4096\n\n')
    expect(rewriteEvent(progress, true)).toBe(`: keepalive 512/4096\n\n${progress}\n\n`)
    const delta = 'data: {"choices":[{"delta":{"content":"Hi"}}]}'
    expect(rewriteEvent(delta, false)).toBe(`${delta}\n\n`)
    expect(rewriteEvent('data: [DONE]', false)).toBe('data: [DONE]\n\n')
  })
})

describe('the API in front of llama-server', () => {
  const servers: Server[] = []
  const fronts: LlamaFront[] = []
  afterEach(async () => {
    await Promise.all(fronts.splice(0).map((front) => front.close()))
    for (const server of servers.splice(0)) server.close()
  })

  /**
   * A stand-in for llama-server: counts each word of a chat as a token, and
   * streams a reply in llama.cpp's format.
   */
  async function standIn(options: { exceed?: boolean; thinkingBudget?: number } = {}) {
    const requests: { path: string; body: Record<string, unknown>; key: string | undefined }[] = []
    let closed = false
    const server = createServer(async (request, response) => {
      const body = JSON.parse((await readBody(request)) || '{}') as Record<string, unknown>
      const path = request.url ?? ''
      requests.push({ path, body, key: request.headers.authorization })
      if (path === '/v1/chat/completions/input_tokens') {
        const messages = body.messages as { content: string }[]
        const words = messages.flatMap((message) => message.content.split(/\s+/).filter(Boolean))
        response.end(
          JSON.stringify({ input_tokens: words.length, object: 'response.input_tokens' }),
        )
      } else if (options.exceed) {
        response.writeHead(400, { 'content-type': 'application/json' })
        response.end(
          JSON.stringify({
            error: {
              type: 'exceed_context_size_error',
              message: 'too long',
              n_prompt_tokens: 9009,
              n_ctx: 8192,
            },
          }),
        )
      } else if (body.stream) {
        response.writeHead(200, { 'content-type': 'text/event-stream' })
        response.write(`${progressEvent(0)}\n\n${progressEvent(18)}\n\n`)
        response.write('data: {"choices":[{"delta":{"reasoning_content":"Hmm"}}]}\n\n')
        // Held open until the client goes away, as a long reply would be.
        const messages = body.messages as { content: string }[]
        if (messages.at(-1)?.content === 'hold') {
          response.on('close', () => {
            closed = true
          })
          return
        }
        response.end(
          'data: {"choices":[{"delta":{"content":"Hi"},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n',
        )
      } else {
        response.end(JSON.stringify({ choices: [{ message: { content: 'Hi' } }] }))
      }
    })
    servers.push(server)
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
    const upstream = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
    const front = new LlamaFront({
      upstream,
      apiKey: 'secret',
      modelId: 'Qwen3-0.6B',
      acceptsImages: false,
      contextSize: 64,
      replyLength: 16,
      thinkingBudget: options.thinkingBudget ?? 0,
    })
    fronts.push(front)
    const port = await front.listen(0)
    return { requests, url: `http://127.0.0.1:${port}`, wasClosed: () => closed }
  }

  const post = (url: string, body: unknown) =>
    fetch(`${url}/v1/chat/completions`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })

  it('serves one model, under the app’s name for it', async () => {
    const { url } = await standIn()
    expect(await (await fetch(`${url}/health`)).json()).toEqual({ status: 'ok' })
    const models = (await (await fetch(`${url}/v1/models`)).json()) as { data: { id: string }[] }
    expect(models.data.map((model) => model.id)).toEqual(['Qwen3-0.6B'])
    expect(models.data[0]).toMatchObject({
      owned_by: 'monstarx-studio',
      capabilities: { vision: false },
    })
    expect((await fetch(`${url}/slots`)).status).toBe(404)
    // Pages that call the local API from a browser can read its answers, as with MLX.
    expect((await fetch(`${url}/health`)).headers.get('access-control-allow-origin')).toBe('*')
  })

  it('gives a request without a thinking limit the one the model loaded with', async () => {
    const { url, requests } = await standIn({ thinkingBudget: 512 })
    await post(url, { messages: [{ role: 'user', content: 'hi' }] })
    const sent = requests.find((request) => request.path === '/v1/chat/completions')
    expect(sent?.body.thinking_budget_tokens).toBe(512)
  })

  it('turns the app’s extensions into llama.cpp’s fields', async () => {
    const { url, requests } = await standIn()
    const reply = await post(url, {
      model: 'anything',
      messages: [{ role: 'user', content: 'hello there' }],
      max_tokens: 8,
      thinking_budget: 32,
      context_length: 1000,
      continue_last_message: true,
      chat_template_kwargs: { enable_thinking: true },
    })
    expect(reply.status).toBe(200)
    const sent = requests.find((request) => request.path === '/v1/chat/completions')
    expect(sent?.key).toBe('Bearer secret')
    expect(sent?.body).toMatchObject({
      model: 'Qwen3-0.6B',
      thinking_budget_tokens: 32,
      reasoning_budget_message: THINKING_LIMIT_NOTE,
      chat_template_kwargs: { enable_thinking: true },
      max_tokens: 8,
    })
    expect(sent?.body).not.toHaveProperty('context_length')
    expect(sent?.body).not.toHaveProperty('thinking_budget')
    expect(sent?.body).not.toHaveProperty('continue_last_message')

    // No limit: llama.cpp reads 0 as "stop thinking now", so nothing is sent.
    await post(url, { messages: [{ role: 'user', content: 'hi' }], thinking_budget: 0 })
    const unlimited = requests.filter((request) => request.path === '/v1/chat/completions').at(-1)
    expect(unlimited?.body).not.toHaveProperty('thinking_budget_tokens')
    expect(unlimited?.body).not.toHaveProperty('reasoning_budget_message')
    // Without its own length, a reply gets the default and never more than the context holds.
    expect(unlimited?.body.max_tokens).toBe(16)
  })

  it('leaves out the oldest turns that no longer fit, and caps the reply', async () => {
    const { url, requests } = await standIn()
    const words = (count: number) => Array.from({ length: count }, () => 'word').join(' ')
    await post(url, {
      messages: [
        { role: 'system', content: 'Be brief.' },
        { role: 'user', content: words(30) },
        { role: 'assistant', content: words(10) },
        { role: 'user', content: words(10) },
      ],
      max_tokens: 40,
      context_length: 48,
    })
    const sent = requests.find((request) => request.path === '/v1/chat/completions')
    const messages = sent?.body.messages as { role: string }[]
    expect(messages.map((message) => message.role)).toEqual(['system', 'user'])
    // 48 tokens, 12 of them the prompt: the reply gets the other 36.
    expect(sent?.body.max_tokens).toBe(36)
  })

  it('refuses rather than leaves out turns, when asked to keep them all', async () => {
    const { url, requests } = await standIn()
    const ask = (length: number) =>
      post(url, {
        messages: [
          { role: 'user', content: Array.from({ length }, () => 'word').join(' ') },
          { role: 'assistant', content: 'Yes.' },
          { role: 'user', content: 'Go on.' },
        ],
        keep_all_turns: true,
      })
    expect((await ask(30)).status).toBe(200)
    const sent = requests.find((request) => request.path === '/v1/chat/completions')
    expect(sent?.body.messages).toHaveLength(3)
    expect(sent?.body).not.toHaveProperty('keep_all_turns')
    const refused = await ask(55)
    expect(refused.status).toBe(400)
    expect(await refused.text()).toContain('needs 74 tokens but the context limit is 64')
  })

  it('refuses a message that could never fit, in the words the app recognises', async () => {
    const { url, requests } = await standIn()
    const reply = await post(url, {
      messages: [{ role: 'user', content: Array.from({ length: 70 }, () => 'word').join(' ') }],
    })
    expect(reply.status).toBe(400)
    const body = (await reply.json()) as { error: { message: string } }
    expect(body.error.message).toBe(
      'This conversation needs 70 tokens but the context limit is 64. Start a new chat, shorten the message or raise the context limit.',
    )
    expect(requests.some((request) => request.path === '/v1/chat/completions')).toBe(false)
  })

  it('passes on llama.cpp’s own refusal in the same words', async () => {
    const { url } = await standIn({ exceed: true })
    const reply = await post(url, { messages: [{ role: 'user', content: 'hi' }] })
    expect(reply.status).toBe(400)
    const body = (await reply.json()) as { error: { message: string } }
    expect(body.error.message).toContain('needs 9,009 tokens but the context limit is 8,192')
  })

  it('streams the reply with reading progress as comments', async () => {
    const { url, requests } = await standIn()
    const reply = await post(url, { messages: [{ role: 'user', content: 'hi' }], stream: true })
    const text = await reply.text()
    expect(text).toContain(': keepalive 0/18\n\n')
    expect(text).toContain(': keepalive 18/18\n\n')
    expect(text).not.toContain('prompt_progress')
    expect(text).toContain('"reasoning_content":"Hmm"')
    expect(text.trimEnd().endsWith('data: [DONE]')).toBe(true)
    const sent = requests.find((request) => request.path === '/v1/chat/completions')
    expect(sent?.body.return_progress).toBe(true)
  })

  it('stops llama.cpp writing when the client stops reading', async () => {
    const { url, wasClosed } = await standIn()
    const controller = new AbortController()
    const reply = await fetch(`${url}/v1/chat/completions`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ messages: [{ role: 'user', content: 'hold' }], stream: true }),
      signal: controller.signal,
    })
    const reader = reply.body?.getReader()
    await reader?.read()
    controller.abort()
    await expect.poll(wasClosed, { timeout: 5000 }).toBe(true)
  })
})

function progressEvent(processed: number): string {
  return `data: {"choices":[{"delta":{"role":"assistant","content":null}}],"prompt_progress":{"total":18,"cache":0,"processed":${processed},"time_ms":1}}`
}

async function readBody(request: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = []
  for await (const chunk of request) chunks.push(chunk as Buffer)
  return Buffer.concat(chunks).toString('utf8')
}
