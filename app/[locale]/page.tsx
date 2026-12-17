import type { Metadata } from 'next';
import HomePage from '@/components/home/HomePage';
import { translatedFaqs } from '@/components/home/faqs';
import { VAN_DAY_RATE_USD, tours } from '@/components/home/data';
import { pageAlternates } from '@/lib/i18n/config';
import { getI18n, setLocale } from '@/lib/i18n/server';
import { SITE_URL, abs, faqLd, ldGraph } from '@/lib/site';

type Props = { params: { locale: string } };

// Title, description and Open Graph come from the layout; the home page adds its canonical and hreflang links.
export function generateMetadata({ params }: Props): Metadata {
  const locale = setLocale(params.locale);
  return {
    alternates: pageAlternates(locale, '/'),
  };
}

export default function Page({ params }: Props) {
  const locale = setLocale(params.locale);
  const { t } = getI18n();

  // Tours as schema.org TouristTrip offers (no ratings: only real, published reviews belong in markup).
  const toursLd = {
    '@type': 'ItemList',
    name: t('Private tours of Sri Lanka'),
    inLanguage: locale,
    itemListElement: tours.map((tour, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'TouristTrip',
        name: t(tour.name),
        description: `${t('{days}-day private tour of Sri Lanka with your own driver.', { days: tour.dayCount })} ${t(tour.highlights)}`,
        image: abs(tour.image),
        provider: { '@id': `${SITE_URL}/#organization` },
        touristType: 'Private',
        offers: {
          '@type': 'Offer',
          price: tour.dayCount * VAN_DAY_RATE_USD,
          priceCurrency: 'USD',
          description: t('Private van and driver for up to 6 people. Hotels and entry tickets extra.'),
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldGraph(toursLd, { ...faqLd(translatedFaqs(t)), inLanguage: locale }) }}
      />
      <HomePage />
    </>
  );
}
