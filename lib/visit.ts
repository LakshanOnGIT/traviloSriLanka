// How this visit started: the first page opened and the site that sent the visitor.
// Kept in memory only (no cookie, no browser storage), so it is gone when the tab closes or the
// page reloads, and it leaves the browser only as part of an enquiry the visitor sends.

export type Visit = { landingPage: string; referrer: string };

const UTM = ['utm_source', 'utm_medium', 'utm_campaign'];

/**
 * The visit as our team should see it. Only the path and campaign tags are kept: booking links
 * can carry hotel names and flights, which don't belong here. The referrer is the site name only.
 * A page opened from our own site was not the first one, so nothing is recorded for it.
 */
export function describeVisit(url: string, referrer: string): Visit {
  const here = new URL(url);
  let from = '';
  try {
    from = new URL(referrer).hostname.replace(/^www\./, '');
  } catch {
    // No referrer: typed address, bookmark, or an app that hides it.
  }
  if (from && from === here.hostname.replace(/^www\./, '')) return { landingPage: '', referrer: '' };
  const tags = new URLSearchParams();
  for (const k of UTM) {
    const v = here.searchParams.get(k);
    if (v) tags.set(k, v);
  }
  const query = tags.toString();
  return { landingPage: here.pathname + (query ? `?${query}` : ''), referrer: from };
}

let visit: Visit | null = null;

/** Called once when the site loads (components/site/AnalyticsEvents.tsx). Later calls change nothing. */
export function captureVisit() {
  if (!visit && typeof window !== 'undefined') visit = describeVisit(window.location.href, document.referrer);
}

/** Sent with every enquiry form. */
export const currentVisit = (): Visit => visit ?? { landingPage: '', referrer: '' };
