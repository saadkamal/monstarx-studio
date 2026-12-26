/** The agent's own process: takes messages from the app core and gives them to the runner. */

import { withProgress } from './progress'
import type { FromAgent, ToAgent } from './protocol'
import { AgentRunner } from './runner'

const port = process.parentPort
const send = (message: FromAgent) => port.postMessage(message)
let runner: AgentRunner | null = null

globalThis.fetch = withProgress(globalThis.fetch, (progress) => runner?.progress(progress))

// An error nobody waited for, such as a connector's lost connection, must not end a reply.
process.on('unhandledRejection', (reason) => console.error('Unhandled rejection:', reason))

port.on('message', ({ data }: { data: ToAgent }) => {
  switch (data.type) {
    case 'open':
      runner = new AgentRunner(data.space, send)
      return
    case 'prompt':
      void runner?.prompt(data.prompt)
      return
    case 'answer':
      runner?.answer(data.stepId, data.answer)
      return
    case 'document':
      runner?.documentRead(data.id, data.result)
      return
    case 'stop':
      runner?.stop()
      return
    case 'quit':
      void Promise.resolve(runner?.dispose()).finally(() => process.exit(0))
      return
    case 'check':
      void runner?.check(data.connector, data.signIn).then(
        (result) => send({ type: 'checked', result }),
        (error: unknown) =>
          send({
            type: 'checked',
            result: {
              state: 'failed',
              reason: error instanceof Error ? error.message : String(error),
            },
          }),
      )
  }
})
send({ type: 'started' })
