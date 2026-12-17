/**
 * Marks English text in data (tours, routes, FAQs, error messages) for translation without
 * translating it here: the string is returned as it is, and the component that shows it calls
 * t(value). `npm run i18n:check` collects every m('…') and t('…') string.
 */
export const m = (english: string) => english;
