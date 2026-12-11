/**
 * Draws the app's Windows icon from the logo's geometry, and writes it to
 * build/icon-windows.png, which electron-builder turns into the .ico of the
 * app, its installer and its shortcuts:
 *
 *   node scripts/windows-icons.mjs
 *
 * A Mac icon leaves a wide margin around its tile, as macOS expects. On
 * Windows the tile fills the icon, with the gentler corners Windows 11 uses,
 * so the icon is as large as its neighbours on the taskbar.
 */

import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { onBar, onTile, png, render, TILE, TILE_HALF, WHITE } from './logo.mjs'

const SIZE = 256
/** The tile's corners, as a share of its width. */
const ROUNDNESS = 0.16
/** The margin around the tile, as a share of the icon. */
const MARGIN = 0.02

const span = (TILE_HALF * 2) / (1 - MARGIN * 2)
const paint = (x, y) =>
  onTile(x, y, TILE_HALF, ROUNDNESS) ? (onBar(x, y) ? [...WHITE, 1] : [...TILE, 1]) : [0, 0, 0, 0]

const file = resolve(import.meta.dirname, '..', 'build', 'icon-windows.png')
writeFileSync(file, png(SIZE, SIZE, render(SIZE, SIZE, span, paint)))
console.log(file)
