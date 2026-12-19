// Always enter the one-pager at the top: without this, the browser restores
// the previous scroll position on reload and the hero animation appears to
// start mid-sequence instead of from frame 1. Runs synchronously in <head>
// (before first paint) because history.scrollRestoration must be set before
// the browser applies the restored position. Legal pages keep the default
// behaviour, and an explicit in-page hash (e.g. /#menu) is respected.
try {
  var cleanPath = location.pathname.replace(/\/+$/, '')
  var isLegal =
    cleanPath.endsWith('/privacy') ||
    cleanPath.endsWith('/cookies') ||
    cleanPath.endsWith('/terms')
  if (!isLegal && !location.hash) {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }
} catch {}
