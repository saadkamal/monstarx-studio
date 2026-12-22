/**
 * Starting an engine process for one model. The engine manager runs the
 * lifecycle (loading, ready, failed, unloading) the same way for every
 * engine; a launcher knows how to start its own kind and what it prints:
 *
 * - `MlxLauncher` runs `mlx_server.py` in the engine's Python environment.
 *   It serves the API itself and reports what happens as `@@mxs` events.
 * - `LlamaLauncher` (llama/launch.ts) runs llama-server on a private port,
 *   puts the app's API in front of it, and reads its log for the same events.
 */

import { type ChildProcess, spawn } from 'node:child_process'
import { templateArguments, thinkingBudget } from '@shared/reasoning'
import type { GenerationParams, LoadTarget, LocalApi } from '@shared/types'
import { type EngineEvent, isEngineEventLine, parseEngineEvent } from './events'
import { createLineSplitter } from './lines'
import { LOCAL_HOST } from './ports'

export interface LaunchContext {
  target: LoadTarget
  params: GenerationParams
  /** Where the app's API for the model is served. */
  api: LocalApi
  /** A line of the engine's log. */
  onLine: (line: string) => void
  /** Something the engine reports: loaded, failed, the memory it takes. */
  onEvent: (event: EngineEvent) => void
  /** The engine has gone; `reason` says why when it never started. */
  onExit: (reason: string | null) => void
}

/** One running engine, serving one model. */
export interface EngineProcess {
  /** Stops it, and resolves once it is gone and its memory is free. */
  stop(): Promise<void>
  /** Ends it at once, for app shutdown, where nothing can be awaited. */
  kill(): void
}

export interface EngineLauncher {
  launch(context: LaunchContext): EngineProcess
}

/** How long a process gets to exit after being asked, before it is killed. */
const STOP_GRACE_MS = 3000

/** Runs `mlx_server.py` with the Python interpreter of an MLX engine environment. */
export class MlxLauncher implements EngineLauncher {
  constructor(
    private readonly pythonPath: string,
    private readonly serverScript: string,
    private readonly saverCache: string,
  ) {}

  launch(context: LaunchContext): EngineProcess {
    const args = serverArguments(
      this.serverScript,
      context.target,
      context.params,
      context.api,
      this.saverCache,
    )
    context.onLine(`$ ${this.pythonPath} ${args.join(' ')}`)
    const child = spawn(this.pythonPath, args, {
      // The engine exits when stdin closes, so it cannot outlive the app.
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
      ...(context.target.memorySaverGB
        ? // The CPU and GPU take turns in every layer, and this makes that quicker.
          { env: { ...process.env, MLX_METAL_FAST_SYNCH: '1', HF_HUB_DISABLE_TELEMETRY: '1' } }
        : {}),
    })
    return watchProcess(
      child,
      context,
      (line) => {
        const event = parseEngineEvent(line)
        if (event) context.onEvent(event)
        else if (!isEngineEventLine(line)) context.onLine(line)
      },
      'Python',
    )
  }
}

/**
 * Reads a child process's output a line at a time, reports its exit, and
 * gives the means to stop it. `name` says what could not be started.
 */
export function watchProcess(
  child: ChildProcess,
  context: Pick<LaunchContext, 'onExit'>,
  onLine: (line: string) => void,
  name: string,
): EngineProcess {
  let stopping = false
  const stdout = createLineSplitter(onLine)
  const stderr = createLineSplitter(onLine)
  child.stdout?.setEncoding('utf8').on('data', (chunk: string) => stdout.push(chunk))
  child.stderr?.setEncoding('utf8').on('data', (chunk: string) => stderr.push(chunk))
  let reported = false
  const gone = (reason: string | null) => {
    if (reported) return
    reported = true
    stdout.flush()
    stderr.flush()
    if (!stopping) context.onExit(reason)
  }
  child.once('error', (error) => gone(`${name} could not be started: ${error.message}`))
  child.once('exit', () => gone(null))
  return {
    stop: () => {
      stopping = true
      return terminate(child)
    },
    kill: () => {
      stopping = true
      child.kill('SIGKILL')
    },
  }
}

export function serverArguments(
  serverScript: string,
  target: LoadTarget,
  params: GenerationParams,
  api: LocalApi,
  saverCache?: string,
): string[] {
  const templateArgs = templateArguments(target.model.capabilities.reasoning, params.reasoning)
  const args = [
    // -I ignores the user's Python settings, -u streams output as it is printed,
    // and faulthandler prints a traceback if the engine crashes natively.
    '-I',
    '-u',
    '-X',
    'faulthandler',
    serverScript,
    '--model',
    target.model.path,
    '--host',
    LOCAL_HOST,
    '--port',
    String(api.port),
    '--model-id',
    api.modelId,
    '--watch-parent',
    // Defaults for other apps that call the API without their own settings.
    '--context-length',
    String(params.contextLength),
    '--max-tokens',
    String(params.replyLength),
    '--thinking-budget',
    String(thinkingBudget(target.model.capabilities.reasoning, params)),
    '--temp',
    String(params.temperature),
    '--top-p',
    String(params.topP),
    '--chat-template-args',
    JSON.stringify(templateArgs),
  ]
  if (target.memorySaverGB) {
    const { memorySaverPresets } = target.model
    if (!memorySaverPresets?.includes(target.memorySaverGB) || target.adapter || !saverCache) {
      throw new Error('Memory Saver requires a compatible local model without an adapter.')
    }
    args.push(
      '--memory-saver-gb',
      String(target.memorySaverGB),
      '--memory-saver-cache',
      saverCache,
      '--prompt-cache-size',
      '0',
    )
  } else if (target.compactMemory) {
    // Bound prompt work and discard past conversations' KV caches. The
    // current request still has its full context, including image tokens.
    args.push(
      '--compact-memory',
      '--prefill-step-size',
      '256',
      '--prompt-cache-size',
      '0',
      '--prompt-concurrency',
      '1',
      '--decode-concurrency',
      '1',
    )
  }
  if (target.adapter) args.push('--adapter-path', target.adapter.path)
  return args
}

export async function terminate(child: ChildProcess): Promise<void> {
  if (child.exitCode !== null || child.signalCode !== null) return
  const exited = new Promise<void>((resolve) => child.once('exit', () => resolve()))
  child.kill()
  const killTimer = setTimeout(() => child.kill('SIGKILL'), STOP_GRACE_MS)
  await exited
  clearTimeout(killTimer)
}
