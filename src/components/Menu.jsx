import { useState } from 'react'
import { MENU } from '../constants'

export default function Menu() {
  const [active, setActive] = useState(0)
  const cat = MENU[active]

  // Standard ARIA tabs keyboard model: arrows move, Home/End jump.
  const onTabKeyDown = (e) => {
    const last = MENU.length - 1
    let next = null
    if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1
    else if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    if (next === null) return
    e.preventDefault()
    setActive(next)
    document.getElementById(`menu-tab-${next}`)?.focus()
  }

  return (
    <section
      id="menu"
      data-nav-theme="light"
      className="relative z-10 -mt-12 scroll-mt-24 rounded-t-[40px] bg-oat px-6 pb-24 pt-20 text-forest md:px-16 md:pb-32 md:pt-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-caramel-ink">
              Signature Menu
            </span>
            <h2 className="mt-4 max-w-xl font-display text-5xl leading-[1.05] tracking-tight md:text-6xl">
              Crafted to order, always.
            </h2>
          </div>
          <p className="max-w-xs font-sans text-sm leading-relaxed text-forest/70">
            One espresso origin, one filter origin, both changed weekly. Oat,
            almond and lactose-free milk available.
          </p>
        </div>

        <div className="relative -mx-6 mt-12 md:mx-0">
          <div className="overflow-x-auto px-6 [scrollbar-width:none] md:px-0 [&::-webkit-scrollbar]:hidden">
            <div
              role="tablist"
              aria-label="Menu categories"
              onKeyDown={onTabKeyDown}
              className="flex w-max gap-1 border-b border-forest/10 pb-px md:w-full md:flex-wrap"
            >
              {MENU.map((c, i) => (
                <button
                  key={c.name}
                  id={`menu-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="menu-panel"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel ${
                    i === active
                      ? 'border-b-2 border-caramel-ink text-caramel-ink'
                      : 'border-b-2 border-transparent text-forest/70 hover:text-forest'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-oat via-oat/80 to-transparent md:hidden"
            aria-hidden="true"
          />
        </div>

        <div
          id="menu-panel"
          role="tabpanel"
          aria-labelledby={`menu-tab-${active}`}
          tabIndex={0}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
        >
          <p className="mt-8 max-w-lg font-sans text-sm leading-relaxed text-forest/70">
            {cat.lead}
          </p>

          <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {cat.items.map((item) => (
              <article key={item.name} className="group">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-display text-xl leading-tight transition-colors group-hover:text-caramel-ink">
                    {item.name}
                  </h3>
                  <span className="min-w-6 flex-1 border-b border-dotted border-forest/25" />
                  <span className="font-sans text-sm font-semibold tabular-nums text-caramel-ink">
                    €{item.price}
                  </span>
                </div>
                <p className="mt-1 font-sans text-sm leading-relaxed text-forest/70">
                  {item.note}
                </p>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-14 border-t border-forest/10 pt-6 font-sans text-xs leading-relaxed text-forest/70">
          Card and cash · Oat, almond and soy milk +€0.50 · Prices include VAT ·
          Ask the bar for today’s espresso and filter origins.
        </p>
      </div>
    </section>
  )
}
