# mano coffee

![Mano Coffee hero frame](public/hero-fallback.jpg)

One-page specialty-coffee site for a bar and roastery in Timișoara: a
scroll-scrubbed hero built from 201 frames, Menu, Story, Roastery and Visit
sections. Deployed as a fully static site on **GitHub Pages** — no backend,
no accounts, no payments.

**Live address:** `https://at1lla96.github.io/ManoCoffeeLandingPage/` (see
[Deployment](#deployment-github-pages)).

## See the pour in 3D

The hero is a 201-frame sequence scrubbed by scroll — not a video. Every
scroll position maps to one exact frame, so the pour — the splash, the ice
mid-air, the crema — moves through space as you scroll, forward and
backwards:

| Frame 001 — the pour begins. |
|:--:|
| ![Hero at the first frame](docs/screenshots/hero-start.jpg) |

| Mid-sequence — the splash suspended in mid-air. |
|:--:|
| ![Hero mid-pour splash](docs/screenshots/hero-splash.jpg) |

| Final frame — the pour lands. |
|:--:|
| ![Hero at the final frame](docs/screenshots/hero-final.jpg) |

| Mobile portrait crop — the same pour, reframed for a tall screen. |
|:--:|
| ![Mobile hero](docs/screenshots/mobile.jpg) |

## Legal pages and footer

| `Termeni și condiții` (`/terms`) | Footer with the official ANPC SAL pictogram |
|:--:|:--:|
| ![Termeni și condiții](docs/screenshots/terms.jpg) | ![Footer with ANPC SAL](docs/screenshots/footer.jpg) |

## Features

- **Scroll-scrubbed hero** — 201 AVIF frames scrubbed by scroll with lerp
  smoothing on canvas. The first frame is preloaded from `<head>` and paints
  instantly as a poster; the remaining frames load and decode in the
  background (`fetch` + `createImageBitmap`) and stay resident, so scrubbing
  is frame-exact in both directions.
- **Device-matched frame sets** — desktop 1600w, phone portrait (center-cropped
  540×810, ~2× the effective on-screen resolution of a cover-cropped landscape
  frame) and phone landscape 720w, with the older WebP sets as fallback.
- **Menu** with six categories as an accessible ARIA tab pattern (arrow keys,
  Home/End), **Story** timeline, **Roastery** bean cards.
- **Consent-gated analytics** — Microsoft Clarity (heatmaps, session replay)
  loads only after an explicit opt-in. No tag, cookie or third-party request
  exists before that; refusal is one click, withdrawal is equally easy, and
  Global Privacy Control / Do Not Track are honoured as a standing "no".
- **Legal pages** in Romanian at `/terms`, `/privacy` and `/cookies`, linked
  from the footer, each other and the consent banner. The footer shows full
  trading identity, a link to ANPC, and the official **ANPC SAL pictogram**
  (250×50 box, linked to `https://reclamatiisal.anpc.ro/`), as required by
  Ordinul ANPC nr. 449/2022 as amended by Ordinul ANPC nr. 270/2026. The old
  SOL link was removed — the EU ODR platform closed on 20 July 2025 under
  Regulation (EU) 2024/3228.
- **Self-hosted fonts** (Cormorant Garamond + Plus Jakarta Sans) — no request
  to Google Fonts or any other third party.

## Tech stack

React 19 · Vite 8 · Tailwind CSS v4 · plain JavaScript (JSX). No router
(the three legal pages branch on the path), no animation library — rAF,
canvas and CSS transitions cover the motion. `sharp` is a dev-only dependency used
by the frame-conversion script.

## Run locally

```bash
npm install
cp .env.example .env   # optional: set VITE_CLARITY_ID, see below
npm run dev            # http://localhost:5173
npm run lint
npm run build
npm run preview
```

## Environment variables

No secrets live in this repository. Configuration is injected at build time:

| Variable | Required | Purpose |
|---|---|---|
| `VITE_CLARITY_ID` | no | Microsoft Clarity project id. Empty (the default in `.env.example`) means no tracker, no consent banner and zero third-party requests — a valid ship state. |

- Locally: put it in `.env` (git-ignored).
- On GitHub Pages: set it under **Settings → Secrets and variables → Actions
  → Variables**; the deploy workflow passes it to the build.
- The Clarity tag is never placed in `index.html` — `src/analytics.js`
  injects it only after opt-in, so the consent gate cannot be bypassed.

## Analytics, consent and privacy

- The choice is stored locally (`localStorage`, key `mano-consent`, version
  2 — choice, banner version and ISO timestamp, as evidence under Legea nr.
  219/2026); nothing is set or sent before consent.
- The banner offers **Allow analytics** and **Decline analytics** at the same
  level and size, no pre-ticked options. The footer's
  **Cookie settings** button withdraws/resets the choice at any time, as
  simply as it was given (Legea nr. 219/2026, in force 22 Nov 2026; deadline
  22 Mar 2027).
- After opt-in the site sends Clarity's EEA consent signal
  (`clarity('consent', true)`; `false` on withdrawal).
- Footer address block is masked in replays (`data-clarity-mask`).
- `/cookies` lists every cookie/storage item (`_clck`, `_clsk`, Microsoft
  third-party cookies, `mano-consent`) with purpose and lifetime;
  `/privacy` documents purposes, legal bases, processors (Microsoft and
  GitHub, Inc. for GitHub Pages hosting), international transfers, retention
  and GDPR rights; `/terms` covers operator identity, informational nature of
  the menu and prices, acceptable use, liability limits, copyright, consumer
  protection/SAL, Romanian law and the closure of the SOL/ODR platform.

## Frames

201 frames, three AVIF sets generated from a 1920×1080 PNG sequence:

| Set | Size | Total | Used for |
|---|---|---|---|
| `public/frames-avif/` | 1600×900 q50 | 9.5 MB | desktop |
| `public/frames-mobile/` | 540×810 q48 (center crop) | 4.4 MB | coarse pointer + portrait |
| `public/frames-mobile-land/` | 720×405 q48 | 3.1 MB | coarse pointer / small viewport, landscape |
| `public/frames-hd/` · `frames-sm/` | WebP 1152w / 640w | 7.3 / 3.6 MB | fallback (no AVIF decode, `saveData`) |

To regenerate: place the 201 PNGs in `./source-frames/` (git-ignored) and run
`node scripts/convert-frames.mjs`. Entry always starts at the top of the page
(`public/scroll-top.js` disables browser scroll restoration), and all
internal URLs are relative — project pages are served from a subpath, which
is why `vite.config.js` sets `base: './'`. Frame directories carry one-year
immutable cache headers where the host supports them; on re-encode, bump the
directory name instead of overwriting files.

## Content placeholders — read before launching

`src/constants.js` holds the trading identity (`COMPANY`: legal name, CUI,
trade-register number, registered office, email, phone) and `SOCIALS`. They
are **intentional placeholders** and must be replaced with the real registered
data before public launch — the legal pages render the same values and show a
"provisional data" notice while the CUI and trade-register number are
placeholders. Hosting is documented in `/privacy` as GitHub, Inc. (GitHub
Pages); update it if the site moves to another host. The legal texts cover
Romanian requirements (GDPR, Legea nr. 506/2004 as amended by Legea nr.
219/2026, OUG nr. 34/2014, Legea nr. 363/2007, Legea nr. 193/2000, OG nr.
38/2015, ANPC SAL orders) but are not a substitute for legal review of the
final company data.

## Deployment (GitHub Pages)

1. Push `main` to GitHub.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. The workflow in `.github/workflows/deploy-pages.yml` runs `npm ci`,
   builds, copies `index.html` to `404.html` (so direct visits to
   `/terms`, `/privacy` and `/cookies` render the app instead of the stock
   Pages 404 — they answer with a 404 status), and deploys.
4. Optional: set the `VITE_CLARITY_ID` repository variable (above) to enable
   analytics in production.

GitHub Pages cannot send custom response headers, so the Content-Security-
Policy ships as a `<meta>` tag in `index.html` (allowing only same-origin
assets plus the Clarity hosts, and only ever loaded after opt-in). HSTS and
`frame-ancestors` are unavailable on Pages; add a custom domain/CDN in front
if those are required.

## Project structure

```
index.html                  entry, preloads, CSP meta, scroll-top script
public/
  frames-*/                 AVIF + WebP frame sets (201 each)
  fonts/                    self-hosted woff2 (latin + latin-ext)
  legal/sal-pictograma.png  official ANPC SAL pictogram (201×50, shown 250×50)
  scroll-top.js             force entry at the top of the page
src/
  constants.js              beats, menu content, COMPANY, legal links, frame profiles
  frames.js                 background decode queue (keyframes first, then all)
  consent.js                versioned consent store (localStorage)
  analytics.js              consent-gated Clarity loader
  components/               Hero, Nav, Menu, Story, Roastery, Footer,
                            ConsentBanner, LegalPage
docs/screenshots/           README captures taken with /browse
scripts/
  convert-frames.mjs        PNG sequence → AVIF frame sets (sharp)
  fetch-fonts.mjs           font download helper
.github/workflows/
  deploy-pages.yml          GitHub Pages build + deploy
```

## Security notes

Static site: no auth, payments, uploads, database or API keys — there is
nothing to authenticate to and only `.env` (git-ignored, or the Actions
variable) holds configuration. `.env.example` documents the single optional
variable with an empty placeholder value.
