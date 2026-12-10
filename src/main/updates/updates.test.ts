import type { UpdateState } from '@shared/types'
import { describe, expect, it, vi } from 'vitest'
import { type UpdateEvents, UpdateManager, type UpdateSource } from './manager'

/** A stand-in for the real updater: the test decides what each check finds. */
function setup(options: { installsItself: boolean; check?: () => Promise<void> }) {
  let events: UpdateEvents | null = null
  const source: UpdateSource = {
    listen: (listener) => {
      events = listener
    },
    check: vi.fn(options.check ?? (async () => {})),
    install: vi.fn(),
  }
  const states: UpdateState[] = []
  const openDownloadPage = vi.fn()
  const manager = new UpdateManager({
    source,
    installsItself: options.installsItself,
    openDownloadPage,
    onState: (state) => states.push(state),
  })
  const emit = () => {
    if (!events) throw new Error('The manager did not listen to its source.')
    return events as UpdateEvents
  }
  return { manager, source, states, openDownloadPage, emit }
}

describe('UpdateManager', () => {
  it('is off when the app runs from source', async () => {
    const states: UpdateState[] = []
    const manager = new UpdateManager({
      source: null,
      installsItself: false,
      openDownloadPage: () => {},
      onState: (state) => states.push(state),
    })
    expect(manager.getState()).toEqual({ phase: 'disabled' })
    await manager.check(true)
    expect(states).toEqual([])
  })

  it('reports that the app is up to date', async () => {
    const { manager, emit } = setup({ installsItself: true })
    await manager.check(true)
    expect(manager.getState()).toEqual({ phase: 'checking' })
    emit().onNotAvailable()
    expect(manager.getState()).toMatchObject({ phase: 'idle', checkedAt: expect.any(Number) })
  })

  it('downloads a new version and installs it on restart', async () => {
    const { manager, source, states, emit } = setup({ installsItself: true })
    await manager.check(false)
    emit().onAvailable('0.2.0')
    emit().onProgress(41.7)
    emit().onDownloaded('0.2.0')

    expect(states.map((state) => state.phase)).toEqual([
      'checking',
      'downloading',
      'downloading',
      'ready',
    ])
    expect(states[2]).toEqual({ phase: 'downloading', version: '0.2.0', percent: 42 })
    manager.install()
    expect(source.install).toHaveBeenCalledOnce()
  })

  it('points to the download page when the build cannot install updates itself', async () => {
    const { manager, source, openDownloadPage, emit } = setup({ installsItself: false })
    await manager.check(false)
    emit().onAvailable('0.2.0')

    expect(manager.getState()).toEqual({ phase: 'available', version: '0.2.0' })
    manager.install()
    expect(openDownloadPage).toHaveBeenCalledOnce()
    expect(source.install).not.toHaveBeenCalled()
  })

  it('stays quiet when a background check fails', async () => {
    const offline = async () => {
      throw new Error('net::ERR_INTERNET_DISCONNECTED')
    }
    const { manager, states } = setup({ installsItself: true, check: offline })
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    await manager.check(false)
    expect(states.map((state) => state.phase)).toEqual(['checking', 'idle'])
  })

  it('explains a failed check the user asked for', async () => {
    const offline = async () => {
      throw new Error('net::ERR_INTERNET_DISCONNECTED')
    }
    const { manager, emit } = setup({ installsItself: true, check: offline })
    await manager.check(true)
    // The real updater also reports the same failure as an event; it is counted once.
    emit().onError(new Error('net::ERR_INTERNET_DISCONNECTED'))

    const state = manager.getState()
    expect(state).toMatchObject({
      phase: 'failed',
      error: { message: 'Could not check for updates.' },
    })
  })

  it('offers the download page when an update fails to install', async () => {
    const { manager, openDownloadPage, emit } = setup({ installsItself: true })
    await manager.check(false)
    emit().onAvailable('0.2.0')
    emit().onError(new Error('Code signature did not pass validation'))

    expect(manager.getState()).toMatchObject({
      phase: 'failed',
      error: { message: 'The update could not be installed.' },
    })
    manager.install()
    expect(openDownloadPage).toHaveBeenCalledOnce()
  })

  it('does not start a second check while one is under way', async () => {
    const { manager, source, emit } = setup({ installsItself: true })
    await manager.check(false)
    await manager.check(true)
    emit().onAvailable('0.2.0')
    await manager.check(true)
    expect(source.check).toHaveBeenCalledOnce()
  })
})
