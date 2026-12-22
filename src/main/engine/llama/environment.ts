/**
 * llama.cpp on this computer: the pinned build for its graphics card,
 * downloaded into the app's data folder, checked, and described for model
 * inspection.
 *
 * The build is chosen from the graphics cards the system reports (see
 * backend.ts), or from Settings. After unpacking, `llama-server
 * --list-devices` says which cards the build can use. A graphics build that
 * finds none, such as CUDA with a driver too old for it, gives way to the next
 * one, down to the processor build, which runs everywhere.
 *
 * A store build may not download programs, so it ships one build inside the
 * app: Vulkan on Windows, Metal on a Mac. Setup then only checks it. A graphics
 * build also runs on the processor when there is no card, or when Settings
 * ask for the processor alone.
 */

import { copyFile, mkdir, readdir, rename, rm } from 'node:fs/promises'
import { totalmem } from 'node:os'
import { dirname, join } from 'node:path'
import { t } from '@shared/i18n'
import type {
  AppError,
  BackendChoice,
  EnvironmentState,
  GpuDevice,
  LlamaBackend,
  ModelFormat,
} from '@shared/types'
import { asNumber, asRecord, findFile, pathExists, readJsonFile, writeJsonFile } from '../../files'
import type { Host } from '../../models/inspect'
import { downloadFile, extract } from '../download'
import type { EngineLauncher } from '../launch'
import type { EngineSource } from '../manager'
import { CommandError } from '../run'
import supported from './architectures.json'
import { chooseBackends, type GraphicsCard } from './backend'
import {
  archiveUrl,
  availableBackends,
  LLAMA_BUILD,
  type LlamaDownload,
  llamaDownload,
} from './build'
import { LlamaLauncher } from './launch'
import { type LlamaProbe, probeLlama } from './probe'

export interface LlamaEnvironmentOptions {
  /** Folder that holds the engines the app installs; llama.cpp goes in `llama` inside it. */
  rootDir: string
  /** The build Settings ask for. */
  choice: () => BackendChoice
  /** The graphics cards the system reports, to choose a build by. */
  graphicsCards: () => Promise<GraphicsCard[]>
  onState: (state: EnvironmentState) => void
  /** Downloads archives; replaced in tests. */
  download?: typeof downloadFile
  /** The computer to install for; tests install another's. */
  platform?: string
  arch?: string
  /** The first wait before a download is tried again; each later wait doubles. */
  retryDelayMs?: number
  /** The build that ships inside the app, in a store build: its `llama-server`, and what it runs on. */
  bundled?: { serverPath: string; backend: LlamaBackend } | null
  /**
   * A folder of libraries llama.cpp needs beside it that its builds do not
   * include: on Windows, Microsoft's C++ runtime, which a new Windows may
   * not have. The app ships them; see scripts/vc-runtime.mjs.
   */
  libraries?: string | null
}

interface Installed {
  /** The download it came from, which names its folder. */
  id: string
  backend: LlamaBackend
  serverPath: string
  probe: LlamaProbe
}

const MARKER = 'installed.json'
const GGUF: ReadonlySet<ModelFormat> = new Set(['gguf'])
const ARCHITECTURES: ReadonlySet<string> = new Set(supported.architectures)
/** Beside a graphics card, the share of system memory a model can also spill into. */
const SPILL_SHARE = 0.6
/** Without one, the share of system memory a model can use. */
const SYSTEM_SHARE = 0.7
/** A download that fails is tried this many times in all, waiting longer each time. */
const DOWNLOAD_ATTEMPTS = 3
const RETRY_DELAY_MS = 2000

export class LlamaEnvironment implements EngineSource {
  readonly installOnDemand = false
  private state: EnvironmentState = { phase: 'missing' }
  private installed: Installed | null = null
  private installing: Promise<void> | null = null
  private installListener: ((state: EnvironmentState) => void) | null = null

  constructor(private readonly options: LlamaEnvironmentOptions) {}

  getState(): EnvironmentState {
    return this.state
  }

  launcher(): EngineLauncher | null {
    const installed = this.installed
    return installed
      ? new LlamaLauncher({
          serverPath: installed.serverPath,
          backend: installed.backend,
          settingsFolder: join(this.folder, 'settings'),
          // A shipped graphics build set to the processor, or with no card to use.
          processorOnly: this.options.bundled != null && installed.backend === 'cpu',
        })
      : null
  }

  /** The builds Settings can choose between, best first. */
  backends(): LlamaBackend[] {
    const { bundled } = this.options
    if (bundled) return bundled.backend === 'cpu' ? ['cpu'] : [bundled.backend, 'cpu']
    return availableBackends(this.target.platform, this.target.arch)
  }

  /** What model inspection needs to know: GGUF, the architectures this build runs, and memory. */
  host(): Host {
    const base = { formats: GGUF, supportedArchitectures: ARCHITECTURES, imageArchitectures: null }
    const installed = this.installed
    if (!installed) return { ...base, memoryLimitBytes: null }
    const gpuBytes = installed.probe.devices.reduce(
      (total, device) => total + (device.memoryBytes ?? 0),
      0,
    )
    // A Mac's GPU shares its memory with the system: there is nothing to spill into.
    if (installed.backend === 'metal') return { ...base, memoryLimitBytes: gpuBytes || null }
    const systemBytes = Math.round(totalmem() * SYSTEM_SHARE)
    if (gpuBytes > 0) {
      // The graphics chip of an ARM PC works in system memory. So what does not
      // fit on it goes to the same memory, and both together get one share.
      if (this.target.arch === 'arm64') {
        const memoryLimitBytes = Math.min(gpuBytes, systemBytes)
        return { ...base, memoryLimitBytes, memorySpillBytes: systemBytes - memoryLimitBytes }
      }
      return {
        ...base,
        memoryLimitBytes: gpuBytes,
        memorySpillBytes: Math.round(totalmem() * SPILL_SHARE),
      }
    }
    return {
      ...base,
      memoryLimitBytes: systemBytes,
      memoryIsSystem: true,
    }
  }

  /**
   * Finds the installed build. One from an earlier version of the app, or from
   * its version for another processor, is replaced at once, without asking again.
   */
  async detect(): Promise<void> {
    if (this.installing) return
    this.installed = null
    const marker = await readMarker(this.folder)
    const { bundled } = this.options
    if (bundled) {
      // Checked before, at this version: ready at once.
      if (marker?.id === bundledId(bundled.backend) && marker.serverPath === bundled.serverPath) {
        this.setReady(this.withChoice(marker))
        return
      }
      this.setState({ phase: 'missing' })
      void this.install()
      return
    }
    const { platform, arch } = this.target
    const pinned = marker && llamaDownload(marker.backend, platform, arch)
    if (marker && marker.id === pinned?.id && (await pathExists(marker.serverPath))) {
      this.setReady(marker)
      return
    }
    this.setState({ phase: 'missing' })
    if (marker) void this.install()
  }

  /**
   * Installs the build for this computer from scratch. A second call while
   * one runs waits for it; `onState` also sees the steps of the install it joins.
   */
  install(onState?: (state: EnvironmentState) => void): Promise<void> {
    if (onState) this.installListener = onState
    this.installing ??= this.runInstall().finally(() => {
      this.installing = null
      this.installListener = null
    })
    return this.installing
  }

  private get folder(): string {
    return join(this.options.rootDir, 'llama')
  }

  private get target(): { platform: string; arch: string } {
    return {
      platform: this.options.platform ?? process.platform,
      arch: this.options.arch ?? process.arch,
    }
  }

  private async runInstall(): Promise<void> {
    if (this.options.bundled) {
      await this.checkBundled(this.options.bundled)
      return
    }
    this.setState({ phase: 'installing', step: 'engine', detail: null })
    let failure: unknown = null
    try {
      const { platform, arch } = this.target
      const cards = await this.options.graphicsCards()
      for (const backend of chooseBackends(this.options.choice(), cards, platform, arch)) {
        const download = llamaDownload(backend, platform, arch)
        if (!download) continue
        try {
          const installed = await this.installBuild(download)
          if (installed) {
            await writeJsonFile(join(this.folder, MARKER), installed)
            await this.removeOthers(installed.id)
            this.setReady(installed)
            return
          }
          // A graphics build that found no card it can use: try the next one.
          failure = null
        } catch (error) {
          failure = error
          // Without a connection the next build would fail the same way.
          if (!(error instanceof CommandError)) break
        }
      }
    } catch (error) {
      failure = error
    }
    this.setState({
      phase: 'failed',
      error: describeFailure(failure),
    })
  }

  /**
   * Downloads, unpacks and checks one build. Returns null when it is a
   * graphics build that found no graphics card to use.
   */
  private async installBuild(download: LlamaDownload): Promise<Installed | null> {
    const target = join(this.folder, download.id)
    const partial = `${target}.partial`
    if (!(await pathExists(target))) {
      await rm(partial, { recursive: true, force: true })
      await mkdir(partial, { recursive: true })
      const total = download.archives.reduce((sum, archive) => sum + archive.sizeBytes, 0)
      let before = 0
      let shown = -1
      for (const archive of download.archives) {
        const file = join(this.folder, archive.name)
        await this.fetchArchive(archive.name, file, archive.sha256, (fraction) => {
          const percent = Math.floor(((before + fraction * archive.sizeBytes) / total) * 100)
          if (percent === shown) return
          shown = percent
          this.setState({ phase: 'installing', step: 'engine', detail: `${percent}%` })
        })
        try {
          await extract(file, partial)
        } finally {
          await rm(file, { force: true })
        }
        before += archive.sizeBytes
      }
      await rename(partial, target)
    }

    this.setState({ phase: 'installing', step: 'verify', detail: null })
    const name = this.target.platform === 'win32' ? 'llama-server.exe' : 'llama-server'
    const serverPath = await findFile(target, name)
    if (!serverPath) throw new Error(`The llama.cpp download has no ${name}.`)
    await this.addLibraries(dirname(serverPath))
    const probe = await probeLlama(serverPath)
    if (download.backend !== 'cpu' && probe.devices.length === 0) {
      await rm(target, { recursive: true, force: true }).catch(() => {})
      return null
    }
    return { id: download.id, backend: download.backend, serverPath, probe }
  }

  /** Checks the build that ships with the app: which graphics cards it can use. */
  private async checkBundled(bundled: {
    serverPath: string
    backend: LlamaBackend
  }): Promise<void> {
    this.setState({ phase: 'installing', step: 'verify', detail: null })
    try {
      const probe = await probeLlama(bundled.serverPath)
      const checked: Installed = {
        id: bundledId(bundled.backend),
        // A graphics build with no card to use runs on the processor.
        backend: probe.devices.length > 0 ? bundled.backend : 'cpu',
        serverPath: bundled.serverPath,
        probe,
      }
      await writeJsonFile(join(this.folder, MARKER), checked)
      this.setReady(this.withChoice(checked))
    } catch (error) {
      this.setState({ phase: 'failed', error: describeFailure(error) })
    }
  }

  /** A shipped build as Settings want it used: on the processor alone, when they say so. */
  private withChoice(checked: Installed): Installed {
    if (this.options.choice() !== 'cpu') return checked
    return { ...checked, backend: 'cpu', probe: { ...checked.probe, devices: [] } }
  }

  /** Puts the libraries the app ships beside llama-server, where Windows looks first. */
  private async addLibraries(folder: string): Promise<void> {
    const source = this.options.libraries
    if (!source) return
    const files = await readdir(source).catch(() => [])
    for (const file of files) await copyFile(join(source, file), join(folder, file))
  }

  private async fetchArchive(
    name: string,
    file: string,
    sha256: string,
    onProgress: (fraction: number) => void,
  ): Promise<void> {
    const download = this.options.download ?? downloadFile
    const url = archiveUrl({ name, sizeBytes: 0, sha256 })
    for (let attempt = 1; ; attempt += 1) {
      try {
        await download(url, file, { sha256, onProgress })
        return
      } catch (error) {
        if (attempt >= DOWNLOAD_ATTEMPTS) throw error
        const delay = (this.options.retryDelayMs ?? RETRY_DELAY_MS) * 2 ** (attempt - 1)
        await new Promise((resolve) => setTimeout(resolve, delay))
      }
    }
  }

  /**
   * Deletes builds other than the one in use, such as an earlier version.
   * Windows refuses to delete a program that runs, so a build a loaded
   * model still uses stays until the next install.
   */
  private async removeOthers(keep: string): Promise<void> {
    const entries = await readdir(this.folder).catch(() => [])
    for (const entry of entries) {
      if (entry === keep || entry === MARKER) continue
      await rm(join(this.folder, entry), { recursive: true, force: true }).catch(() => {})
    }
  }

  private setReady(installed: Installed): void {
    this.installed = installed
    this.setState({
      phase: 'ready',
      engine: 'llama',
      engineVersion: `llama.cpp ${installed.probe.version}`,
      backend: installed.backend,
      devices: installed.probe.devices,
    })
  }

  private setState(state: EnvironmentState): void {
    this.state = state
    this.options.onState(state)
    this.installListener?.(state)
  }
}

/** What a shipped build's check is saved as: a new app version checks again. */
function bundledId(backend: LlamaBackend): string {
  return `bundled-${LLAMA_BUILD.tag}-${backend}`
}

async function readMarker(folder: string): Promise<Installed | null> {
  const record = asRecord(await readJsonFile(join(folder, MARKER)))
  const probe = asRecord(record.probe)
  const backends: LlamaBackend[] = ['cuda', 'opencl', 'vulkan', 'cpu', 'metal']
  const backend = backends.find((candidate) => candidate === record.backend)
  if (
    typeof record.id !== 'string' ||
    typeof record.serverPath !== 'string' ||
    !backend ||
    typeof probe.version !== 'string' ||
    typeof probe.build !== 'string' ||
    !Array.isArray(probe.devices)
  ) {
    return null
  }
  const devices = probe.devices.flatMap((raw): GpuDevice[] => {
    const device = asRecord(raw)
    const memory = asNumber(device.memoryBytes)
    return typeof device.name === 'string'
      ? [{ name: device.name, memoryBytes: memory !== null && memory > 0 ? memory : null }]
      : []
  })
  return {
    id: record.id,
    backend,
    serverPath: record.serverPath,
    probe: { version: probe.version, build: probe.build, devices },
  }
}

function describeFailure(error: unknown): AppError {
  const message = t('environment.error.installFailed.message')
  const hint = t('environment.error.installFailed.hint')
  if (error === null) {
    return { message, hint, details: 'No llama.cpp build for this computer could be used.' }
  }
  const text = error instanceof Error ? error.message : String(error)
  const details =
    error instanceof CommandError && error.output ? `${text}\n\n${error.output}` : text
  return { message, hint, details }
}
