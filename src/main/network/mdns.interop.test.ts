/**
 * Checks the mDNS code against Apple's Bonjour on a Mac, in both directions,
 * with a service type of its own: the browser finds a service `dns-sd`
 * announces, and `dns-sd` finds and resolves the one the app announces. That
 * is what a Mac and a Windows PC do when one shares a model with the other.
 * It announces on the local network for a few seconds, so it runs only when
 * asked:
 *
 *   MXS_MDNS_INTEROP=1 npx vitest run mdns.interop
 */

import { spawn } from 'node:child_process'
import { hostname } from 'node:os'
import { describe, expect, it } from 'vitest'
import { announceService, browseService } from './mdns'

const SERVICE = '_monstarxcheck._tcp'

function run(args: string[], ms: number): Promise<string> {
  return new Promise((resolve) => {
    let text = ''
    const child = spawn('dns-sd', args)
    child.stdout.setEncoding('utf8').on('data', (chunk: string) => {
      text += chunk
    })
    setTimeout(() => child.kill(), ms)
    child.once('close', () => resolve(text))
  })
}

describe.skipIf(process.platform !== 'darwin' || !process.env.MXS_MDNS_INTEROP)(
  'mDNS with Bonjour',
  () => {
    it('finds a service Bonjour announces', async () => {
      const announcer = spawn('dns-sd', [
        '-R',
        'Bonjour Side',
        SERVICE,
        'local.',
        '9123',
        'path=/v1',
      ])
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500))
        const found = await browseService(SERVICE, 2500)
        expect(found).toContainEqual(
          expect.objectContaining({ instance: 'Bonjour Side', port: 9123 }),
        )
      } finally {
        announcer.kill()
      }
    }, 15_000)

    it('is found and resolved by Bonjour', async () => {
      const announcement = await announceService({
        instance: 'App Side',
        service: SERVICE,
        host: hostname().replace(/\.local$/, ''),
        port: 9124,
        txt: ['path=/v1'],
      })
      try {
        const browsed = await run(['-B', SERVICE, 'local.'], 2500)
        expect(browsed).toContain('App Side')
        const resolved = await run(['-L', 'App Side', SERVICE, 'local.'], 2500)
        expect(resolved).toMatch(/can be reached at \S+:9124/)
      } finally {
        announcement.stop()
      }
    }, 15_000)
  },
)
