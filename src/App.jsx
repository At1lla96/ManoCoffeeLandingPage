import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Sequence from './components/Sequence'
import Menu from './components/Menu'
import Story from './components/Story'
import Roastery from './components/Roastery'
import ConsentBanner from './components/ConsentBanner'
import LegalPage from './components/LegalPage'
import Footer from './components/Footer'
import { preloadFrames } from './frames'
import { loadAnalytics, stopAnalytics } from './analytics'
import { useConsent } from './consent'

function App() {
  const [framesOk, setFramesOk] = useState(true)
  const consent = useConsent()

  // /privacy and /cookies are static legal pages (no router dependency):
  // on those paths the frame sequence is never preloaded and the one-pager
  // is replaced by the legal text. GitHub Pages has no rewrites; the deploy
  // workflow copies index.html to 404.html so direct visits to these paths
  // still serve the app (with a 404 status). endsWith() instead of
  // startsWith() because project pages live under a subpath (/repo/privacy).
  const rawPath = typeof window !== 'undefined' ? window.location.pathname : ''
  const path = rawPath.replace(/\/+$/, '')
  const legalType = path.endsWith('/privacy')
    ? 'privacy'
    : path.endsWith('/cookies')
      ? 'cookies'
      : null

  // No loading screen: the hero paints its preloaded first frame immediately
  // (see Hero) while preloadFrames streams the sequence in the background.
  // framesOk only flips to false if the frame sets are missing entirely, in
  // which case Hero switches to the static fallback photo.
  useEffect(() => {
    if (legalType) return undefined
    // Backup for public/scroll-top.js (which runs before first paint): never
    // start the hero mid-animation because of a restored scroll position.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (!window.location.hash && window.scrollY !== 0) window.scrollTo(0, 0)
    let mounted = true
    preloadFrames().then((ok) => {
      if (mounted && !ok) setFramesOk(false)
    })
    return () => {
      mounted = false
    }
  }, [legalType])

  // The analytics tag exists only inside this branch: no consent, no request.
  useEffect(() => {
    if (consent.analytics) loadAnalytics()
    else stopAnalytics()
  }, [consent.analytics])

  if (legalType) {
    return (
      <>
        <LegalPage type={legalType} />
        <ConsentBanner />
      </>
    )
  }

  return (
    <>
      <ConsentBanner />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero framesOk={framesOk} />
        <Sequence />
        <Menu />
        <Story />
        <Roastery />
        <Footer />
      </main>
    </>
  )
}

export default App
