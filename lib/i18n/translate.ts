// The translation function shared by server and client code.
//
// Text is keyed by its English wording: t('Book your transfer') returns the German, Russian,
// French or Polish text from lib/i18n/messages/<locale>.json, or the English when there is
// none. `npm run i18n:check` lists every English string the code uses that has no translation.
import { Fragment, createElement, type ReactNode } from 'react';
import { INTL_LOCALE, localizedHref, type Locale } from './config';

export type Messages = Record<string, string>;
export type Vars = Record<string, string | number>;

export const fill = (text: string, vars?: Vars) =>
  vars ? text.replace(/\{(\w+)\}/g, (all, k: string) => (k in vars ? String(vars[k]) : all)) : text;

/** Rich text: tags such as <b>…</b> or <link>…</link> in a message are rendered by the given functions. */
function rich(text: string, tags: Record<string, (chunk: string) => ReactNode>): ReactNode {
  const out: ReactNode[] = [];
  const re = /<(\w+)>(.*?)<\/\1>/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const render = tags[m[1]];
    out.push(createElement(Fragment, { key: out.length }, render ? render(m[2]) : m[2]));
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/**
 * Plural forms a translation of a plural(...) message holds, separated by "|", in this order.
 * Russian and Polish need three: 1 ночь | 2 ночи | 5 ночей.
 */
export const PLURAL_FORMS: Record<Locale, string[]> = {
  en: ['one', 'other'],
  de: ['one', 'other'],
  fr: ['one', 'other'],
  ru: ['one', 'few', 'many'],
  pl: ['one', 'few', 'many'],
};

export type I18n = {
  locale: Locale;
  /** Translate an English string; {name} placeholders are filled from vars. */
  t: (english: string, vars?: Vars) => string;
  /** Translate a string holding <tag>…</tag> parts, rendering each tag with its function. */
  rich: (english: string, tags: Record<string, (chunk: string) => ReactNode>, vars?: Vars) => ReactNode;
  /**
   * A message that depends on a count: plural(n, '{n} night', '{n} nights'). {n} is filled in.
   * The translation is keyed by the second (English plural) form.
   */
  plural: (n: number, one: string, other: string, vars?: Vars) => string;
  /** The link to an internal page in this language (English for pages not yet translated). */
  href: (path: string) => string;
  /** Intl locale for dates and numbers, e.g. "de-DE". */
  intl: string;
};

export function makeI18n(locale: Locale, messages: Messages): I18n {
  const t = (english: string, vars?: Vars) => fill(messages[english] || english, vars);
  const rules = new Intl.PluralRules(INTL_LOCALE[locale]);
  const plural = (n: number, one: string, other: string, vars?: Vars) => {
    const all = { n, ...vars };
    const forms = messages[other]?.split('|');
    if (!forms) return fill(n === 1 ? one : other, all);
    const order = PLURAL_FORMS[locale];
    const i = order.indexOf(rules.select(n));
    return fill(forms[i === -1 ? order.length - 1 : Math.min(i, forms.length - 1)].trim(), all);
  };
  return {
    locale,
    t,
    plural,
    rich: (english, tags, vars) => rich(t(english, vars), tags),
    href: (path) => localizedHref(locale, path),
    intl: INTL_LOCALE[locale],
  };
}
