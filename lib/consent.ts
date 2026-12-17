// Cookie consent for Google Analytics (Google Consent Mode v2) and the Meta Pixel (components/site/MetaPixel.tsx).
// Analytics storage starts denied on every visit; the layout's GA init script
// grants it straight away when this browser said yes before.

export const CONSENT_KEY = 'travilo-consent';
export const OPEN_COOKIE_SETTINGS = 'travilo:cookie-settings';
/** Fired on window after every choice, so the Meta Pixel can load or stop. */
export const CONSENT_CHANGED = 'travilo:consent-changed';

export type Consent = 'granted' | 'denied';

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Private mode or blocked storage: the choice still applies to this page view.
  }
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', { analytics_storage: choice });
  }
  window.dispatchEvent(new Event(CONSENT_CHANGED));
}

// Inline script for the layout, run before gtag's config call.
export function gaInitScript(gaId: string) {
  return `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
try { if (localStorage.getItem('${CONSENT_KEY}') === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' }); } catch (e) {}
// Visits from a developer's own machine are never sent to GA (events still reach window.dataLayer for testing).
if (['localhost', '127.0.0.1', '[::1]'].indexOf(location.hostname) > -1) window['ga-disable-${gaId}'] = true;
gtag('js', new Date());
gtag('config', '${gaId}');`;
}
