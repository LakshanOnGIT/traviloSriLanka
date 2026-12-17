'use client';
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { DEFAULT_LOCALE, type Locale } from './config';
import { makeI18n, type I18n, type Messages } from './translate';

const Ctx = createContext<I18n>(makeI18n(DEFAULT_LOCALE, {}));

/** Set once in app/[locale]/layout.tsx with that language's messages. */
export function I18nProvider({ locale, messages, children }: { locale: Locale; messages: Messages; children: ReactNode }) {
  const value = useMemo(() => makeI18n(locale, messages), [locale, messages]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** The translation helpers in client components. */
export const useI18n = () => useContext(Ctx);
