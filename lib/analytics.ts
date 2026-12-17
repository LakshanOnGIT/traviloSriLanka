import { metaTrack, pixelEventFor } from '@/lib/meta-pixel';

export const GA_ID = 'G-BF1J7GH05Y';

// GA4 helper: safe to call even if gtag is not loaded yet.
// Contact clicks and leads also go to the Meta Pixel, which only runs when the visitor allowed cookies.
export const trackEvent = (action: string, params: Record<string, unknown> = {}) => {
  const meta = pixelEventFor(action, params);
  if (meta) metaTrack(meta.name, meta.data);
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', action, params);
  } else if (process.env.NODE_ENV === 'development') {
    console.warn('gtag not available, event not tracked:', action, params);
  }
};
