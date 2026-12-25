/** Starts the agent's process: Node inside Electron, apart from the app core and the window. */

import { utilityProcess } from 'electron'
import type { FromAgent, ToAgent } from './protocol'
import type { LaunchAgent } from './service'

/** How long it gets to end its commands before it is ended itself. */
const QUIT_MS = 1500

export function agentLauncher(script: string): LaunchAgent {
  return ({ temp, onMessage, onExit }) => {
    const child = utilityProcess.fork(script, [], {
      serviceName: 'MonstarX Studio Agent',
      stdio: 'pipe',
      // The harness puts what is too long for the model into the temporary folder.
      env: { ...process.env, TMPDIR: temp, TEMP: temp, TMP: temp },
    })
    for (const stream of [child.stdout, child.stderr]) {
      stream?.on('data', (data: Buffer) => console.error(`agent: ${data.toString('utf8').trim()}`))
    }
    child.on('message', (message: FromAgent) => onMessage(message))
    child.on('exit', () => onExit())
    return {
      send: (message: ToAgent) => child.postMessage(message),
      kill: () => {
        child.postMessage({ type: 'quit' } satisfies ToAgent)
        setTimeout(() => child.kill(), QUIT_MS)
      },
    }
  }
}
