/** Picks the port the engine listens on. */

import { createServer } from 'node:net'

export const LOCAL_HOST = '127.0.0.1'

/** Resolves with the port a temporary server could bind, or null when it is taken. */
function tryPort(port: number): Promise<number | null> {
  return new Promise((resolve) => {
    const server = createServer()
    server.unref()
    server.once('error', () => resolve(null))
    server.listen({ port, host: LOCAL_HOST, exclusive: true }, () => {
      const address = server.address()
      const bound = typeof address === 'object' && address ? address.port : null
      server.close(() => resolve(bound))
    })
  })
}

/** The preferred port when it is free, otherwise any free port. */
export async function choosePort(
  preferred: number,
): Promise<{ port: number; isFallback: boolean }> {
  const wanted = await tryPort(preferred)
  if (wanted !== null) return { port: wanted, isFallback: false }
  const any = await tryPort(0)
  if (any === null) throw new Error('No free network port was found on this computer.')
  return { port: any, isFallback: true }
}
