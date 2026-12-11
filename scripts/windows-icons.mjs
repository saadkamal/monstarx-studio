/**
 * Draws the app's Windows icon and its Microsoft Store tiles from the logo's
 * geometry:
 *
 *   node scripts/windows-icons.mjs
 *
 * - build/icon-windows.png, which electron-builder turns into the .ico of
 *   the app, its installer and its shortcuts. A Mac icon leaves a wide margin
 *   around its tile, as macOS expects. On Windows the tile fills the icon,
 *   with the gentler corners Windows 11 uses, so the icon is as large as its
 *   neighbours on the taskbar.
 * - build/appx, the tiles and logos of the Store package (MSIX) at the
 *   scales and target sizes Windows picks from. electron-builder indexes them
 *   with makepri when it builds the package.
 * - build/store, the logos uploaded with the Store listing in Partner
 *   Center: the 1:1 box art and the tile icon, the X on a tile that fills
 *   the whole image.
 */

import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { onBar, onTile, png, render, TILE, TILE_HALF, WHITE } from './logo.mjs'

const build = resolve(import.meta.dirname, '..', 'build')

/** The tile's corners, as a share of its width. */
const ROUNDNESS = 0.16

/**
 * The X on its tile, with the tile covering `fill` of the image's height and
 * nothing around it, for any width.
 */
function tile(width, height, fill) {
  const span = (TILE_HALF * 2) / fill
  return png(
    width,
    height,
    render(width, height, span, (x, y) =>
      onTile(x, y, TILE_HALF, ROUNDNESS)
        ? onBar(x, y)
          ? [...WHITE, 1]
          : [...TILE, 1]
        : [0, 0, 0, 0],
    ),
  )
}

// The app's icon: the tile with a two per cent margin.
writeFileSync(join(build, 'icon-windows.png'), tile(256, 256, 0.96))

// The Store package's images. Square44x44Logo is the icon in the Start
// menu, the taskbar and the app list; the target sizes are drawn for those
// places at their pixel sizes, plated and unplated alike.
const appx = join(build, 'appx')
rmSync(appx, { recursive: true, force: true })
mkdirSync(appx, { recursive: true })
const images = [
  // [name, width at 100%, height at 100%, share of the height the tile covers]
  ['StoreLogo', 50, 50, 0.96],
  ['Square44x44Logo', 44, 44, 0.96],
  ['SmallTile', 71, 71, 0.62],
  ['Square150x150Logo', 150, 150, 0.5],
  ['Wide310x150Logo', 310, 150, 0.5],
  ['LargeTile', 310, 310, 0.5],
]
for (const [name, width, height, fill] of images) {
  for (const scale of [100, 200, 400]) {
    const w = Math.round((width * scale) / 100)
    const h = Math.round((height * scale) / 100)
    writeFileSync(join(appx, `${name}.scale-${scale}.png`), tile(w, h, fill))
  }
}
for (const size of [16, 24, 32, 48, 256]) {
  const image = tile(size, size, 0.96)
  writeFileSync(join(appx, `Square44x44Logo.targetsize-${size}.png`), image)
  writeFileSync(join(appx, `Square44x44Logo.targetsize-${size}_altform-unplated.png`), image)
}

/** The X with the tile's colour to every edge, the X covering `fill` of the height. */
function fullBleed(size, fill) {
  return png(
    size,
    size,
    render(size, size, (TILE_HALF * 2) / fill, (x, y) =>
      onBar(x, y) ? [...WHITE, 1] : [...TILE, 1],
    ),
  )
}
const store = join(build, 'store')
mkdirSync(store, { recursive: true })
writeFileSync(join(store, 'box-art-2160.png'), fullBleed(2160, 0.9))
writeFileSync(join(store, 'tile-300.png'), fullBleed(300, 0.9))

console.log(`${build}/icon-windows.png, ${appx} and ${store}`)
