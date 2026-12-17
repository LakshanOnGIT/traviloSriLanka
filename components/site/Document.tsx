// The <html> document every page shares: fonts, verification and geo tags, organisation data,
// analytics and the cookie notice. Used by app/[locale]/layout.tsx and the root not-found page.
import type { ReactNode } from 'react';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import '@/app/globals.css';
import { GA_ID } from '@/lib/analytics';
import { gaInitScript } from '@/lib/consent';
import CookieNotice from '@/components/site/CookieNotice';
import AnalyticsEvents from '@/components/site/AnalyticsEvents';
import MetaPixel from '@/components/site/MetaPixel';
import LanguageSuggestion from '@/components/site/LanguageSuggestion';
import { I18nProvider } from '@/lib/i18n/client';
import { MESSAGES } from '@/lib/i18n/messages';
import type { Locale } from '@/lib/i18n/config';
import { ldGraph, organizationLd, websiteLd } from '@/lib/site';

// latin-ext for Polish, cyrillic for Russian.
const inter = Inter({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  display: 'swap',
  variable: '--font-body',
});

// No Cyrillic in this face: Russian headings fall back to the body font's family.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  display: 'swap',
  variable: '--font-display',
});

export default function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Google Site Verification */}
        <meta name="google-site-verification" content="kD_J4f8aDbSyE0XffTFsv7FbAl4tFS5X4qkwCSyos3U" />

        {/* Local SEO & Geo Targeting */}
        <meta name="geo.region" content="LK" />
        <meta name="geo.placename" content="Matara" />
        <meta name="geo.position" content="5.9549;80.5550" />
        <meta name="ICBM" content="5.9549, 80.5550" />

        {/* Who we are, for search engines and AI assistants (lib/site.ts). Page-level data is added per page. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldGraph(organizationLd(), websiteLd(locale)) }} />
      </head>
      <body className={`${inter.variable} ${jakarta.variable} font-sans bg-sand-100 text-ink antialiased`}>
        <I18nProvider locale={locale} messages={MESSAGES[locale]}>
          {children}
          <CookieNotice />
          <LanguageSuggestion />
        </I18nProvider>
        {/* Google Analytics (all pages) */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        {/* Consent Mode v2: analytics cookies stay off until the visitor allows them (CookieNotice). */}
        <Script id="ga-init" strategy="afterInteractive">
          {gaInitScript(GA_ID)}
        </Script>
        <AnalyticsEvents />
        {/* Meta Pixel for Facebook and Instagram ads: loads only after "Allow" (lib/meta-pixel.ts). */}
        <MetaPixel />
      </body>
    </html>
  );
}
