import { useEffect, useRef, useState } from 'react'
import { BEATS, FALLBACK, FRAME_COUNT, frameSrc } from '../constants'
import { nearestFrame, setActiveFrame } from '../frames'

const fade = (p, from, to) => {
  const ramp = 0.07
  if (p <= from || p >= to) return 0
  if (p < from + ramp) return (p - from) / ramp
  if (p < to - ramp) return 1
  return (to - p) / ramp
}

export default function Hero({ framesOk }) {
  const heroRef = useRef(null)
  const canvasRef = useRef(null)
  const targetRef = useRef(0)
  const currentRef = useRef(0)
  const rafRef = useRef(0)
  const lastFrameRef = useRef(-1)
  const drawnRef = useRef(false)
  // Pointer position (-1..1) and its lerped value, for depth parallax.
  const pointerTargetRef = useRef({ x: 0, y: 0 })
  const pointerRef = useRef({ x: 0, y: 0 })
  const [progress, setProgress] = useState(0)
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [firstDrawn, setFirstDrawn] = useState(false)
  const [firstFailed, setFirstFailed] = useState(false)

  // Canvas backing store at devicePixelRatio, capped twice: DPR 2 is beyond
  // what the eye resolves in motion, and a 1920px long edge already exceeds
  // the widest frame set (1600px) — a bigger backing store only adds GPU
  // memory and upscale cost without adding detail.
  useEffect(() => {
    const canvas = canvasRef.current
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      let w = Math.round(canvas.clientWidth * dpr)
      let h = Math.round(canvas.clientHeight * dpr)
      const scale = Math.min(1, 1920 / Math.max(w, h, 1))
      canvas.width = Math.max(1, Math.round(w * scale))
      canvas.height = Math.max(1, Math.round(h * scale))
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  // Scroll → hero-scoped progress, lerped, drawn every frame.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onScroll = () => {
      const el = heroRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const range = rect.height - window.innerHeight
      targetRef.current = range > 0 ? Math.min(1, Math.max(0, -rect.top / range)) : 0
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // Depth parallax: the pointer shifts the frame slightly, as if looking
    // around the glass. Fine pointers only; lerped inside the loop.
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const onPointer = (e) => {
      pointerTargetRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      }
    }
    if (finePointer && !reduced) {
      window.addEventListener('pointermove', onPointer, { passive: true })
    }

    const loop = () => {
      const ease = reduced ? 1 : 0.12
      currentRef.current += (targetRef.current - currentRef.current) * ease
      const p = currentRef.current

      setProgress(Math.round(p * 1000) / 1000)

      if (framesOk) {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        const f = Math.round(p * (FRAME_COUNT - 1))
        if (f !== lastFrameRef.current) {
          lastFrameRef.current = f
          setActiveFrame(f)
        }
        const im = nearestFrame(f)
        // ImageBitmap exposes width/height; HTMLImageElement needs natural*.
        const iw = im && (im.width || im.naturalWidth)
        const ih = im && (im.height || im.naturalHeight)
        if (im && iw && ih && canvas.width > 0) {
          const scale = Math.max(canvas.width / iw, canvas.height / ih)
          const w = iw * scale
          const h = ih * scale
          ctx.clearRect(0, 0, canvas.width, canvas.height)
          ctx.drawImage(im, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
          // Cinematic depth: a slow zoom-through tied to scrub progress plus
          // lerped pointer parallax. Base scale 1.06 keeps the stretched
          // canvas edge-free at every offset. Skipped for reduced motion.
          if (!reduced) {
            const pt = pointerTargetRef.current
            const pp = pointerRef.current
            pp.x += (pt.x - pp.x) * 0.06
            pp.y += (pt.y - pp.y) * 0.06
            const zoom = 1.06 + p * 0.08
            canvas.style.transform = `scale(${zoom}) translate3d(${(-pp.x * 12).toFixed(2)}px, ${(-pp.y * 9 - p * 14).toFixed(2)}px, 0)`
          }
          if (!drawnRef.current) {
            drawnRef.current = true
            setFirstDrawn(true)
          }
        }
      }

      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [framesOk])

  return (
    <section id="top" ref={heroRef} className="relative h-[400vh]">
      <h1 className="sr-only">
        Mano Coffee — specialty coffee bar and roastery in Timișoara
      </h1>
      <div className="sticky top-0 h-viewport overflow-hidden bg-black">
        <canvas ref={canvasRef} className="h-full w-full" />

        {/* Poster frame: preloaded from index.html <head>, so this is the
            first paint — no blank hero, no preloader. object-cover matches
            the canvas cover-crop, so the swap on first draw is seamless. */}
        {!firstDrawn && !firstFailed && (
          <img
            src={frameSrc(0)}
            alt=""
            aria-hidden="true"
            onError={() => setFirstFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              transform: `scale(${reducedMotion ? 1.06 : 1.06 + progress * 0.08})`,
            }}
          />
        )}

        {!framesOk && (
          <img
            src={FALLBACK}
            alt="Mano Coffee"
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              transform: `scale(${reducedMotion ? 1.06 : 1.06 + progress * 0.08})`,
            }}
          />
        )}

        {BEATS.map((b, i) => {
          const o = fade(progress, b.from, b.to)
          if (b.cta) {
            return (
              <div
                key={i}
                className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
                style={{
                  opacity: o,
                  transform: `translateY(${(1 - o) * 24}px)`,
                  pointerEvents: o > 0.5 ? 'auto' : 'none',
                }}
              >
                <h2 className="shadow-hero-display font-display text-5xl tracking-tight text-oat md:text-7xl">
                  {b.title}
                </h2>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#menu"
                    className="rounded-full bg-caramel px-8 py-3 font-sans font-semibold text-oat transition-transform hover:scale-105"
                  >
                    Explore Menu
                  </a>
                  <a
                    href="#visit"
                    className="rounded-full border border-latte px-8 py-3 font-sans font-semibold text-latte transition-colors hover:bg-latte hover:text-forest"
                  >
                    Visit the Bar
                  </a>
                </div>
              </div>
            )
          }
          return (
            <div
              key={i}
              className={`absolute inset-0 flex flex-col justify-center px-6 md:px-16 ${
                b.align === 'right' ? 'items-end text-right' : 'items-start text-left'
              }`}
              style={{ opacity: o, transform: `translateY(${(1 - o) * 24}px)` }}
            >
              {b.label && (
                <span className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-latte/70">
                  {b.label}
                </span>
              )}
              <h2 className="shadow-hero-display max-w-2xl font-display text-5xl leading-[1.05] tracking-tight text-oat md:text-7xl">
                {b.title}
              </h2>
              {b.body && (
                <p className="shadow-hero-text mt-5 max-w-md font-sans text-lg leading-relaxed text-latte">
                  {b.body}
                </p>
              )}
            </div>
          )
        })}

        <div
          className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
          style={{ opacity: Math.max(0, 1 - progress * 4) }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-latte/60">
            Scroll
          </span>
          <span className="block h-8 w-px bg-latte/40" />
        </div>

        {/* Scrub HUD: makes the frame-by-frame transition visible — current
            frame in the sequence and overall progress through the pour. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 bottom-24 md:inset-x-16"
        >
          <div className="flex items-end justify-between gap-4 font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-latte/80">
            <span>
              Frame{' '}
              <span className="tabular-nums text-oat">
                {String(Math.round(progress * (FRAME_COUNT - 1)) + 1).padStart(3, '0')}
              </span>{' '}
              / {FRAME_COUNT}
            </span>
            <span className="hidden sm:block">3D sequence — keep scrolling</span>
            <span className="tabular-nums">{Math.round(progress * 100)}%</span>
          </div>
          <div className="mt-3 h-px bg-latte/25">
            <div
              className="h-full bg-caramel"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-forest" />
      </div>
    </section>
  )
}
