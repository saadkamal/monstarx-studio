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
import { GLYPH_HALF, onBar, onTile, png, render, TILE, TILE_HALF, WHITE } from './logo.mjs'

const out = resolve(import.meta.dirname, '..', 'resources', 'tray')

/** The share of full strength the faint icon is drawn at. */
const FAINT = 0.42

// A Mac menu bar icon is 16 points; the X fills 14 of them, as most icons there do.
const MAC_POINTS = 16
const MAC_GLYPH_POINTS = 14
const macSpan = (GLYPH_HALF * 2 * MAC_POINTS) / MAC_GLYPH_POINTS
const mac = (strength) => (x, y) => (onBar(x, y) ? [0, 0, 0, strength] : [0, 0, 0, 0])

// On Windows the whole tile shows, filling the 16-pixel icon.
const windows = (strength) => (x, y) =>
  onBar(x, y) ? [...WHITE, strength] : onTile(x, y) ? [...TILE, strength] : [0, 0, 0, 0]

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
    writeFileSync(file, png(size, size, render(size, size, span, paint)))
    console.log(file)
  }
}
