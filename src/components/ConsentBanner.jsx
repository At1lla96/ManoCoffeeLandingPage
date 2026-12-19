import { analyticsConfigured } from '../analytics'
import { setConsent, useConsent } from '../consent'

export default function ConsentBanner() {
  const consent = useConsent()
  const open = consent.choice === null && analyticsConfigured()

  if (!open) return null

  return (
    <aside
      aria-labelledby="consent-title"
      className="fixed inset-x-3 bottom-3 z-[46] rounded-2xl border border-latte/25 bg-forest p-5 text-oat shadow-[0_16px_48px_rgba(0,0,0,0.45)] md:inset-x-auto md:bottom-6 md:right-6 md:w-[26rem]"
    >
      <h2
        id="consent-title"
        className="font-display text-xl leading-snug tracking-wide"
      >
        Insight, only if you want it
      </h2>
      <p className="mt-2 font-sans text-sm leading-relaxed text-latte/80">
        Microsoft Clarity would show us which sections get read — heatmaps and
        anonymous session replays. Nothing loads until you allow it. No ads, no
        data sold. Our{' '}
        <a
          href="cookies"
          className="underline decoration-latte/40 underline-offset-2 hover:text-oat"
        >
          cookie policy
        </a>{' '}
        lists exactly what is stored; Microsoft’s{' '}
        <a
          href="https://privacy.microsoft.com/privacystatement"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-latte/40 underline-offset-2 hover:text-oat"
        >
          privacy statement
        </a>{' '}
        describes what Clarity collects.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setConsent(true)}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-oat px-5 text-sm font-semibold text-forest transition-colors hover:bg-latte focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel-lite"
        >
          Allow analytics
        </button>
        <button
          type="button"
          onClick={() => setConsent(false)}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-latte/60 px-5 text-sm font-semibold text-oat transition-colors hover:border-latte hover:bg-latte/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel-lite"
        >
          Decline analytics
        </button>
      </div>
      <p className="mt-3 font-sans text-xs leading-relaxed text-latte/60">
        You can refuse or withdraw your choice at any time via „Cookie settings”
        in the footer or your browser settings.
      </p>
    </aside>
  )
}
