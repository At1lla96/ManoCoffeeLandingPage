// Visual proof of how the hero transition works: three real frames from the
// sequence (start / middle / end), so visitors can see the pour progress
// frame by frame before they scrub it themselves. Stills use the small WebP
// set — they are thumbnails, the hero itself loads the AVIF sets.
const STILLS = [
  {
    src: 'frames-sm/frame_0001.webp',
    alt: 'Coffee glass before the pour, first frame of the sequence',
    index: '01',
    title: 'The still',
    frame: 'Frame 001',
  },
  {
    src: 'frames-sm/frame_0101.webp',
    alt: 'Espresso splash and ice mid-air, halfway through the sequence',
    index: '02',
    title: 'The splash',
    frame: 'Frame 101',
  },
  {
    src: 'frames-sm/frame_0201.webp',
    alt: 'Finished iced coffee after the pour, last frame of the sequence',
    index: '03',
    title: 'The serve',
    frame: 'Frame 201',
  },
]

const STATS = [
  { value: '201', label: 'Frames in the sequence' },
  { value: '04', label: 'Story beats along the scroll' },
  { value: '00', label: 'Video files — canvas only' },
]

export default function Sequence() {
  return (
    <section
      id="sequence"
      className="border-t border-latte/10 bg-forest px-6 py-24 text-oat md:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-caramel-lite">
          The transition — frame by frame
        </p>
        <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
          A pour in three dimensions
        </h2>
        <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-latte">
          This is not video. Every point of your scroll is mapped to one exact
          frame of the pour, rendered on canvas with parallax depth — a slow
          zoom-through as the sequence advances, and a subtle shift that
          follows your cursor, as if you were looking around the glass.
          Scroll backwards and the splash reassembles; nothing is
          pre-rendered as a clip, the sequence simply follows you.
        </p>

        <div className="mt-12 grid gap-8 border-y border-latte/15 py-8 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-5xl tabular-nums text-caramel-lite">
                {s.value}
              </p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-latte/70">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {STILLS.map((s) => (
            <figure
              key={s.index}
              className="group overflow-hidden rounded-2xl border border-latte/15 bg-black"
            >
              <img
                src={s.src}
                alt={s.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <figcaption className="flex items-center justify-between px-4 py-3 font-sans text-xs uppercase tracking-[0.25em] text-latte/80">
                <span>
                  <span className="text-caramel-lite">{s.index}</span>
                  <span className="mx-2 text-latte/30" aria-hidden="true">
                    /
                  </span>
                  {s.title}
                </span>
                <span className="tabular-nums">{s.frame}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 font-sans text-sm text-latte/70">
          Keep scrolling up and down the hero — the pour follows your scroll,
          frame by frame, in both directions.
        </p>
      </div>
    </section>
  )
}
