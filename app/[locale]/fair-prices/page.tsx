import type { Metadata } from 'next';
import { Noto_Sans_Sinhala, Noto_Sans_Tamil } from 'next/font/google';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import FairPriceApp from '@/components/fairprice/FairPriceApp';
import { getFairPriceData } from '@/lib/fairprice/data';
import { OG_LOCALE, pageAlternates } from '@/lib/i18n/config';
import { getI18n, setLocale } from '@/lib/i18n/server';

const sinhala = Noto_Sans_Sinhala({ subsets: ['sinhala'], weight: ['500'], variable: '--font-sinhala', display: 'swap' });
const tamil = Noto_Sans_Tamil({ subsets: ['tamil'], weight: ['500'], variable: '--font-tamil', display: 'swap' });

// Re-read prices from the database at most once an hour.
export const revalidate = 3600;

type Props = { params: { locale: string } };

export function generateMetadata({ params }: Props): Metadata {
  const locale = setLocale(params.locale);
  const { t } = getI18n();
  const alternates = pageAlternates(locale, '/fair-prices');
  return {
    title: t('Fair Prices in Sri Lanka: Tuk-tuk Fares, Prices & Scams'),
    description: t(
      'Check if a tuk-tuk quote is fair, compare PickMe and Uber, see typical prices for entry fees, food and transport, and avoid common tourist scams in Sri Lanka.',
    ),
    alternates,
    openGraph: {
      title: t('Travilo FairPrice: fair prices for travellers in Sri Lanka'),
      description: t('Tuk-tuk fare checker, ride app comparison, price list, scam alerts and phrases to show drivers.'),
      url: alternates.canonical,
      locale: OG_LOCALE[locale],
    },
  };
}

export default async function FairPricesPage({ params }: Props) {
  setLocale(params.locale);
  const { t } = getI18n();
  const data = await getFairPriceData();
  // The notice depends on the figures, not where they come from: bundled data can be checked too.
  const hasSampleFigures = data.fareRules.some((r) => !r.verified_at) || data.prices.some((p) => !p.verified_at);

  return (
    <div className={`min-h-screen bg-sand-100 ${sinhala.variable} ${tamil.variable}`}>
      <SiteHeader active="fair-prices" />

      <header className="relative overflow-hidden bg-lagoon-900 text-white">
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-lagoon-500/25 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative py-12 sm:py-16 grid gap-4">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-saffron-400">Travilo FairPrice</span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">{t('Know the fair price before you pay')}</h1>
          <p className="text-lagoon-100/85 max-w-2xl text-lg">
            {t('Check a tuk-tuk quote, compare it with ride apps, look up everyday prices and learn the scams to avoid.')}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 grid gap-6">
        {hasSampleFigures && (
          <p className="text-sm text-saffron-800 bg-saffron-50 border border-saffron-200 rounded-xl px-4 py-3">
            {t('Some figures are estimates we are still checking. They show the usual range, not an exact price.')}
          </p>
        )}
        <FairPriceApp data={data} />
      </main>

      <SiteFooter />
    </div>
  );
}
