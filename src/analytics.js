import { CLARITY_ID } from './constants'

// The tag is injected only after an explicit opt-in (see consent.js). No id
// means no tracker, no banner, no third-party request — the default ship state.
const ID = (import.meta.env.VITE_CLARITY_ID || CLARITY_ID || '').trim()

let started = false

export function analyticsConfigured() {
  return ID.length > 0
}

// Same loader as the snippet Microsoft hands out, with one deliberate change:
// it runs only after consent. The `clarity` queue stub goes in first so any
// command issued before the script finishes downloading is replayed instead of
// being lost (that is what the official snippet's `c[a].q` array is for).
export function loadAnalytics() {
  if (!analyticsConfigured() || started || typeof document === 'undefined') return
  started = true

  const w = window
  w.clarity =
    w.clarity ||
    function () {
      ;(w.clarity.q = w.clarity.q || []).push(arguments)
    }

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.clarity.ms/tag/${ID}`
  script.crossOrigin = 'anonymous'
  document.head.append(script)

  // EEA/UK/CH consent signal (enforced by Clarity since Oct 2025): the stub
  // queues this until the real tag arrives, then replays it. Without it
  // Clarity treats the visit as unconsented and fragments the session.
  try {
    w.clarity('consent', true)
  } catch {
    // queued stub is in place; nothing else to do
  }
}

// Clarity cannot be torn down once it runs. Its Privacy API stops storage and
// collection for the rest of this page view; a reload with consent revoked
// simply never injects the tag. A full reload is also what the footer action
// does, so a visitor who revokes is not left half-tracked.
export function stopAnalytics() {
  if (!started || typeof window === 'undefined') return
  const clarity = window.clarity
  if (typeof clarity === 'function') {
    try {
      clarity('consent', false)
    } catch {
      // tag not fully initialised; nothing collected anyway
    }
  }
}
