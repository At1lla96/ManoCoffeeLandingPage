import { STORY } from '../constants'

export default function Story() {
  return (
    <section
      id="story"
      data-nav-theme="dark"
      className="relative z-10 -mt-12 scroll-mt-24 rounded-t-[40px] bg-forest px-6 pb-24 pt-20 text-oat md:px-16 md:pb-32 md:pt-28"
    >
      <div className="mx-auto max-w-6xl">
        <span className="text-xs font-semibold uppercase tracking-[0.35em] text-caramel-lite">
          Our story
        </span>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
          One borrowed roaster, a market stall, and a stubborn idea.
        </h2>

        <div className="mt-14 grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-20">
          <div className="space-y-6 font-sans text-base leading-relaxed text-latte md:text-lg">
            <p>
              In 2019 two friends dragged a borrowed 1 kg roaster into a garage
              on the edge of Timișoara and roasted their first twelve kilos of
              Ethiopian coffee. They sold it at the Saturday market, wrapped in
              paper, with a hand-written brew recipe on the back.
            </p>
            <p>
              The queue got longer. A small roastery followed, then a bar on
              Fabricii Street with eleven seats, a single grinder and no blender
              in sight. We kept the paper bags and the recipes. We added a
              second grinder for decaf and filter, because not every cup should
              cost you sleep.
            </p>
            <p>
              <span className="font-display text-2xl text-oat">Mano</span> means
              hand. Everything here passes through one — sorted, cupped,
              roasted, weighed, poured. That is the whole idea.
            </p>
          </div>

          <ol className="flex flex-col">
            {STORY.timeline.map(([year, title, copy]) => (
              <li
                key={year}
                className="grid grid-cols-[4.5rem_1fr] gap-6 border-t border-caramel/30 py-6 first:border-t-0 first:pt-0"
              >
                <span className="font-display text-2xl leading-none text-caramel-lite tabular-nums">
                  {year}
                </span>
                <div>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-oat">
                    {title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-latte">
                    {copy}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-latte/15 pt-10 md:grid-cols-4">
          {STORY.stats.map(([value, label]) => (
            <div key={label}>
              <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-latte/70">
                {label}
              </dt>
              <dd className="mt-2 font-display text-4xl leading-none text-oat tabular-nums md:text-5xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
