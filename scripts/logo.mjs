/**
 * The MonstarX X, drawn from its geometry, for the scripts that make the
 * app's smaller images: the menu bar and tray icons (tray-icons.mjs) and the
 * Windows icon and Store tiles (windows-icons.mjs). Everything is rendered
 * with supersampling and written as PNG with Node alone.
 */

import { crc32, deflateSync } from 'node:zlib'

// The logo on its 1024-unit canvas (build/icon.png): four bars on the
// diagonals, each running from 82 to 262 units out from the centre and 82
// units thick. The tile behind them spans 100 to 922.
export const CENTRE = 512
const BAR_FROM = 82
const BAR_TO = 262
const BAR_HALF_WIDTH = 41
/** Half the X's width. */
export const GLYPH_HALF = (BAR_TO + BAR_HALF_WIDTH) / Math.SQRT2
export const TILE_HALF = 411
const TILE_RADIUS = 0.225 // of the tile's width

/** The tile's colour, as in the app icon. */
export const TILE = [28, 28, 28]
export const WHITE = [255, 255, 255]

/** Whether a point of the logo's canvas lies on one of the X's bars. */
export function onBar(x, y) {
  const dx = x - CENTRE
  const dy = y - CENTRE
  // Distances along and across the diagonal nearest the point.
  const along = (Math.abs(dx) + Math.abs(dy)) / Math.SQRT2
  const across = Math.abs(Math.abs(dx) - Math.abs(dy)) / Math.SQRT2
  return along >= BAR_FROM && along <= BAR_TO && across <= BAR_HALF_WIDTH
}

/** Whether a point lies on the rounded tile, of `half` units either side of the centre. */
export function onTile(x, y, half = TILE_HALF, roundness = TILE_RADIUS) {
  const radius = roundness * half * 2
  const qx = Math.max(Math.abs(x - CENTRE) - (half - radius), 0)
  const qy = Math.max(Math.abs(y - CENTRE) - (half - radius), 0)
  return (
    Math.abs(x - CENTRE) <= half &&
    Math.abs(y - CENTRE) <= half &&
    qx * qx + qy * qy <= radius * radius
  )
}

const SAMPLES = 8 // per pixel along each axis

/**
 * Renders `width` × `height` pixels. `span` is how much of the logo's
 * canvas the image's height covers, centred; `paint` gives a sample point's
 * colour and alpha (0 to 1).
 */
export function render(width, height, span, paint) {
  const pixels = Buffer.alloc(width * height * 4)
  const scale = span / height
  const left = CENTRE - (width * scale) / 2
  const top = CENTRE - span / 2
  for (let py = 0; py < height; py += 1) {
    for (let px = 0; px < width; px += 1) {
      let r = 0
      let g = 0
      let b = 0
      let a = 0
      for (let sy = 0; sy < SAMPLES; sy += 1) {
        for (let sx = 0; sx < SAMPLES; sx += 1) {
          const x = left + (px + (sx + 0.5) / SAMPLES) * scale
          const y = top + (py + (sy + 0.5) / SAMPLES) * scale
          const [cr, cg, cb, ca] = paint(x, y)
          r += cr * ca
          g += cg * ca
          b += cb * ca
          a += ca
        }
      }
      const offset = (py * width + px) * 4
      // Colours are averaged by coverage, so edges stay the colour of what they edge.
      pixels[offset] = a ? Math.round(r / a) : 0
      pixels[offset + 1] = a ? Math.round(g / a) : 0
      pixels[offset + 2] = a ? Math.round(b / a) : 0
      pixels[offset + 3] = Math.round((a / SAMPLES ** 2) * 255)
    }
  }
  return pixels
}

/** Encodes RGBA pixels as a PNG file. */
export function png(width, height, pixels) {
  const chunk = (type, data) => {
    const length = Buffer.alloc(4)
    length.writeUInt32BE(data.length)
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
    const crc = Buffer.alloc(4)
    crc.writeUInt32BE(crc32(body))
    return Buffer.concat([length, body, crc])
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header.writeUInt8(8, 8) // bits per channel
  header.writeUInt8(6, 9) // RGBA
  const rows = []
  for (let y = 0; y < height; y += 1) {
    rows.push(Buffer.from([0]), pixels.subarray(y * width * 4, (y + 1) * width * 4))
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(Buffer.concat(rows), { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}
