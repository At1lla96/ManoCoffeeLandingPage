import { BEANS } from '../constants'

const CRAFT = [
  ['Water', 'Remineralised to 90 ppm, 94 °C, balanced for clarity.'],
  ['Extraction', '18 g in, 36 g out, 26 seconds — every shot, every time.'],
  ['Milk', 'Whole, slow-steamed to 60 °C for velvety micro-foam.'],
]

export default function Roastery() {
  return (
    <section
      id="craft"
      data-nav-theme="light"
      className="relative z-10 -mt-12 scroll-mt-24 rounded-t-[40px] bg-oat px-6 pb-24 pt-20 text-forest md:px-16 md:pb-32 md:pt-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-caramel-ink">
              Sourced with intent
            </span>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
              Green coffee, roasted weekly in small batches.
            </h2>
            <p className="mt-6 max-w-md font-sans leading-relaxed text-forest/65">
              We buy single-origin lots from smallholder farms, cup every roast,
              and dial each bag to its brightest expression. Nothing sits on the
              shelf longer than seven days.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {CRAFT.map(([k, v]) => (
              <div key={k} className="border-t border-forest/15 pt-6">
                <h3 className="font-display text-2xl text-forest">{k}</h3>
                <p className="mt-2 max-w-md font-sans leading-relaxed text-forest/65">
                  {v}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 border-t border-forest/15 pt-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h3 className="font-display text-3xl tracking-tight md:text-4xl">
              This week on the shelf
            </h3>
            <p className="font-sans text-sm text-forest/70">
              Whole bean or ground to your brewer · 250 g, roasted Tuesdays
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {BEANS.map((bean) => (
              <article
                key={bean.name}
                className="flex flex-col justify-between rounded-3xl bg-forest p-6 text-oat"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-caramel-lite">
                    {bean.country}
                  </p>
                  <h4 className="mt-3 font-display text-3xl tracking-tight">
                    {bean.name}
                  </h4>
                  <p className="mt-1 font-sans text-xs uppercase tracking-[0.15em] text-latte/60">
                    {bean.process}
                  </p>
                  <p className="mt-5 font-sans text-sm leading-relaxed text-latte">
                    {bean.notes}
                  </p>
                </div>
                <div className="mt-8 flex items-end justify-between border-t border-latte/15 pt-4">
                  <span className="font-sans text-xs uppercase tracking-[0.25em] text-latte/70">
                    250 g
                  </span>
                  <span className="font-sans text-sm font-semibold tabular-nums text-oat">
                    €{bean.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
