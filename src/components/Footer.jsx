import { COMPANY, LEGAL_LINKS, SOCIALS } from '../constants'
import { analyticsConfigured } from '../analytics'
import { clearConsent } from '../consent'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer id="visit" className="border-t border-latte/20 bg-forest px-6 py-20 text-oat md:px-16">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
        <div>
          <span className="font-display text-2xl tracking-wide">mano</span>
          <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-latte">
            Specialty coffee, cold-brewed and precision-poured. Roasted in-house,
            served slow.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-caramel-lite">
            Visit
          </h3>
          <p className="mt-4 font-sans text-sm leading-relaxed text-latte">
            14 Fabricii Street
            <br />
            Timișoara, Romania
          </p>
          <a
            href="https://maps.google.com/?q=Fabricii+14+Timi%C8%99oara"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block font-sans text-sm font-medium text-oat underline decoration-caramel underline-offset-4 hover:text-latte"
          >
            Open in Maps →
          </a>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-caramel-lite">
            Hours
          </h3>
          <ul className="mt-4 space-y-2 font-sans text-sm text-latte">
            <li className="flex justify-between gap-8">
              <span>Mon – Fri</span>
              <span className="tabular-nums">7:30 – 19:00</span>
            </li>
            <li className="flex justify-between gap-8">
              <span>Saturday</span>
              <span className="tabular-nums">8:30 – 19:00</span>
            </li>
            <li className="flex justify-between gap-8">
              <span>Sunday</span>
              <span className="tabular-nums">9:00 – 17:00</span>
            </li>
          </ul>
          <div className="mt-6 flex gap-5 font-sans text-sm font-medium">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-latte transition-colors hover:text-oat"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl border-t border-latte/10 pt-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="font-sans text-xs leading-relaxed text-latte/60">
            <p className="text-latte/80">
              © {YEAR} {COMPANY.name} — All rights reserved.
            </p>
            <address className="mt-3 not-italic" data-clarity-mask="true">
              <span className="block">
                CUI {COMPANY.cui} · Reg. Com. {COMPANY.regCom}
              </span>
              <span className="block">
                Registered office: {COMPANY.street}, {COMPANY.city}
              </span>
              <span className="block">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="underline decoration-latte/30 underline-offset-2 transition-colors hover:text-latte"
                >
                  {COMPANY.email}
                </a>
                <span className="mx-1.5 text-latte/40" aria-hidden="true">
                  ·
                </span>{' '}
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}
                  className="tabular-nums underline decoration-latte/30 underline-offset-2 transition-colors hover:text-latte"
                >
                  {COMPANY.phone}
                </a>
              </span>
            </address>
          </div>

          <nav aria-label="Consumer information" className="max-w-sm">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-xs">
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    {...(l.internal
                      ? {}
                      : { target: '_blank', rel: 'noreferrer' })}
                    className="text-latte/80 underline decoration-latte/30 underline-offset-2 transition-colors hover:text-oat"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="https://reclamatiisal.anpc.ro/"
              target="_blank"
              rel="noreferrer"
              aria-label="ANPC — Soluționarea Alternativă a Litigiilor (SAL)"
              className="mt-4 inline-flex h-[50px] w-[250px] max-w-full items-center justify-center overflow-hidden rounded-md bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel-lite"
            >
              <img
                src="legal/sal-pictograma.png"
                alt=""
                width="250"
                height="50"
                loading="lazy"
                className="h-[50px] w-[250px] object-contain"
              />
            </a>
            <p className="mt-2 font-sans text-[11px] leading-relaxed text-latte/75">
              Soluționarea alternativă a litigiilor (SAL) prin ANPC —
              reclamatiisal.anpc.ro
            </p>
            <div className="mt-3 font-sans text-xs leading-relaxed text-latte/70">
              <p>
                {analyticsConfigured()
                  ? 'Analytics and session replay stay off until you allow them. No advertising, no third-party pixels.'
                  : 'This site loads no analytics, advertising or session-replay scripts.'}
              </p>
              {analyticsConfigured() && (
                <button
                  type="button"
                  onClick={clearConsent}
                  className="mt-2 inline-flex min-h-6 items-center underline decoration-latte/30 underline-offset-2 transition-colors hover:text-oat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel-lite"
                >
                  Cookie settings
                </button>
              )}
            </div>
          </nav>
        </div>
      </div>
    </footer>
  )
}
