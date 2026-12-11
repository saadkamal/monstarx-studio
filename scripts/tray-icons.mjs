/**
 * Draws the images for the app's icon in the menu bar (the system tray on
 * Windows) from the geometry of the MonstarX X, and writes them to
 * resources/tray:
 *
 *   node scripts/tray-icons.mjs
 *
 * On a Mac the icon is a template image: macOS uses only its alpha and draws
 * it in the menu bar's own colour, light or dark. Windows has no such thing,
 * so there the X sits on the app's dark tile, which shows on light and dark
 * taskbars alike. While no model is loaded, either is drawn faint.
 */

import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { crc32, deflateSync } from 'node:zlib'

const out = resolve(import.meta.dirname, '..', 'resources', 'tray')

// The logo on its 1024-unit canvas (build/icon.png): four bars on the
// diagonals, each running from 82 to 262 units out from the centre and 82
// units thick. The tile behind them spans 100 to 922.
const CENTRE = 512
const BAR_FROM = 82
const BAR_TO = 262
const BAR_HALF_WIDTH = 41
const GLYPH_HALF = (BAR_TO + BAR_HALF_WIDTH) / Math.SQRT2 // half the X's width
const TILE_HALF = 411
const TILE_RADIUS = 0.225 // of the tile's width

/** Whether a point of the logo's canvas lies on one of the X's bars. */
function onBar(x, y) {
  const dx = x - CENTRE
  const dy = y - CENTRE
  // Distances along and across the diagonal nearest the point.
  const along = (Math.abs(dx) + Math.abs(dy)) / Math.SQRT2
  const across = Math.abs(Math.abs(dx) - Math.abs(dy)) / Math.SQRT2
  return along >= BAR_FROM && along <= BAR_TO && across <= BAR_HALF_WIDTH
}

function onTile(x, y) {
  const radius = TILE_RADIUS * TILE_HALF * 2
  const qx = Math.max(Math.abs(x - CENTRE) - (TILE_HALF - radius), 0)
  const qy = Math.max(Math.abs(y - CENTRE) - (TILE_HALF - radius), 0)
  return (
    Math.abs(x - CENTRE) <= TILE_HALF &&
    Math.abs(y - CENTRE) <= TILE_HALF &&
    qx * qx + qy * qy <= radius * radius
  )
}

const SAMPLES = 8 // per pixel along each axis

/**
 * Renders `size` × `size` pixels. `span` is how much of the logo's canvas the
 * image covers, centred; `paint` gives a sample point's colour and alpha.
 */
function render(size, span, paint) {
  const pixels = Buffer.alloc(size * size * 4)
  const scale = span / size
  const origin = CENTRE - span / 2
  for (let py = 0; py < size; py += 1) {
    for (let px = 0; px < size; px += 1) {
      let r = 0
      let g = 0
      let b = 0
      let a = 0
      for (let sy = 0; sy < SAMPLES; sy += 1) {
        for (let sx = 0; sx < SAMPLES; sx += 1) {
          const x = origin + (px + (sx + 0.5) / SAMPLES) * scale
          const y = origin + (py + (sy + 0.5) / SAMPLES) * scale
          const [cr, cg, cb, ca] = paint(x, y)
          r += cr * ca
          g += cg * ca
          b += cb * ca
          a += ca
        }
      }
      const offset = (py * size + px) * 4
      // Colours are averaged by coverage, so edges stay the colour of what they edge.
      pixels[offset] = a ? Math.round(r / a) : 0
      pixels[offset + 1] = a ? Math.round(g / a) : 0
      pixels[offset + 2] = a ? Math.round(b / a) : 0
      pixels[offset + 3] = Math.round((a / SAMPLES ** 2) * 255)
    }
  }
  return pixels
}

function png(size, pixels) {
  const chunk = (type, data) => {
    const length = Buffer.alloc(4)
    length.writeUInt32BE(data.length)
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
    const crc = Buffer.alloc(4)
    crc.writeUInt32BE(crc32(body))
    return Buffer.concat([length, body, crc])
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header.writeUInt8(8, 8) // bits per channel
  header.writeUInt8(6, 9) // RGBA
  const rows = []
  for (let y = 0; y < size; y += 1) {
    rows.push(Buffer.from([0]), pixels.subarray(y * size * 4, (y + 1) * size * 4))
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(Buffer.concat(rows), { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

/** The share of full strength the faint icon is drawn at. */
const FAINT = 0.42

// A Mac menu bar icon is 16 points; the X fills 14 of them, as most icons there do.
const MAC_POINTS = 16
const MAC_GLYPH_POINTS = 14
const macSpan = (GLYPH_HALF * 2 * MAC_POINTS) / MAC_GLYPH_POINTS
const mac = (strength) => (x, y) => (onBar(x, y) ? [0, 0, 0, strength] : [0, 0, 0, 0])

// On Windows the whole tile shows, filling the 16-pixel icon.
const windows = (strength) => (x, y) =>
  onBar(x, y) ? [255, 255, 255, strength] : onTile(x, y) ? [28, 28, 28, strength] : [0, 0, 0, 0]

mkdirSync(out, { recursive: true })
const images = [
  ['trayTemplate', macSpan, mac(1)],
  ['trayIdleTemplate', macSpan, mac(FAINT)],
  ['tray-windows', TILE_HALF * 2, windows(1)],
  ['tray-windows-idle', TILE_HALF * 2, windows(FAINT)],
]
for (const [name, span, paint] of images) {
  for (const [suffix, size] of [
    ['', MAC_POINTS],
    ['@2x', MAC_POINTS * 2],
  ]) {
    const file = join(out, `${name}${suffix}.png`)
    writeFileSync(file, png(size, render(size, span, paint)))
    console.log(file)
  }
}
