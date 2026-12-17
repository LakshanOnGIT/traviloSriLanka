'use client';
import { usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';
import { LOCALES, LOCALE_NAMES, basePath, isTranslatedPath, localizedHref, type Locale } from '@/lib/i18n/config';
import { useI18n } from '@/lib/i18n/client';
import { trackEvent } from '@/lib/analytics';

export const LANG_CHOICE_KEY = 'travilo-lang';

/** Where the same page lives in another language (that language's home page if this page is English-only). */
export function pathIn(locale: Locale, pathname: string) {
  const base = basePath(pathname);
  return localizedHref(locale, isTranslatedPath(base) ? base : '/');
}

function remember(locale: Locale) {
  try {
    localStorage.setItem(LANG_CHOICE_KEY, locale);
  } catch {
    /* private mode */
  }
  trackEvent('language_switch', { event_category: 'nav', event_label: locale });
}

/** Language menu for the header. Plain links: a language change is a full page load. */
export default function LanguageSwitcher({ mobile = false }: { mobile?: boolean }) {
  const { locale, t } = useI18n();
  const pathname = usePathname() || '/';

  if (mobile) {
    return (
      <div className="flex flex-wrap gap-2" aria-label={t('Language')}>
        {LOCALES.map((l) => (
          <a
            key={l}
            href={pathIn(l, pathname)}
            hrefLang={l}
            lang={l}
            aria-current={l === locale ? 'true' : undefined}
            onClick={() => remember(l)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium ${
              l === locale ? 'bg-saffron-400 text-ink' : 'bg-white/10 text-lagoon-50 hover:bg-white/15'
            }`}
          >
            {LOCALE_NAMES[l]}
          </a>
        ))}
      </div>
    );
  }

  return (
    <details className="group relative">
      <summary
        className="flex cursor-pointer list-none items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold uppercase text-lagoon-100/80 hover:text-white [&::-webkit-details-marker]:hidden"
        aria-label={t('Language')}
      >
        <Globe size={16} aria-hidden /> {locale}
      </summary>
      <ul className="absolute right-0 top-full z-50 mt-2 min-w-[10rem] overflow-hidden rounded-xl bg-white py-1 text-ink shadow-lift ring-1 ring-black/5">
        {LOCALES.map((l) => (
          <li key={l}>
            <a
              href={pathIn(l, pathname)}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? 'true' : undefined}
              onClick={() => remember(l)}
              className={`block px-4 py-2 text-sm ${l === locale ? 'bg-sand-100 font-semibold' : 'hover:bg-sand-100'}`}
            >
              {LOCALE_NAMES[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
