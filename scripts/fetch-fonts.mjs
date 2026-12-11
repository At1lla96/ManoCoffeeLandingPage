// One-off: self-host Cormorant Garamond + Plus Jakarta Sans as variable fonts.
// Downloads the latin + latin-ext woff2 for each family, writes clean @font-face.
// Run once: node scripts/fetch-fonts.mjs
import { mkdir, writeFile, rm } from 'node:fs/promises'

const FILES = [
  // [url, localName]
  [
    'https://fonts.gstatic.com/s/cormorantgaramond/v21/co3bmX5slCNuHLi8bLeY9MK7whWMhyjYqXtK.woff2',
    'cormorant-latin.woff2',
  ],
  [
    'https://fonts.gstatic.com/s/cormorantgaramond/v21/co3bmX5slCNuHLi8bLeY9MK7whWMhyjYp3tKgS4.woff2',
    'cormorant-latin-ext.woff2',
  ],
  [
    'https://fonts.gstatic.com/s/plusjakartasans/v12/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko20yw.woff2',
    'jakarta-latin.woff2',
  ],
  [
    'https://fonts.gstatic.com/s/plusjakartasans/v12/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko40yyygA.woff2',
    'jakarta-latin-ext.woff2',
  ],
]

const LATIN =
  'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'
const LATIN_EXT =
  'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF'

// Clear old files
await rm('public/fonts', { recursive: true, force: true })
await mkdir('public/fonts', { recursive: true })

for (const [url, name] of FILES) {
  const buf = await fetch(url).then((r) => r.arrayBuffer())
  await writeFile(`public/fonts/${name}`, Buffer.from(buf))
}

const face = (family, weight, file, range) => `@font-face {
  font-family: '${family}';
  font-style: normal;
  font-weight: ${weight};
  font-display: swap;
  src: url(/fonts/${file}) format('woff2');
  unicode-range: ${range};
}`

const css = [
  face('Cormorant Garamond', '300 700', 'cormorant-latin.woff2', LATIN),
  face('Cormorant Garamond', '300 700', 'cormorant-latin-ext.woff2', LATIN_EXT),
  face('Plus Jakarta Sans', '200 800', 'jakarta-latin.woff2', LATIN),
  face('Plus Jakarta Sans', '200 800', 'jakarta-latin-ext.woff2', LATIN_EXT),
].join('\n\n')

await writeFile('src/fonts.css', css + '\n')
console.log(`wrote ${FILES.length} font files + src/fonts.css`)
