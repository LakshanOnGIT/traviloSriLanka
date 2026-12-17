import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Gem, MapPin, PartyPopper, Scale } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import FaqList from '@/components/site/FaqList';
import { GuideHero, PlanTripCta, SectionTitle } from '@/components/guides/GuideParts';
import { GUIDE_PATHS, destinations, travelFaqs } from '@/lib/guides';
import { SITE_URL, breadcrumbLd, faqLd, ldGraph } from '@/lib/site';
import { englishOnly } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Sri Lanka Travel Guide: Visas, Money, Transport & Tips',
  description:
    'A practical Sri Lanka travel guide from a local team: visas and arrival, money, getting around, safety, etiquette, weather and the best places to go.',
  alternates: { canonical: GUIDE_PATHS.hub },
};

const quickFacts: [string, string][] = [
  ['Currency', 'Sri Lankan rupee (LKR)'],
  ['Languages', 'Sinhala and Tamil; English is widely used in tourism'],
  ['Time zone', 'UTC +5:30'],
  ['Driving', 'On the left'],
  ['Visa', 'Most visitors need an ETA before arrival'],
  ['Emergency', 'Police 119 · Ambulance 1990'],
];

const sections = [
  { href: GUIDE_PATHS.destinations, icon: MapPin, title: 'Destinations', body: 'Sigiriya, Kandy, Ella, Yala, Mirissa, Galle and more.' },
  { href: GUIDE_PATHS.months, icon: CalendarDays, title: 'Best time to visit', body: 'Which coast is dry each month, festivals and wildlife seasons.' },
  { href: '/gems-and-spices', icon: Gem, title: 'Gems & spices', body: 'Gem mines, cinnamon, and buying without the hard sell.' },
  { href: '/fair-prices', icon: Scale, title: 'Fair prices', body: 'Tuk-tuk fare checker, everyday prices and scams to avoid.' },
  { href: '/beach-parties', icon: PartyPopper, title: 'Beach parties', body: 'Weekly party nights and events on the south coast.' },
];

export default function TravelGuidePage({ params }: { params: { locale: string } }) {
  englishOnly(params.locale);
  const allFaqs = travelFaqs.flatMap((t) => t.faqs);
  const ld = ldGraph(
    breadcrumbLd([{ name: 'Sri Lanka travel guide', path: GUIDE_PATHS.hub }]),
    {
      '@type': 'Article',
      headline: 'Sri Lanka travel guide',
      description: metadata.description,
      mainEntityOfPage: `${SITE_URL}${GUIDE_PATHS.hub}`,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      dateModified: '2026-11-21',
      inLanguage: 'en',
    },
    faqLd(allFaqs),
  );

  return (
    <div className="min-h-screen bg-sand-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <SiteHeader />
      <GuideHero
        crumbs={[{ name: 'Sri Lanka travel guide' }]}
        eyebrow="Travel guide"
        title="Sri Lanka travel guide"
        intro="Everything you need before your first trip: visas, money, getting around, staying safe, local customs, the weather and where to go. Written by people who live here."
        image="/images/Sri Lanka Tea.jpeg"
        imageAlt="Tea plantations in Sri Lanka's hill country"
      />

      <main className="mx-auto grid max-w-7xl gap-14 px-4 py-12 sm:px-6 lg:px-8">
        <section className="grid gap-5">
          <SectionTitle>Sri Lanka quick facts</SectionTitle>
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {quickFacts.map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-sand-200">
                <dt className="text-xs font-bold uppercase tracking-wider text-saffron-600">{k}</dt>
                <dd className="mt-1 font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-ink-soft">
            Visa rules change: check the official{' '}
            <a href="https://www.eta.gov.lk" target="_blank" rel="noopener noreferrer" className="font-semibold text-lagoon-700 underline decoration-saffron-400 underline-offset-2">
              Sri Lanka ETA website
            </a>{' '}
            for your nationality before you travel.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {sections.map(({ href, icon: Icon, title, body }) => (
            <Link key={href} href={href} className="group grid gap-2 rounded-3xl bg-lagoon-900 p-6 text-white shadow-card transition-transform hover:-translate-y-0.5">
              <Icon size={24} className="text-saffron-300" />
              <h2 className="font-display text-xl font-extrabold">{title}</h2>
              <p className="text-sm text-lagoon-100/80">{body}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-saffron-300">
                Open <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </section>

        <section className="grid gap-5">
          <SectionTitle>Where to go</SectionTitle>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((d) => (
              <Link key={d.slug} href={GUIDE_PATHS.destination(d.slug)} className="group flex items-center gap-3 rounded-2xl bg-white p-3 shadow-card ring-1 ring-sand-200">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                  <Image src={d.image} alt={`${d.name}, Sri Lanka`} fill sizes="64px" className="object-cover" />
                </span>
                <span>
                  <span className="block font-semibold text-ink group-hover:text-lagoon-700">{d.name}</span>
                  <span className="text-xs text-ink-faint">{d.region}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <div className="grid gap-12 lg:grid-cols-2">
          {travelFaqs.map((t) => (
            <section key={t.topic} className="grid content-start gap-4">
              <SectionTitle>{t.topic}</SectionTitle>
              <FaqList faqs={t.faqs} />
            </section>
          ))}
        </div>
      </main>

      <PlanTripCta />
      <SiteFooter />
    </div>
  );
}
