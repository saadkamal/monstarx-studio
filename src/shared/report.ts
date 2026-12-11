/**
 * Reporting a reply: an email to the project, written by the app and sent by
 * the user. Models run on the user's computer, so nothing reaches the project
 * unless the user sends it. The stores require a way to report what an AI
 * model produced; this is it.
 */

/** The longest part of a reply put in a report; some email apps cut longer links short. */
export const REPORT_REPLY_CHARS = 1200

export interface ReportDetails {
  /** The user's language: what the user is asked, at the top of the email. */
  prompt: string
  /** The loaded model, with its adapter, or null when none is loaded. */
  model: string | null
  version: string
  platform: 'darwin' | 'win32' | 'linux'
  store: 'mac' | 'windows' | null
  reply: string
}

export interface Report {
  subject: string
  body: string
}

const PLATFORMS = { darwin: 'macOS', win32: 'Windows', linux: 'Linux' } as const
const STORES = { mac: 'Mac App Store', windows: 'Microsoft Store' } as const

/**
 * The email. The question at the top is in the user's language; the details
 * below it are in English, for whoever reads the report.
 */
export function buildReport(details: ReportDetails): Report {
  const reply = details.reply.trim()
  const excerpt =
    reply.length > REPORT_REPLY_CHARS ? `${reply.slice(0, REPORT_REPLY_CHARS).trimEnd()}…` : reply
  const where = details.store
    ? `${PLATFORMS[details.platform]}, ${STORES[details.store]}`
    : PLATFORMS[details.platform]
  return {
    subject: 'MonstarX Studio: a reported reply',
    body: [
      details.prompt,
      '',
      '',
      '———',
      `Model: ${details.model ?? 'none loaded'}`,
      `App: MonstarX Studio ${details.version} (${where})`,
      'Reply:',
      excerpt,
    ].join('\n'),
  }
}

/** A `mailto:` link that opens the email, ready to send to `address`. */
export function reportLink(address: string, report: Report): string {
  const query = `subject=${encodeURIComponent(report.subject)}&body=${encodeURIComponent(report.body)}`
  return `mailto:${address}?${query}`
}

/** The report as text to paste into an email, for a computer with no email app. */
export function reportText(address: string, report: Report): string {
  return `To: ${address}\nSubject: ${report.subject}\n\n${report.body}`
}
