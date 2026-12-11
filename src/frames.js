import { FRAME_COUNT, frameSrc, frameFallbackSrc } from './constants'

// Module-level decode cache: cache[i] = ImageBitmap | HTMLImageElement | null
export const cache = new Array(FRAME_COUNT).fill(null)

// Eight in flight saturates HTTP/2 and the decoder workers without asking
// for all 201 decodes at once.
const CONCURRENCY = 8
// The poster frame paints instantly (see Hero); this eager slice (keyframes
// + first frames) is what resolves preloadFrames, then the pumps keep going
// until the sequence is fully loaded and decoded in the background.
const EAGER_SLICE = 40
const WATCHDOG_MS = 12000
// Every 10th frame loads first, so even mid-load scrubbing has a coarse frame
// within 5 steps of any position.
const KEYFRAME_STEP = 10

const inFlight = new Set()

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = async () => {
      try {
        await img.decode()
      } catch {
        // decode() rejects on some browsers; drawImage still works.
      }
      resolve(img)
    }
    img.onerror = () => reject(new Error(`failed: ${url}`))
    img.src = url
  })
}

// Decode off the main thread via fetch + createImageBitmap; fall back to a
// plain <img> decode (older Safari has no AVIF bitmap support), then to the
// WebP twin of the frame.
async function decodeFrame(i, priority) {
  const url = frameSrc(i)
  if (typeof createImageBitmap === 'function' && typeof fetch === 'function') {
    try {
      const res = await fetch(url, { priority })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const bitmap = await createImageBitmap(await res.blob())
      return bitmap
    } catch {
      // fall through to <img> decoding
    }
  }
  try {
    return await loadImage(url)
  } catch {
    const fb = frameFallbackSrc(i)
    if (fb) {
      try {
        return await loadImage(fb)
      } catch {
        return null
      }
    }
    return null
  }
}

function loadFrame(i, priority = 'low') {
  if (cache[i] || inFlight.has(i)) return Promise.resolve(Boolean(cache[i]))
  inFlight.add(i)
  return decodeFrame(i, priority)
    .then((frame) => {
      inFlight.delete(i)
      if (!frame) return false
      // All decoded frames stay resident: evicting ahead-of-scroll frames
      // (and re-decoding on demand) made fast scrolls jump between sparse
      // keyframes — a slideshow, not a scrub. Memory is the accepted cost
      // (201 bitmaps ≈ 350 MB mobile sets, ~1.1 GB at desktop 1600w).
      cache[i] = frame
      return true
    })
    .catch(() => {
      inFlight.delete(i)
      return false
    })
}

// Hero reports the frame it is drawing. Kept for API compatibility; with
// every frame resident there is nothing to prune.
export function setActiveFrame() {}

// Load order: keyframes first (coarse scrub works at once), then the eager
// slice, then every remaining frame in sequence order.
function buildOrder() {
  const seen = new Set()
  const order = []
  const push = (i) => {
    if (!seen.has(i)) {
      seen.add(i)
      order.push(i)
    }
  }
  for (let i = 0; i < FRAME_COUNT; i += KEYFRAME_STEP) push(i)
  for (let i = 0; i < EAGER_SLICE; i++) push(i)
  const eagerCount = order.length
  for (let i = 0; i < FRAME_COUNT; i++) push(i)
  return { order, eagerCount }
}

// Preloads the whole sequence through a bounded queue in the background.
// Resolves after the eager slice (keyframes + first frames) so App learns
// whether the sets exist at all; the pumps keep loading the rest regardless.
// Resolves `true` if the images actually exist, `false` if /frames*/ is missing.
export function preloadFrames(onProgress) {
  return new Promise((resolve) => {
    const { order, eagerCount } = buildOrder()
    let cursor = 0
    let eagerAttempted = 0
    let ok = 0
    let settled = false

    const finish = () => {
      if (settled) return
      settled = true
      clearTimeout(watchdog)
      resolve(ok > 0)
    }

    const watchdog = setTimeout(finish, WATCHDOG_MS)

    const pump = async () => {
      while (cursor < order.length) {
        const pos = cursor++
        const i = order[pos]
        const eager = pos < eagerCount
        const loaded = await loadFrame(i, eager ? 'high' : 'low')
        if (loaded) ok++
        if (eager) {
          eagerAttempted++
          if (!settled && onProgress)
            onProgress(Math.min(1, eagerAttempted / eagerCount))
          if (eagerAttempted >= eagerCount) finish()
        }
      }
    }

    for (let c = 0; c < CONCURRENCY; c++) pump()
  })
}

// Nearest already-loaded frame, so scrubbing never flashes black while the
// frames around the scroll position are still decoding.
export function nearestFrame(index) {
  if (cache[index]) return cache[index]
  for (let d = 1; d < FRAME_COUNT; d++) {
    if (cache[index - d]) return cache[index - d]
    if (cache[index + d]) return cache[index + d]
  }
  return null
}
