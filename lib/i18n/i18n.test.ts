import { describe, expect, it } from 'vitest';
import { collectCatalog, placeholders, tags } from './catalog';
import { MESSAGES } from './messages';
import { OTHER_LOCALES, basePath, languageAlternates, localizedHref } from './config';
import { PLURAL_FORMS, makeI18n } from './translate';

const { strings: catalog, plurals } = collectCatalog(process.cwd());

describe('translations', () => {
  it('finds the strings the site uses', () => {
    expect(catalog.has('Plan my trip')).toBe(true);
  });

  for (const locale of OTHER_LOCALES) {
    it(`has every string in ${locale}`, () => {
      const missing = [...catalog.keys()].filter((en) => !MESSAGES[locale][en]?.trim());
      expect(missing).toEqual([]);
    });

    it(`gives every plural message its forms in ${locale}`, () => {
      const wrong = [...plurals].filter((en) => MESSAGES[locale][en] && MESSAGES[locale][en].split('|').length !== PLURAL_FORMS[locale].length);
      expect(wrong).toEqual([]);
    });

    it(`keeps placeholders and tags in ${locale}`, () => {
      const broken = Object.entries(MESSAGES[locale]).filter(
        ([en, tr]) => placeholders(en).join() !== placeholders(tr).join() || tags(en).join() !== tags(tr).join(),
      );
      expect(broken).toEqual([]);
    });
  }
});

describe('links', () => {
  it('prefixes translated pages and leaves the rest in English', () => {
    expect(localizedHref('de', '/transfers#book')).toBe('/de/transfers#book');
    expect(localizedHref('de', '/')).toBe('/de');
    expect(localizedHref('de', '/#contact')).toBe('/de#contact');
    expect(localizedHref('ru', '/destinations/ella')).toBe('/destinations/ella');
    expect(localizedHref('en', '/de/transfers')).toBe('/transfers');
    expect(localizedHref('fr', 'https://wa.me/1')).toBe('https://wa.me/1');
  });

  it('strips a language prefix', () => {
    expect(basePath('/pl/beach-parties')).toBe('/beach-parties');
    expect(basePath('/pl')).toBe('/');
    expect(basePath('/about')).toBe('/about');
  });

  it('lists hreflang alternates only for translated pages', () => {
    expect(languageAlternates('/transfers')).toMatchObject({ en: '/transfers', de: '/de/transfers', 'x-default': '/transfers' });
    expect(languageAlternates('/privacy')).toEqual({});
  });
});

describe('t', () => {
  const { t } = makeI18n('de', { 'Hello {name}': 'Hallo {name}' });
  it('translates and fills placeholders, falling back to English', () => {
    expect(t('Hello {name}', { name: 'Anna' })).toBe('Hallo Anna');
    expect(t('Untranslated {n}', { n: 2 })).toBe('Untranslated 2');
  });

  it('picks the plural form for the count', () => {
    const ru = makeI18n('ru', { '{n} nights': '{n} ночь|{n} ночи|{n} ночей' });
    expect([1, 2, 5, 21].map((n) => ru.plural(n, '{n} night', '{n} nights'))).toEqual(['1 ночь', '2 ночи', '5 ночей', '21 ночь']);
    expect(makeI18n('en', {}).plural(1, '{n} night', '{n} nights')).toBe('1 night');
  });
});
