import { useSyncExternalStore } from 'react'

// Consent is the single source of truth for "may we load the analytics tag".
// Nothing else decides it: the banner writes it, the footer can reopen it, and
// App only reacts to `analytics`.
const KEY = 'mano-consent'
// Version 2 (Legea nr. 219/2026): stores the choice together with the moment
// it was expressed (ISO timestamp) and the banner version as evidence.
const VERSION = 2

const listeners = new Set()

function readStored() {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || data.v !== VERSION || typeof data.analytics !== 'boolean') {
      return null
    }
    return { analytics: data.analytics, at: data.at || null }
  } catch {
    return null
  }
}

// Global Privacy Control (and the older Do Not Track header) are treated as a
// standing "no": no banner, no tag. The footer can still grant it explicitly.
function privacySignal() {
  if (typeof navigator === 'undefined') return false
  return (
    navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === '1' ||
    window.doNotTrack === '1'
  )
}

function build() {
  const stored = readStored()
  if (stored) {
    return {
      choice: stored.analytics ? 'granted' : 'denied',
      analytics: stored.analytics,
      at: stored.at,
      gpc: false,
    }
  }
  if (privacySignal()) {
    return { choice: 'denied', analytics: false, at: null, gpc: true }
  }
  return { choice: null, analytics: false, at: null, gpc: false }
}

let snapshot = build()

function emit() {
  for (const fn of listeners) fn()
}

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function getConsent() {
  return snapshot
}

export function useConsent() {
  return useSyncExternalStore(subscribe, getConsent, getConsent)
}

export function setConsent(granted) {
  const at = new Date().toISOString()
  try {
    window.localStorage.setItem(
      KEY,
      JSON.stringify({ v: VERSION, analytics: !!granted, at }),
    )
  } catch {
    // Private mode or blocked storage: the choice still applies to this visit.
  }
  snapshot = {
    choice: granted ? 'granted' : 'denied',
    analytics: !!granted,
    at,
    gpc: false,
  }
  emit()
}

// "Cookie settings" in the footer: drop the stored answer and ask again.
export function clearConsent() {
  try {
    window.localStorage.removeItem(KEY)
  } catch {
    // nothing to clear
  }
  snapshot = { choice: null, analytics: false, at: null, gpc: false }
  emit()
}
