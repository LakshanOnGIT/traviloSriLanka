import type { Metadata } from 'next';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import PartiesApp from '@/components/parties/PartiesApp';
import { partyEvents } from '@/lib/parties/data';
import { partyFaqs } from '@/lib/parties/faqs';
import FaqList from '@/components/site/FaqList';
import SectionHeading from '@/components/home/SectionHeading';
import { OG_LOCALE, pageAlternates } from '@/lib/i18n/config';
import { getI18n, setLocale } from '@/lib/i18n/server';
import { BookWithUs } from '@/components/guides/GuideParts';
import { breadcrumbLd, faqLd, ldGraph } from '@/lib/site';

type Props = { params: { locale: string } };

export function generateMetadata({ params }: Props): Metadata {
  const locale = setLocale(params.locale);
  const { t } = getI18n();
  const alternates = pageAlternates(locale, '/beach-parties');
  return {
    title: { absolute: t('Mirissa Parties Tonight: Beach Parties, DJs & Events | Travilo') },
    description: t(
      'What’s on tonight in Mirissa and nearby: Monday Funday, The Secret Pearl, Doctor’s House and more, with times, entry fees, next dates and a safe ride home.',
    ),
    alternates,
    openGraph: {
      title: t('Beach parties on Sri Lanka’s south coast | Travilo'),
      description: t('Weekly party nights, DJs and events in Mirissa and along the south coast, with booking and a safe ride home.'),
      url: alternates.canonical,
      locale: OG_LOCALE[locale],
    },
  };
}

export default function BeachPartiesPage({ params }: Props) {
  const locale = setLocale(params.locale);
  const { t, href } = getI18n();

  // lib/parties/faqs.ts holds English; shown and sent as FAQPage data in the page's language.
  const faqs = partyFaqs.map((f) => ({ q: t(f.q), a: t(f.a) }));

  // Dated events as schema.org Events, so search engines can show them.
  const eventsLd = partyEvents
    .filter((e) => e.status === 'confirmed' && e.start)
    .map((e) => ({
      '@type': 'Event',
      name: t(e.name),
      inLanguage: locale,
      startDate: e.start,
      ...(e.end ? { endDate: e.end } : {}),
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: { '@type': 'Place', name: t(e.venue), address: { '@type': 'PostalAddress', addressLocality: t(e.place), addressCountry: 'LK' } },
      ...(e.links[0] ? { url: e.links[0].url } : {}),
    }));

  return (
    <div className="min-h-screen bg-lagoon-950">
      <SiteHeader active="parties" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldGraph(
            breadcrumbLd([{ name: t('Beach parties'), path: href('/beach-parties') }], { home: t('Home'), homePath: href('/') }),
            { ...faqLd(faqs), inLanguage: locale },
            ...eventsLd,
          ),
        }}
      />
      <PartiesApp />
      <div className="bg-sand-100 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <BookWithUs title={t('Staying on the south coast? We drive you everywhere')} />
        </div>
      </div>
      <section id="faq" className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow={t('Questions')} title={t('Beach parties in Sri Lanka: what people ask')} />
          <FaqList faqs={faqs} />
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
