import { useEffect, useState } from 'react'

const LINKS = [
  ['Menu', '#menu'],
  ['Story', '#story'],
  ['Craft', '#craft'],
  ['Visit', '#visit'],
]

export default function Nav() {
  const [light, setLight] = useState(false)

  // The bar crosses light and dark sections, so it samples whichever section
  // sits under it and swaps its material + text colour instead of vanishing.
  useEffect(() => {
    const sections = ['menu', 'story', 'craft', 'visit']
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    let raf = 0
    const update = () => {
      raf = 0
      const probe = 58
      let theme = 'dark'
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= probe) {
          theme = el.dataset.navTheme || 'dark'
        }
      }
      setLight(theme === 'light')
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav
        className={`mx-3 mt-3 flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:mx-4 sm:mt-4 sm:px-6 sm:py-3 ${
          light ? 'glass-light' : 'glass'
        }`}
      >
        <a
          href="#top"
          className={`font-display text-xl tracking-wide transition-colors duration-500 ${
            light ? 'text-forest' : 'text-oat'
          }`}
        >
          mano
        </a>

        <div
          className={`flex items-center gap-4 text-[13px] font-medium transition-colors duration-500 sm:gap-6 sm:text-sm ${
            light ? 'text-forest/65' : 'text-latte'
          }`}
        >
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`inline-flex min-h-6 items-center py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                light
                  ? 'hover:text-forest focus-visible:outline-forest'
                  : 'hover:text-oat focus-visible:outline-oat'
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
