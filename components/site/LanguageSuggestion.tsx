'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { OTHER_LOCALES, basePath, isTranslatedPath, type Locale } from '@/lib/i18n/config';
import { useI18n } from '@/lib/i18n/client';
import { trackEvent } from '@/lib/analytics';
import { LANG_CHOICE_KEY, pathIn } from '@/components/site/LanguageSwitcher';

// Written in the language offered, because the visitor is still on the English page.
const OFFER: Record<Exclude<Locale, 'en'>, { text: string; go: string; close: string }> = {
  de: { text: 'Diese Seite gibt es auch auf Deutsch.', go: 'Auf Deutsch lesen', close: 'Schließen' },
  ru: { text: 'Эта страница есть на русском языке.', go: 'Читать по-русски', close: 'Закрыть' },
  fr: { text: 'Cette page existe aussi en français.', go: 'Lire en français', close: 'Fermer' },
  pl: { text: 'Ta strona jest też po polsku.', go: 'Czytaj po polsku', close: 'Zamknij' },
};

/**
 * On an English page, offers the visitor's own language once, if the browser asks for one we
 * have and this page is translated. Never redirects; closing it or choosing a language is remembered.
 */
export default function LanguageSuggestion() {
  const { locale } = useI18n();
  const pathname = usePathname() || '/';
  const [offer, setOffer] = useState<Exclude<Locale, 'en'> | null>(null);

  useEffect(() => {
    if (locale !== 'en' || !isTranslatedPath(basePath(pathname))) return setOffer(null);
    try {
      if (localStorage.getItem(LANG_CHOICE_KEY)) return;
    } catch {
      return;
    }
    const wanted = (navigator.languages?.length ? navigator.languages : [navigator.language])
      .map((l) => l.slice(0, 2).toLowerCase())
      .find((l) => l === 'en' || (OTHER_LOCALES as string[]).includes(l));
    if (wanted && wanted !== 'en') setOffer(wanted as Exclude<Locale, 'en'>);
  }, [locale, pathname]);

  if (!offer) return null;
  const words = OFFER[offer];
  const choose = (value: string) => {
    try {
      localStorage.setItem(LANG_CHOICE_KEY, value);
    } catch {
      /* private mode */
    }
  };

  return (
    <div lang={offer} className="fixed inset-x-0 top-[72px] z-40 border-b border-saffron-300/40 bg-saffron-100 text-ink shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 text-sm sm:px-6 lg:px-8">
        <span className="flex-1">{words.text}</span>
        <a
          href={pathIn(offer, pathname)}
          hrefLang={offer}
          onClick={() => {
            choose(offer);
            trackEvent('language_switch', { event_category: 'suggestion', event_label: offer });
          }}
          className="rounded-full bg-lagoon-800 px-4 py-1.5 font-semibold text-white hover:bg-lagoon-700"
        >
          {words.go}
        </a>
        <button
          type="button"
          aria-label={words.close}
          onClick={() => {
            choose('en');
            setOffer(null);
            trackEvent('language_suggestion_closed', { event_category: 'suggestion', event_label: offer });
          }}
          className="rounded-full p-1.5 hover:bg-saffron-200"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
