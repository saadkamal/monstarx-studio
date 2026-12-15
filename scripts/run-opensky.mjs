// Headless launch, including Linux. Uses the same owner and lifecycle as Studio.
import { LocalCompanion } from '../src/main/engine/opensky.ts'

const runtime = new LocalCompanion(process.argv[2])
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => runtime.stop())
const status = await runtime.start(process.argv.includes('--memory-saver'))
if (status !== 'ready') throw Error(`Local engine is ${status}. Check the installation and port.`)
console.log(`Ready on 127.0.0.1:${runtime.plan.port}. Press Ctrl+C to stop.`)
process.on('beforeExit', () => {
  if (runtime.status() === 'failed') process.exitCode = 1
})
