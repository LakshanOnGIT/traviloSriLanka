// Languages of the site. English lives at the root (/transfers); every other language has a
// prefix (/de/transfers). Middleware maps the root to the hidden /en tree (middleware.ts).

export const LOCALES = ['en', 'de', 'ru', 'fr', 'pl'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
export const OTHER_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE) as Exclude<Locale, 'en'>[];

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  ru: 'Русский',
  fr: 'Français',
  pl: 'Polski',
};

/** Open Graph / BCP 47 region form. */
export const OG_LOCALE: Record<Locale, string> = { en: 'en_GB', de: 'de_DE', ru: 'ru_RU', fr: 'fr_FR', pl: 'pl_PL' };

/** Date and number formatting per language. */
export const INTL_LOCALE: Record<Locale, string> = { en: 'en-GB', de: 'de-DE', ru: 'ru-RU', fr: 'fr-FR', pl: 'pl-PL' };

export const isLocale = (v: unknown): v is Locale => typeof v === 'string' && (LOCALES as readonly string[]).includes(v);

/**
 * Pages that exist in every language. A link to any other page goes to the English page,
 * so a translated page never links to a half-translated one.
 */
export const TRANSLATED_PATHS = ['/', '/transfers', '/beach-parties', '/fair-prices', '/about'] as const;

const splitPath = (href: string) => {
  const i = href.search(/[?#]/);
  return i === -1 ? [href, ''] : [href.slice(0, i), href.slice(i)];
};

/** Strip a language prefix: "/de/transfers" -> "/transfers". */
export function basePath(pathname: string): string {
  const [, first, ...rest] = pathname.split('/');
  if (isLocale(first)) return `/${rest.join('/')}`.replace(/\/$/, '') || '/';
  return pathname || '/';
}

export const isTranslatedPath = (path: string) => (TRANSLATED_PATHS as readonly string[]).includes(basePath(splitPath(path)[0]));

/** The URL of an internal page in a language: localizedHref('de', '/transfers#book') -> "/de/transfers#book". */
export function localizedHref(locale: Locale, href: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const [path, suffix] = splitPath(href);
  const base = basePath(path);
  if (locale === DEFAULT_LOCALE || !isTranslatedPath(base)) return `${base}${suffix}`;
  return `/${locale}${base === '/' ? '' : base}${suffix}`;
}

/** Next.js metadata `alternates` for a page: its canonical URL in this language plus hreflang links. */
export function pageAlternates(locale: Locale, path: string) {
  return { canonical: localizedHref(locale, path), languages: languageAlternates(path) };
}

/** hreflang alternates for a page in every language (Next.js metadata `alternates.languages`). */
export function languageAlternates(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (!isTranslatedPath(path)) return out;
  for (const l of LOCALES) out[l] = localizedHref(l, path);
  out['x-default'] = path;
  return out;
}
