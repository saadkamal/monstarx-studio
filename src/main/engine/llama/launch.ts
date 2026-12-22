/**
 * Runs llama-server for one model, and the app's API in front of it.
 *
 * llama-server listens on a private port with a random key, which it reads
 * from its environment so the key never shows in a list of processes. Once it
 * has loaded the model, the front (front.ts) opens the app's API on the port
 * the app chose, and the launcher reports the model as loaded, with the
 * memory llama.cpp set aside for it.
 */

import { spawn } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { templateArguments, thinkingBudget } from '@shared/reasoning'
import type { GenerationParams, LlamaBackend, LoadTarget } from '@shared/types'
import { asNumber, asRecord } from '../../files'
import {
  type EngineLauncher,
  type EngineProcess,
  type LaunchContext,
  watchProcess,
} from '../launch'
import { choosePort, LOCAL_HOST } from '../ports'
import { LlamaFront } from './front'
import { LoadMemory } from './log'

export interface LlamaRuntime {
  /** The `llama-server` executable. */
  serverPath: string
  backend: LlamaBackend
  /** An empty folder that stands in for llama.cpp's own settings folder. */
  settingsFolder: string
  /**
   * Keep the model off the graphics card: the processor alone runs it, as
   * Settings can ask of a graphics build that ships with the app.
   */
  processorOnly?: boolean
}

/** How often the launcher asks llama-server whether the model has loaded. */
const HEALTH_INTERVAL_MS = 200

export class LlamaLauncher implements EngineLauncher {
  constructor(private readonly runtime: LlamaRuntime) {}

  launch(context: LaunchContext): EngineProcess {
    const run = new LlamaRun(this.runtime, context)
    void run.start()
    return run
  }
}

/** One llama-server process and the front that serves its API. */
class LlamaRun implements EngineProcess {
  private stopped = false
  private process: EngineProcess | null = null
  private front: LlamaFront | null = null

  constructor(
    private readonly runtime: LlamaRuntime,
    private readonly context: LaunchContext,
  ) {}

  async start(): Promise<void> {
    const { context } = this
    const startedAt = performance.now()
    let port: number
    try {
      // Any free port: only the front talks to llama-server.
      port = (await choosePort(0)).port
    } catch (error) {
      context.onExit(error instanceof Error ? error.message : String(error))
      return
    }
    if (this.stopped) return

    const apiKey = randomBytes(24).toString('base64url')
    await mkdir(this.runtime.settingsFolder, { recursive: true }).catch(() => {})
    const args = llamaArguments(context.target, context.params, port, context.api.modelId)
    if (this.runtime.processorOnly) args.push('--device', 'none')
    context.onLine(`$ ${[this.runtime.serverPath, ...args].map(quoted).join(' ')}`)
    const child = spawn(this.runtime.serverPath, args, {
      env: { ...engineEnvironment(this.runtime.settingsFolder), LLAMA_API_KEY: apiKey },
      // llama.cpp loads its GPU backends from its own folder, and from the
      // working folder too.
      cwd: dirname(this.runtime.serverPath),
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    })
    const memory = new LoadMemory()
    this.process = watchProcess(
      child,
      {
        onExit: (reason) => {
          void this.front?.close()
          context.onExit(reason)
        },
      },
      (line) => {
        memory.read(line)
        context.onLine(line)
      },
      'llama-server',
    )

    const upstream = `http://${LOCAL_HOST}:${port}`
    if (!(await this.waitUntilLoaded(upstream, apiKey))) return
    const props = asRecord(await getJson(`${upstream}/props`, apiKey))
    const settings = asRecord(props.default_generation_settings)
    const contextSize = asNumber(settings.n_ctx) ?? context.params.contextLength
    const acceptsImages = asRecord(props.modalities).vision === true
    if (this.stopped) return

    const front = new LlamaFront({
      upstream,
      apiKey,
      modelId: context.api.modelId,
      acceptsImages,
      contextSize,
      replyLength: context.params.replyLength,
      thinkingBudget: thinkingBudget(context.target.model.capabilities.reasoning, context.params),
    })
    try {
      await front.listen(context.api.port)
    } catch {
      // Another app took the port after the app chose it.
      context.onEvent({ event: 'port_in_use' })
      child.kill('SIGKILL')
      return
    }
    this.front = front
    if (this.stopped) {
      await front.close()
      return
    }
    context.onEvent({
      event: 'loaded',
      seconds: (performance.now() - startedAt) / 1000,
      memoryBytes: memory.withoutContextBytes,
      contextBytesPerToken: memory.bytesPerToken(contextSize),
      acceptsImages,
      contextSize,
    })
    const total = memory.totalBytes
    if (total !== null) context.onEvent({ event: 'memory', bytes: total })
  }

  async stop(): Promise<void> {
    this.stopped = true
    await this.front?.close()
    await this.process?.stop()
  }

  kill(): void {
    this.stopped = true
    void this.front?.close()
    this.process?.kill()
  }

  /** Waits for llama-server to answer as ready; false when it stopped first. */
  private async waitUntilLoaded(upstream: string, apiKey: string): Promise<boolean> {
    while (!this.stopped) {
      try {
        const response = await fetch(`${upstream}/health`, {
          headers: { authorization: `Bearer ${apiKey}` },
        })
        if (response.ok) return true
      } catch {
        // Not listening yet, or it has exited, which onExit reports.
      }
      await sleep(HEALTH_INTERVAL_MS)
    }
    return false
  }
}

/**
 * llama-server's command line. The settings given here are the defaults for
 * other apps that use the API without their own; the app's chats send theirs
 * with every request. The context is the exception: llama.cpp sets it aside
 * while loading, so it can only change with a reload. The thinking limit's
 * default is kept by the front (front.ts).
 */
export function llamaArguments(
  target: LoadTarget,
  params: GenerationParams,
  port: number,
  modelId: string,
): string[] {
  const { reasoning } = target.model.capabilities
  const args = [
    '--model',
    target.model.path,
    '--host',
    LOCAL_HOST,
    '--port',
    String(port),
    '--alias',
    modelId,
    '--ctx-size',
    String(params.contextLength),
    // One conversation at a time, with the whole context, as the MLX engine.
    '--parallel',
    '1',
    // The app is the interface; llama.cpp's own chat page is not needed.
    '--no-ui',
    // No cache of other conversations in memory, so what the model takes stays
    // what the app shows. A conversation that comes back is read again.
    '--cache-ram',
    '0',
    // At verbosity 4 llama.cpp logs every buffer it allocates, which is how
    // the app learns the memory a model takes.
    '--log-verbosity',
    '4',
    '--log-colors',
    'off',
    '--n-predict',
    String(params.replyLength),
    '--temp',
    String(params.temperature),
    '--top-p',
    String(params.topP),
    '--chat-template-kwargs',
    JSON.stringify(templateArguments(reasoning, params.reasoning)),
  ]
  // Reduce the physical compute buffers without truncating the logical
  // prompt batch, shortening context or requiring a quantized KV cache.
  if (target.compactMemory) args.push('--ubatch-size', '128')
  if (target.model.projectorPath) args.push('--mmproj', target.model.projectorPath)
  if (target.adapter) args.push('--lora', target.adapter.path)
  return args
}

/**
 * The environment llama-server starts with: the app's own, without the
 * `LLAMA_*` and `GGML_*` variables a developer may have set, which llama.cpp
 * reads as settings. Its settings folder is an empty one, so a config.ini
 * kept for another copy of llama.cpp changes nothing here either. The OpenCL
 * build keeps its compiled GPU code there too. NVIDIA's cache of it stays where
 * it was.
 */
export function engineEnvironment(
  settingsFolder: string,
  environment: NodeJS.ProcessEnv = process.env,
  platform: string = process.platform,
): NodeJS.ProcessEnv {
  const kept = Object.fromEntries(
    Object.entries(environment).filter(([name]) => !/^(LLAMA|GGML)_/i.test(name)),
  )
  if (platform === 'win32') {
    const appData = environment.APPDATA
    return {
      ...kept,
      APPDATA: settingsFolder,
      GGML_OPENCL_KERNEL_CACHE_DIR: join(settingsFolder, 'opencl'),
      ...(appData && !environment.CUDA_CACHE_PATH
        ? { CUDA_CACHE_PATH: join(appData, 'NVIDIA', 'ComputeCache') }
        : {}),
    }
  }
  return { ...kept, XDG_CONFIG_HOME: settingsFolder }
}

/** An argument as a shell would need it, for the log. */
function quoted(arg: string): string {
  return /[\s"]/.test(arg) ? JSON.stringify(arg) : arg
}

async function getJson(url: string, apiKey: string): Promise<unknown> {
  try {
    const response = await fetch(url, { headers: { authorization: `Bearer ${apiKey}` } })
    return response.ok ? await response.json() : null
  } catch {
    return null
  }
}
