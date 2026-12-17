import type { Metadata } from 'next';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import FaqList from '@/components/site/FaqList';
import { GuideHero, SectionTitle } from '@/components/guides/GuideParts';
import TransfersApp from '@/components/transfers/TransfersApp';
import { pageAlternates } from '@/lib/i18n/config';
import { getI18n, setLocale } from '@/lib/i18n/server';
import { transferFaqs } from '@/lib/transfers/faqs';
import { localRouteLabel, routes } from '@/lib/transfers/routes';
import { SITE_URL, breadcrumbLd, faqLd, ldGraph } from '@/lib/site';

type Props = { params: { locale: string } };

export function generateMetadata({ params }: Props): Metadata {
  const locale = setLocale(params.locale);
  const { t } = getI18n();
  return {
    title: { absolute: t('Colombo Airport Transfers to Mirissa, Galle & Ella | Travilo') },
    description: t(
      'Fixed-price private transfers from Colombo airport to Mirissa, Weligama, Matara, Galle, Kandy and Ella. All-inclusive per vehicle, driver named the day before.',
    ),
    // Open Graph (including og:locale) comes from the layout.
    alternates: pageAlternates(locale, '/transfers'),
  };
}

export default function TransfersPage({ params }: Props) {
  const locale = setLocale(params.locale);
  const { t, href } = getI18n();
  const faqs = transferFaqs.map((f) => ({ q: t(f.q), a: t(f.a) }));

  // Each route as a priced service, so search engines can show the price.
  const offersLd = {
    '@type': 'ItemList',
    name: t('Private transfers in Sri Lanka'),
    itemListElement: routes.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        serviceType: t('Private transfer'),
        name: localRouteLabel(r, t),
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'Country', name: 'Sri Lanka' },
        offers: { '@type': 'Offer', price: r.car, priceCurrency: 'USD', url: `${SITE_URL}${href('/transfers')}` },
      },
    })),
  };

  return (
    <div className="min-h-screen bg-sand-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldGraph(
            breadcrumbLd([{ name: t('Transfers'), path: href('/transfers') }], { home: t('Home'), homePath: href('/') }),
            offersLd,
            { ...faqLd(faqs), inLanguage: locale },
          ),
        }}
      />
      <SiteHeader active="taxi" />
      <GuideHero
        crumbs={[{ name: t('Transfers') }]}
        eyebrow={t('Airport and intercity transfers')}
        title={t('Fixed-price transfers, airport to beach')}
        intro={t(
          'Colombo airport to Mirissa, Weligama, Matara, Galle and beyond. One all-inclusive price per vehicle, your driver named the day before, no shop stops.',
        )}
        image="/images/hero-beach.jpeg"
        imageAlt={t("Beach on Sri Lanka's south coast")}
      />
      <TransfersApp />
      <section className="mx-auto grid max-w-3xl gap-5 px-4 py-12 sm:px-6">
        <SectionTitle>{t('Transfer questions')}</SectionTitle>
        <FaqList faqs={faqs} />
      </section>
      <SiteFooter />
    </div>
  );
}
