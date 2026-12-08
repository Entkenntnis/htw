import fs from 'node:fs'
import fsp from 'node:fs/promises'
import zlib from 'node:zlib'

/** @type {Record<string, import('../data/types.js').MortalCoilLevelMeta>} */
const index = JSON.parse(
  fs.readFileSync(new URL('./mortal-coil-levels.json', import.meta.url), 'utf8')
)

export const maxLevel = Math.max(...Object.keys(index).map(Number)) + 1

const binUrl = new URL('./mortal-coil-levels.bin', import.meta.url)

/** @type {Promise<import('node:fs/promises').FileHandle> | undefined} */
let handlePromise

function openBin() {
  if (!handlePromise) handlePromise = fsp.open(binUrl)
  return handlePromise
}

/** @type {Map<number, import('../data/types.js').MortalCoilLevelData>} */
const cache = new Map()
const CACHE_LIMIT = 8

/**
 * @param {number} n
 * @returns {Promise<import('../data/types.js').MortalCoilLevelData>}
 */
export async function loadLevel(n) {
  const cached = cache.get(n)
  if (cached) {
    // refresh LRU position
    cache.delete(n)
    cache.set(n, cached)
    return cached
  }

  const meta = index[n]
  if (!meta) throw new Error(`unknown mortal coil level ${n}`)

  const fh = await openBin()
  const comp = Buffer.allocUnsafe(meta.length)
  const { bytesRead } = await fh.read(comp, 0, meta.length, meta.offset)
  if (bytesRead !== meta.length) throw new Error('truncated level data')

  const packed = zlib.gunzipSync(comp)
  if (packed.length !== Math.ceil((meta.width * meta.height) / 8)) {
    throw new Error(`corrupt level ${n}`)
  }

  /** @type {import('../data/types.js').MortalCoilLevelData} */
  const level = { width: meta.width, height: meta.height, packed }
  cache.set(n, level)
  if (cache.size > CACHE_LIMIT) {
    const oldest = cache.keys().next()
    if (!oldest.done) cache.delete(oldest.value)
  }
  return level
}

/**
 * @param {Buffer} packed
 * @param {number} i
 */
export function isWallAt(packed, i) {
  return (packed[i >> 3] & (0x80 >> (i & 7))) !== 0
}

/**
 * Reconstruct the old ASCII board string (bridge until the canvas/HTTP rewrite).
 * @param {Buffer} packed
 * @param {number} width
 * @param {number} height
 */
export function packedToBoardStr(packed, width, height) {
  const cells = width * height
  const bytes = Buffer.allocUnsafe(cells)
  for (let i = 0; i < cells; i++) {
    bytes[i] = isWallAt(packed, i) ? 88 /* X */ : 46 /* . */
  }
  return bytes.toString('latin1')
}
