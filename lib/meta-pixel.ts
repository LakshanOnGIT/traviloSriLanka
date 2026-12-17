// Meta Pixel (Facebook and Instagram ads), loaded only after the visitor clicks "Allow" on the cookie notice.
// The pixel ID is public (it appears in the page anyway), so it lives here like GA_ID. NEXT_PUBLIC_META_PIXEL_ID in
// .env.local overrides it at build time; set that to an empty value to build without the pixel.
// Without consent, Meta's script is never requested.
// Nothing a visitor types is ever sent: only page views, and that a contact link or enquiry happened.

import { readConsent } from '@/lib/consent';

export const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '3478667209188324').trim();

const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];
const META_COOKIES = ['_fbp', '_fbc'];

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

/** True only for a real pixel ID, a visitor who said yes, and a page that is not on a developer's own machine. */
export function pixelAllowed(id: string, hostname: string, consent: string | null) {
  return /^\d{10,20}$/.test(id) && consent === 'granted' && !LOCAL_HOSTS.includes(hostname);
}

/** The Meta standard event for one of our GA4 events, or null when Meta doesn't need it. */
export function pixelEventFor(action: string, params: Record<string, unknown> = {}): { name: string; data?: Record<string, unknown> } | null {
  if (action === 'generate_lead') {
    const value = Number(params.value);
    return { name: 'Lead', data: value > 0 ? { value, currency: 'USD' } : undefined };
  }
  if (action === 'contact_whatsapp' || action === 'contact_phone' || action === 'contact_email') {
    return { name: 'Contact', data: { method: action.slice('contact_'.length) } };
  }
  return null;
}

/** Meta's standard loader snippet, written out. Safe to call more than once. */
export function loadMetaPixel(id: string) {
  if (window.fbq) {
    window.fbq('consent', 'grant');
    return;
  }
  const fbq = function (this: unknown) {
    // eslint-disable-next-line prefer-rest-params
    if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments as unknown as unknown[]);
    // eslint-disable-next-line prefer-rest-params
    else fbq.queue.push(arguments);
  } as unknown as Fbq;
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);
  fbq('init', id);
}

/** The visitor changed their mind: stop sending and remove Meta's cookies from this site. */
export function revokeMetaPixel() {
  window.fbq?.('consent', 'revoke');
  const domain = location.hostname.replace(/^www\./, '');
  for (const name of META_COOKIES) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
  }
}

/** Send a standard event, only if the pixel was loaded (that is, the visitor allowed it). */
export function metaTrack(name: string, data?: Record<string, unknown>) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function' && readConsent() === 'granted') {
    if (data) window.fbq('track', name, data);
    else window.fbq('track', name);
  }
}
