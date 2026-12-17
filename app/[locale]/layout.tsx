import type { Metadata } from 'next';
import Document from '@/components/site/Document';
import { LOCALES, OG_LOCALE, OTHER_LOCALES } from '@/lib/i18n/config';
import { i18nFor, setLocale } from '@/lib/i18n/server';
import { SITE_URL } from '@/lib/site';

export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = setLocale(params.locale);
  const { t } = i18nFor(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      template: '%s | Travilo',
      default: t('Sri Lanka Private Tours, Airport Transfers & Travel Guide | Travilo'),
    },
    description: t(
      'Private Sri Lanka tours with your own driver, Colombo airport transfers and south coast beach parties, plus free guides to places, weather and prices.',
    ),
    applicationName: 'Travilo Sri Lanka',
    authors: [{ name: 'Travilo Sri Lanka', url: SITE_URL }],
    creator: 'Travilo Sri Lanka',
    publisher: 'Travilo Sri Lanka',
    referrer: 'origin-when-cross-origin',
    formatDetection: { email: false, address: false, telephone: false },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    manifest: '/site.webmanifest',
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[locale],
      alternateLocale: [OG_LOCALE.en, ...OTHER_LOCALES.map((l) => OG_LOCALE[l])].filter((l) => l !== OG_LOCALE[locale]),
      siteName: 'Travilo Sri Lanka',
      title: t('Travilo Sri Lanka: private tours, transfers and travel guides'),
      description: t(
        'Private tours with your own driver, airport transfers, tailor-made trips and free Sri Lanka travel guides from a local team.',
      ),
      images: [
        {
          url: '/og/hero-sigiriya.jpeg',
          width: 1200,
          height: 630,
          alt: t('Sigiriya rock fortress in Sri Lanka'),
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      images: ['/og/hero-sigiriya.jpeg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default function LocaleLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  const locale = setLocale(params.locale);
  return <Document locale={locale}>{children}</Document>;
}
