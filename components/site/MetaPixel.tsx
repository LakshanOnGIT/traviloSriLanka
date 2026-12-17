'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { CONSENT_CHANGED, readConsent } from '@/lib/consent';
import { META_PIXEL_ID, loadMetaPixel, metaTrack, pixelAllowed, revokeMetaPixel } from '@/lib/meta-pixel';

// Loads the Meta Pixel once the visitor allows cookies, and sends a PageView on every page they open.
// Contact and Lead events come from trackEvent (lib/analytics.ts).
export default function MetaPixel() {
  const pathname = usePathname();
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!META_PIXEL_ID) return;
    const sync = () => {
      const allowed = pixelAllowed(META_PIXEL_ID, window.location.hostname, readConsent());
      if (allowed) loadMetaPixel(META_PIXEL_ID);
      else if (window.fbq) revokeMetaPixel();
      setOn(allowed);
    };
    sync();
    window.addEventListener(CONSENT_CHANGED, sync);
    return () => window.removeEventListener(CONSENT_CHANGED, sync);
  }, []);

  useEffect(() => {
    if (on) metaTrack('PageView');
  }, [on, pathname]);

  return null;
}
