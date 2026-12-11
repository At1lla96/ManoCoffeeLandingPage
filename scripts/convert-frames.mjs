// Convert the 201 extracted PNG frames (1920x1080) → AVIF sets.
//
// Usage:
//   1. Extract "coffee assembly pics.zip" into ./source-frames (201 PNGs).
//   2. node scripts/convert-frames.mjs [srcDir] [set]
//
// Sets (directory names are versioned on purpose: bumps get a new immutable
// cache entry, old ones expire on their own):
//   desktop       public/frames-avif        1600x900   AVIF q50 (9.5 MB total)
//   mobile        public/frames-mobile      540x810    AVIF q48 (4.4 MB total)
//                 Center-cropped from the 1920x1080 source. On a portrait
//                 phone a landscape frame is cover-cropped to a ~187px slice
//                 stretched over the screen; the cropped set shows ~373px —
//                 roughly 2x the effective resolution at the same weight.
//   mobile-land   public/frames-mobile-land 720x405    AVIF q48 (3.1 MB total)
//
// The existing WebP sets (frames-hd / frames-sm) stay as the fallback for
// browsers that cannot decode AVIF.
import sharp from 'sharp'
import { readdir, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'

const SRC = process.argv[2] || 'source-frames'
const ONLY = process.argv[3] || null
const CONCURRENCY = 4

const SETS = [
  {
    name: 'desktop',
    dir: 'public/frames-avif',
    quality: 50,
    apply: (s) => s.resize({ width: 1600 }),
  },
  {
    name: 'mobile',
    dir: 'public/frames-mobile',
    quality: 48,
    // 1920x1080 → center 720x1080 crop → 540x810 (2:3 portrait).
    apply: (s) =>
      s.extract({ left: 600, top: 0, width: 720, height: 1080 }).resize(540, 810),
  },
  {
    name: 'mobile-land',
    dir: 'public/frames-mobile-land',
    quality: 48,
    apply: (s) => s.resize({ width: 720 }),
  },
]

const files = (await readdir(SRC)).filter((f) => f.endsWith('.png')).sort()
if (files.length === 0) {
  console.error(`No PNGs in ${SRC} — extract the source zip there first.`)
  process.exit(1)
}

for (const set of SETS) {
  if (ONLY && set.name !== ONLY) continue
  const t0 = Date.now()
  await rm(set.dir, { recursive: true, force: true })
  await mkdir(set.dir, { recursive: true })

  let next = 0
  let done = 0
  const worker = async () => {
    while (next < files.length) {
      const i = next++
      const out = path.join(set.dir, `frame_${String(i + 1).padStart(4, '0')}.avif`)
      await set
        .apply(sharp(path.join(SRC, files[i])))
        .avif({ quality: set.quality, effort: 6, chromaSubsampling: '4:4:4' })
        .toFile(out)
      done++
      if (done % 25 === 0 || done === files.length) {
        console.log(`${set.name}: ${done}/${files.length}`)
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))
  console.log(`${set.name} done in ${Math.round((Date.now() - t0) / 1000)}s → ${set.dir}`)
}
