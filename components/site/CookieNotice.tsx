'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie } from 'lucide-react';
import { OPEN_COOKIE_SETTINGS, readConsent, saveConsent, type Consent } from '@/lib/consent';
import { useI18n } from '@/lib/i18n/client';

// Small notice in the corner: shown until the visitor chooses, and again from "Cookie settings".
export default function CookieNotice() {
  const [open, setOpen] = useState(false);
  const { t, rich, href } = useI18n();

  useEffect(() => {
    if (readConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
  }, []);

  if (!open) return null;

  const choose = (choice: Consent) => {
    saveConsent(choice);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      // Phones: a slim bar along the bottom edge, so it never covers the hero's buttons.
      // Larger screens: a card in the bottom-left corner.
      className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 text-ink shadow-lift ring-1 ring-sand-200 sm:inset-x-auto sm:bottom-6 sm:left-4 sm:max-w-sm sm:rounded-3xl sm:p-5"
    >
      <p id="cookie-title" className="flex items-center gap-2 font-display text-sm font-extrabold sm:text-base">
        <Cookie size={18} className="text-saffron-500" /> {t('Help us improve the site?')}
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-ink-soft sm:mt-2 sm:text-sm">
        {rich(
          'We’d like to use Google Analytics and Meta (Facebook and Instagram) cookies to see which pages travellers find useful and how well our ads work. We never sell data. <link>Privacy policy</link>',
          {
            link: (c) => (
              <Link href={href('/privacy')} className="font-semibold text-lagoon-700 underline underline-offset-2">
                {c}
              </Link>
            ),
          },
        )}
      </p>
      <div className="mt-3 flex gap-2 sm:mt-4">
        <button
          type="button"
          onClick={() => choose('granted')}
          className="flex-1 rounded-full bg-lagoon-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lagoon-600"
        >
          {t('Allow')}
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="flex-1 rounded-full border-2 border-sand-200 px-4 py-2.5 text-sm font-semibold transition-colors hover:border-lagoon-600"
        >
          {t('No thanks')}
        </button>
      </div>
    </div>
  );
}
