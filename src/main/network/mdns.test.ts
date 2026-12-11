import { describe, expect, it } from 'vitest'
import {
  announceService,
  browseService,
  collect,
  decodeMessage,
  encodeMessage,
  RecordType,
} from './mdns'

const SERVICE = ['_monstarx', '_tcp', 'local']

describe('mDNS messages', () => {
  it('encode and decode the records a service is announced with', () => {
    const instance = ["Saad's PC", ...SERVICE]
    const bytes = encodeMessage({
      id: 7,
      response: true,
      questions: [{ labels: SERVICE, type: RecordType.PTR, unicast: true }],
      answers: [{ labels: SERVICE, type: RecordType.PTR, ttl: 120, ptr: instance }],
      additionals: [
        {
          labels: instance,
          type: RecordType.SRV,
          ttl: 120,
          srv: { port: 8090, target: ['saads-pc', 'local'] },
        },
        { labels: instance, type: RecordType.TXT, ttl: 120, txt: ['path=/v1'] },
        { labels: ['saads-pc', 'local'], type: RecordType.A, ttl: 120, a: '192.168.1.20' },
      ],
    })
    const message = decodeMessage(bytes)
    expect(message).toMatchObject({
      id: 7,
      response: true,
      questions: [{ labels: SERVICE, type: RecordType.PTR, unicast: true }],
    })
    expect(message.records).toEqual([
      { labels: SERVICE, type: RecordType.PTR, ttl: 120, ptr: instance },
      {
        labels: instance,
        type: RecordType.SRV,
        ttl: 120,
        srv: { port: 8090, target: ['saads-pc', 'local'] },
      },
      { labels: instance, type: RecordType.TXT, ttl: 120, txt: ['path=/v1'] },
      { labels: ['saads-pc', 'local'], type: RecordType.A, ttl: 120, a: '192.168.1.20' },
    ])
  })

  it('follow compressed names, as other responders write them', () => {
    // A PTR answer whose data points back at the question's name, after one label.
    const question = Buffer.from([
      9,
      ...Buffer.from('_monstarx'),
      4,
      ...Buffer.from('_tcp'),
      5,
      ...Buffer.from('local'),
      0,
    ])
    const header = Buffer.from([0, 0, 0x84, 0, 0, 1, 0, 1, 0, 0, 0, 0])
    const questionTail = Buffer.from([0, 12, 0, 1])
    const answerName = Buffer.from([0xc0, 12])
    const rdata = Buffer.from([6, ...Buffer.from('studio'), 0xc0, 12])
    const answerHead = Buffer.from([0, 12, 0, 1, 0, 0, 0, 120, 0, rdata.length])
    const message = decodeMessage(
      Buffer.concat([header, question, questionTail, answerName, answerHead, rdata]),
    )
    expect(message.records[0]).toMatchObject({ labels: SERVICE, ptr: ['studio', ...SERVICE] })
  })

  it('refuse a message cut short', () => {
    expect(() => decodeMessage(Buffer.from([0, 0, 0]))).toThrow()
    const whole = encodeMessage({
      response: true,
      answers: [{ labels: SERVICE, type: RecordType.PTR, ttl: 1, ptr: ['x', ...SERVICE] }],
    })
    expect(() => decodeMessage(whole.subarray(0, whole.length - 3))).toThrow()
  })

  it('put an instance together from its answers, and drop one that said goodbye', () => {
    const records = decodeMessage(
      encodeMessage({
        response: true,
        answers: [
          { labels: SERVICE, type: RecordType.PTR, ttl: 120, ptr: ['Studio', ...SERVICE] },
          { labels: SERVICE, type: RecordType.PTR, ttl: 0, ptr: ['Gone', ...SERVICE] },
          {
            labels: ['Studio', ...SERVICE],
            type: RecordType.SRV,
            ttl: 120,
            srv: { port: 8090, target: ['studio', 'local'] },
          },
          { labels: ['studio', 'local'], type: RecordType.A, ttl: 120, a: '10.0.0.5' },
        ],
      }),
    ).records
    expect(collect(records, SERVICE)).toEqual([
      { instance: 'Studio', host: 'studio', port: 8090, addresses: ['10.0.0.5'] },
    ])
  })
})

describe('announcing and browsing', () => {
  it('answers a question sent to it, so a browser finds the service', async () => {
    const announcement = await announceService({
      instance: 'Test Studio',
      service: '_monstarx._tcp',
      host: 'test-studio',
      port: 8090,
      txt: ['path=/v1'],
      // Any free port, asked directly, and nothing said to the network.
      quietOnPort: 0,
    })
    try {
      const found = await browseService('_monstarx._tcp', 300, {
        address: '127.0.0.1',
        port: announcement.port,
      })
      expect(found).toEqual([
        { instance: 'Test Studio', host: 'test-studio', port: 8090, addresses: expect.any(Array) },
      ])
      // A browse for another service finds nothing there.
      expect(
        await browseService('_other._tcp', 200, { address: '127.0.0.1', port: announcement.port }),
      ).toEqual([])
    } finally {
      announcement.stop()
    }
  })
})
