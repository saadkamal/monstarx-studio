/**
 * A small mDNS responder and browser, for Windows, where Bonjour's `dns-sd`
 * tool is not installed. On a Mac, discover.ts uses `dns-sd`, which talks to
 * the system's own responder.
 *
 * It does what the app needs and no more (RFC 6762 and 6763): it answers
 * questions about the one service it announces, `_monstarx._tcp`, and asks
 * the network once for the other copies of the app. A browse asks from a
 * port of its own, so responders answer it directly ("legacy unicast"), and
 * it needs no hold on port 5353.
 */

import { createSocket, type RemoteInfo } from 'node:dgram'
import { networkInterfaces } from 'node:os'

const MDNS_GROUP = '224.0.0.251'
export const MDNS_PORT = 5353

export enum RecordType {
  A = 1,
  PTR = 12,
  TXT = 16,
  SRV = 33,
  ANY = 255,
}

const CLASS_IN = 1
/** In a record's class: this record replaces any the receiver kept. */
const CACHE_FLUSH = 0x8000
/** In a question's class: answer me directly. */
const UNICAST_RESPONSE = 0x8000
const RESPONSE_FLAGS = 0x8400 // a response, authoritative
const TTL_SECONDS = 120
/** Replies to a legacy unicast question keep a short time to live, as the RFC asks. */
const LEGACY_TTL_SECONDS = 10

export interface Question {
  labels: string[]
  type: number
  unicast: boolean
}

export interface ResourceRecord {
  labels: string[]
  type: number
  ttl: number
  ptr?: string[]
  srv?: { port: number; target: string[] }
  txt?: string[]
  a?: string
}

export interface Message {
  id: number
  response: boolean
  questions: Question[]
  records: ResourceRecord[]
}

// --- The wire format ------------------------------------------------------------

/** Encodes a message. Names are written whole, without compression, which every reader accepts. */
export function encodeMessage(message: {
  id?: number
  response: boolean
  questions?: Question[]
  answers?: ResourceRecord[]
  additionals?: ResourceRecord[]
}): Buffer {
  const questions = message.questions ?? []
  const answers = message.answers ?? []
  const additionals = message.additionals ?? []
  const parts: Buffer[] = []
  const header = Buffer.alloc(12)
  header.writeUInt16BE(message.id ?? 0, 0)
  header.writeUInt16BE(message.response ? RESPONSE_FLAGS : 0, 2)
  header.writeUInt16BE(questions.length, 4)
  header.writeUInt16BE(answers.length, 6)
  header.writeUInt16BE(additionals.length, 10)
  parts.push(header)
  for (const question of questions) {
    parts.push(encodeName(question.labels))
    const tail = Buffer.alloc(4)
    tail.writeUInt16BE(question.type, 0)
    tail.writeUInt16BE(CLASS_IN | (question.unicast ? UNICAST_RESPONSE : 0), 2)
    parts.push(tail)
  }
  for (const record of [...answers, ...additionals]) parts.push(encodeRecord(record))
  return Buffer.concat(parts)
}

function encodeRecord(record: ResourceRecord): Buffer {
  let data: Buffer
  if (record.ptr) {
    data = encodeName(record.ptr)
  } else if (record.srv) {
    const fixed = Buffer.alloc(6)
    fixed.writeUInt16BE(0, 0) // priority
    fixed.writeUInt16BE(0, 2) // weight
    fixed.writeUInt16BE(record.srv.port, 4)
    data = Buffer.concat([fixed, encodeName(record.srv.target)])
  } else if (record.txt) {
    const strings = record.txt.length > 0 ? record.txt : ['']
    data = Buffer.concat(
      strings.map((text) => {
        const bytes = Buffer.from(text, 'utf8').subarray(0, 255)
        return Buffer.concat([Buffer.from([bytes.length]), bytes])
      }),
    )
  } else if (record.a) {
    data = Buffer.from(record.a.split('.').map(Number))
  } else {
    data = Buffer.alloc(0)
  }
  const head = Buffer.alloc(10)
  head.writeUInt16BE(record.type, 0)
  // A record unique to this host replaces what others cached; a shared PTR does not.
  head.writeUInt16BE(CLASS_IN | (record.type === RecordType.PTR ? 0 : CACHE_FLUSH), 2)
  head.writeUInt32BE(record.ttl, 4)
  head.writeUInt16BE(data.length, 8)
  return Buffer.concat([encodeName(record.labels), head, data])
}

function encodeName(labels: string[]): Buffer {
  const parts = labels.map((label) => {
    const bytes = Buffer.from(label, 'utf8').subarray(0, 63)
    return Buffer.concat([Buffer.from([bytes.length]), bytes])
  })
  return Buffer.concat([...parts, Buffer.from([0])])
}

/** Decodes a message; throws on one that is cut short or malformed. */
export function decodeMessage(buffer: Buffer): Message {
  if (buffer.length < 12) throw new Error('The message is too short.')
  const reader = { offset: 12 }
  const id = buffer.readUInt16BE(0)
  const response = (buffer.readUInt16BE(2) & 0x8000) !== 0
  const counts = [4, 6, 8, 10].map((at) => buffer.readUInt16BE(at))
  const [questionCount = 0, ...recordCounts] = counts
  const questions: Question[] = []
  for (let index = 0; index < questionCount; index += 1) {
    const labels = decodeName(buffer, reader)
    const type = buffer.readUInt16BE(reader.offset)
    const klass = buffer.readUInt16BE(reader.offset + 2)
    reader.offset += 4
    questions.push({ labels, type, unicast: (klass & UNICAST_RESPONSE) !== 0 })
  }
  const records: ResourceRecord[] = []
  const recordCount = recordCounts.reduce((total, count) => total + count, 0)
  for (let index = 0; index < recordCount; index += 1) {
    const labels = decodeName(buffer, reader)
    const type = buffer.readUInt16BE(reader.offset)
    const ttl = buffer.readUInt32BE(reader.offset + 4)
    const length = buffer.readUInt16BE(reader.offset + 8)
    const start = reader.offset + 10
    if (start + length > buffer.length) throw new Error('A record runs past the message.')
    const record: ResourceRecord = { labels, type, ttl }
    if (type === RecordType.PTR) {
      record.ptr = decodeName(buffer, { offset: start })
    } else if (type === RecordType.SRV && length >= 7) {
      record.srv = {
        port: buffer.readUInt16BE(start + 4),
        target: decodeName(buffer, { offset: start + 6 }),
      }
    } else if (type === RecordType.TXT) {
      const strings: string[] = []
      for (let at = start; at < start + length; ) {
        const size = buffer.readUInt8(at)
        strings.push(buffer.toString('utf8', at + 1, at + 1 + size))
        at += 1 + size
      }
      record.txt = strings
    } else if (type === RecordType.A && length === 4) {
      record.a = [...buffer.subarray(start, start + 4)].join('.')
    }
    records.push(record)
    reader.offset = start + length
  }
  return { id, response, questions, records }
}

/** Reads a name, following compression pointers, at most a few hops deep. */
function decodeName(buffer: Buffer, reader: { offset: number }): string[] {
  const labels: string[] = []
  let offset = reader.offset
  let jumped = false
  for (let hops = 0; hops < 32; hops += 1) {
    const length = buffer.readUInt8(offset)
    if (length === 0) {
      if (!jumped) reader.offset = offset + 1
      return labels
    }
    if ((length & 0xc0) === 0xc0) {
      const pointer = buffer.readUInt16BE(offset) & 0x3fff
      if (!jumped) reader.offset = offset + 2
      jumped = true
      offset = pointer
      continue
    }
    if (offset + 1 + length > buffer.length) throw new Error('A name runs past the message.')
    labels.push(buffer.toString('utf8', offset + 1, offset + 1 + length))
    offset += 1 + length
  }
  throw new Error('A name has too many pointers.')
}

const sameName = (a: string[], b: string[]) =>
  a.length === b.length &&
  a.every((label, index) => label.toLowerCase() === b[index]?.toLowerCase())

// --- Announcing ------------------------------------------------------------------

export interface ServiceOptions {
  /** The instance's name, such as `Saad's PC`. */
  instance: string
  /** The service type, such as `_monstarx._tcp`. */
  service: string
  /** This computer's host name, without `.local`. */
  host: string
  port: number
  txt: string[]
  /**
   * For tests: listen on this port instead of 5353, and only answer
   * questions, without telling the network.
   */
  quietOnPort?: number
}

/** A service on the network, until it is stopped. */
export interface Announcement {
  stop(): void
}

export interface MdnsAnnouncement extends Announcement {
  /** The port it answers on. */
  port: number
}

/**
 * Announces a service until stopped: says so on the network as it starts,
 * answers anyone who asks, and says goodbye when stopped.
 */
export function announceService(options: ServiceOptions): Promise<MdnsAnnouncement> {
  const serviceLabels = [...options.service.split('.'), 'local']
  const instanceLabels = [options.instance, ...serviceLabels]
  const hostLabels = [options.host, 'local']
  const records = (
    ttl: number,
  ): Record<'ptr' | 'srv' | 'txt', ResourceRecord> & { a: ResourceRecord[] } => ({
    ptr: { labels: serviceLabels, type: RecordType.PTR, ttl, ptr: instanceLabels },
    srv: {
      labels: instanceLabels,
      type: RecordType.SRV,
      ttl,
      srv: { port: options.port, target: hostLabels },
    },
    txt: { labels: instanceLabels, type: RecordType.TXT, ttl, txt: options.txt },
    a: localAddresses().map((address) => ({
      labels: hostLabels,
      type: RecordType.A,
      ttl,
      a: address,
    })),
  })

  const socket = createSocket({ type: 'udp4', reuseAddr: true })
  const send = (message: Buffer, port: number, address: string) =>
    socket.send(message, port, address, () => {})
  const multicast = (message: Buffer) => {
    for (const address of localAddresses()) {
      try {
        socket.setMulticastInterface(address)
        send(message, MDNS_PORT, MDNS_GROUP)
      } catch {
        // That interface went away.
      }
    }
  }

  socket.on('message', (raw: Buffer, sender: RemoteInfo) => {
    let message: Message
    try {
      message = decodeMessage(raw)
    } catch {
      return
    }
    if (message.response) return
    const legacy = sender.port !== MDNS_PORT
    const set = records(legacy ? LEGACY_TTL_SECONDS : TTL_SECONDS)
    const answers: ResourceRecord[] = []
    const additionals: ResourceRecord[] = []
    const asked: Question[] = []
    for (const question of message.questions) {
      const any = question.type === RecordType.ANY
      if (sameName(question.labels, serviceLabels) && (any || question.type === RecordType.PTR)) {
        answers.push(set.ptr)
        additionals.push(set.srv, set.txt, ...set.a)
      } else if (sameName(question.labels, instanceLabels)) {
        if (any || question.type === RecordType.SRV) answers.push(set.srv)
        if (any || question.type === RecordType.TXT) answers.push(set.txt)
        additionals.push(...set.a)
      } else if (sameName(question.labels, hostLabels) && (any || question.type === RecordType.A)) {
        answers.push(...set.a)
      } else {
        continue
      }
      asked.push(question)
    }
    if (answers.length === 0) return
    if (legacy) {
      // A plain DNS question from a port of its own: answer it there, as DNS does.
      send(
        encodeMessage({ id: message.id, response: true, questions: asked, answers, additionals }),
        sender.port,
        sender.address,
      )
    } else if (asked.some((question) => question.unicast)) {
      send(encodeMessage({ response: true, answers, additionals }), MDNS_PORT, sender.address)
    } else {
      multicast(encodeMessage({ response: true, answers, additionals }))
    }
  })

  const announce = (ttl: number) => {
    const set = records(ttl)
    multicast(encodeMessage({ response: true, answers: [set.ptr, set.srv, set.txt, ...set.a] }))
  }

  return new Promise((resolve, reject) => {
    socket.once('error', reject)
    const quiet = options.quietOnPort !== undefined
    socket.bind(options.quietOnPort ?? MDNS_PORT, () => {
      socket.off('error', reject)
      socket.on('error', () => {})
      const port = socket.address().port
      if (quiet) {
        resolve({ port, stop: () => socket.close() })
        return
      }
      for (const address of localAddresses()) {
        try {
          socket.addMembership(MDNS_GROUP, address)
        } catch {
          // Already a member there, or the interface cannot join.
        }
      }
      socket.setMulticastTTL(255)
      announce(TTL_SECONDS)
      // Announced twice, a second apart, as the RFC asks.
      const again = setTimeout(() => announce(TTL_SECONDS), 1000)
      resolve({
        port,
        stop: () => {
          clearTimeout(again)
          // A time to live of 0 tells everyone the service has gone.
          const set = records(0)
          multicast(encodeMessage({ response: true, answers: [set.ptr] }))
          setTimeout(() => socket.close(), 100)
        },
      })
    })
  })
}

// --- Browsing ----------------------------------------------------------------------

export interface FoundService {
  instance: string
  host: string
  port: number
  addresses: string[]
}

/**
 * Asks the network for the instances of a service, and collects what
 * responders say within `timeoutMs`. `target` replaces the multicast group in tests.
 */
export function browseService(
  service: string,
  timeoutMs: number,
  target: { address: string; port: number } = { address: MDNS_GROUP, port: MDNS_PORT },
): Promise<FoundService[]> {
  const serviceLabels = [...service.split('.'), 'local']
  const socket = createSocket({ type: 'udp4' })
  const records: ResourceRecord[] = []
  socket.on('message', (raw: Buffer) => {
    try {
      const message = decodeMessage(raw)
      if (message.response) records.push(...message.records)
    } catch {
      // Not a message this browser can read.
    }
  })
  socket.on('error', () => {})
  return new Promise((resolve) => {
    socket.bind(0, () => {
      const query = encodeMessage({
        id: Math.floor(Math.random() * 0xffff),
        response: false,
        questions: [{ labels: serviceLabels, type: RecordType.PTR, unicast: false }],
      })
      if (target.address === MDNS_GROUP) {
        socket.setMulticastTTL(255)
        for (const address of localAddresses()) {
          try {
            socket.setMulticastInterface(address)
            socket.send(query, target.port, target.address)
          } catch {
            // That interface cannot send.
          }
        }
      } else {
        socket.send(query, target.port, target.address)
      }
      setTimeout(() => {
        socket.close()
        resolve(collect(records, serviceLabels))
      }, timeoutMs)
    })
  })
}

/** Puts together what the answers say about each instance. */
export function collect(records: ResourceRecord[], serviceLabels: string[]): FoundService[] {
  const found = new Map<string, FoundService>()
  for (const record of records) {
    if (record.type !== RecordType.PTR || !record.ptr || record.ttl === 0) continue
    if (!sameName(record.labels, serviceLabels)) continue
    const instance = record.ptr[0]
    if (!instance) continue
    const srv = records.find(
      (candidate) =>
        candidate.type === RecordType.SRV &&
        candidate.srv &&
        sameName(candidate.labels, record.ptr ?? []),
    )?.srv
    if (!srv) continue
    const addresses = records
      .filter(
        (candidate) =>
          candidate.type === RecordType.A && candidate.a && sameName(candidate.labels, srv.target),
      )
      .map((candidate) => candidate.a as string)
    found.set(instance.toLowerCase(), {
      instance,
      host: srv.target.filter((label) => label.toLowerCase() !== 'local').join('.'),
      port: srv.port,
      addresses: [...new Set(addresses)],
    })
  }
  return [...found.values()]
}

/** The IPv4 addresses of this computer on its networks. */
function localAddresses(): string[] {
  return Object.values(networkInterfaces())
    .flatMap((entries) => entries ?? [])
    .filter((entry) => entry.family === 'IPv4' && !entry.internal)
    .map((entry) => entry.address)
}
