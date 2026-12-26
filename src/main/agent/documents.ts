/**
 * PDFs and Office files for the agent to read.
 *
 * Their parsers run in the app's window, as they do for attachments: a
 * damaged or hostile document meets them inside the window's sandbox, where
 * they cannot reach the rest of the computer. The agent's process can. So it
 * hands the file over and gets its text back.
 */

import { randomUUID } from 'node:crypto'
import type { DocumentRead, DocumentRequest } from '@shared/types'
import { asRecord } from '../files'

const TIMEOUT_MS = 60_000

export class DocumentReader {
  private readonly waiting = new Map<string, (result: DocumentRead) => void>()

  /** `ask` hands a document to the window, and says whether there is one. */
  constructor(private readonly ask: (request: DocumentRequest) => boolean) {}

  read(name: string, data: Uint8Array): Promise<DocumentRead> {
    const id = randomUUID()
    return new Promise((resolve) => {
      const finish = (result: DocumentRead) => {
        clearTimeout(timer)
        this.waiting.delete(id)
        resolve(result)
      }
      const timer = setTimeout(() => finish({ problem: 'timeout' }), TIMEOUT_MS)
      this.waiting.set(id, finish)
      if (!this.ask({ id, name, data })) finish({ problem: 'closed' })
    })
  }

  /** The window's answer. */
  answer(id: string, raw: unknown): void {
    const { text, problem } = asRecord(raw)
    this.waiting.get(id)?.(
      typeof text === 'string'
        ? { text }
        : { problem: typeof problem === 'string' ? problem : 'unreadable' },
    )
  }
}
