import 'server-only';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { DEFAULT_LOCALE, isLocale, type Locale } from './config';
import { MESSAGES } from './messages';
import { makeI18n, type I18n } from './translate';

// The language of the page being rendered, for server components further down the tree.
// React's cache() gives each render its own copy; every page and layout calls setLocale first.
const current = cache(() => ({ locale: DEFAULT_LOCALE as Locale }));

/** Call at the top of every page, layout and generateMetadata under app/[locale]. */
export function setLocale(locale: string): Locale {
  if (!isLocale(locale)) notFound();
  current().locale = locale;
  return locale;
}

/** For a page that exists only in English (guides not yet translated, legal pages). */
export function englishOnly(locale: string) {
  if (locale !== DEFAULT_LOCALE) notFound();
  return setLocale(locale);
}

export const i18nFor = (locale: Locale): I18n => makeI18n(locale, MESSAGES[locale]);

/** The translation helpers for the page being rendered (server components). */
export const getI18n = (): I18n => i18nFor(current().locale);
