// ============================================================================
// ANALYTICS HELPER — Reads site.ANALYTICS_ID.
// Fires safely without crashing if no external analytics script is loaded yet.
// ============================================================================
import { site } from '../data/site';

export function track(eventName, props = {}) {
  try {
    if (typeof window === 'undefined') return;

    // Plausible hook (if Plausible script is added in index.html)
    if (typeof window.plausible === 'function') {
      window.plausible(eventName, { props });
    }

    // Google Analytics gtag hook (if GA4 script is added in index.html)
    if (typeof window.gtag === 'function' && site.ANALYTICS_ID && !site.ANALYTICS_ID.includes('[[')) {
      window.gtag('event', eventName, props);
    }

    // Custom browser event for debugging/testing without console noise
    window.dispatchEvent(
      new CustomEvent('hiba:analytics', { detail: { eventName, props } })
    );
  } catch {
    // Fail silently so analytics never interrupts UX
  }
}
