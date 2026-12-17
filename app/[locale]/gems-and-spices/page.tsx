import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Clock, ExternalLink, Gem, HeartHandshake, Leaf, MapPin, MessageCircle, ShieldAlert } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import FaqList from '@/components/site/FaqList';
import { GuideHero, PlanTripCta, SectionTitle } from '@/components/guides/GuideParts';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import { englishOnly } from '@/lib/i18n/server';
import { SITE_URL, breadcrumbLd, faqLd, ldGraph } from '@/lib/site';
import {
  GEMS_SPICES_PATH,
  LAST_CHECKED,
  NO_COMMISSION,
  SOURCES,
  experiences,
  gemRules,
  gemsSpicesFaqs,
  spiceTips,
} from '@/lib/gems-spices';

// English only for now (like the destination guides): /de/gems-and-spices is a 404 and
// links from translated pages come here.
export const metadata: Metadata = {
  title: { absolute: 'Sri Lanka Gems & Spices: Gem Mines, Cinnamon & Buying Safely | Travilo' },
  description:
    'Visit Ratnapura’s gem mines and a cinnamon plantation, buy sapphires without being scammed and know true Ceylon cinnamon. Honest local advice; we take no commission.',
  alternates: { canonical: GEMS_SPICES_PATH },
};

const wa = (text: string) => `https://wa.me/${TRAVILO_WHATSAPP}?text=${encodeURIComponent(text)}`;

export default function GemsSpicesPage({ params }: { params: { locale: string } }) {
  englishOnly(params.locale);
  const ld = ldGraph(
    breadcrumbLd([{ name: 'Gems & spices', path: GEMS_SPICES_PATH }]),
    {
      '@type': 'Article',
      headline: 'Sri Lanka gems and spices: where to see them and how to buy safely',
      description: metadata.description,
      mainEntityOfPage: `${SITE_URL}${GEMS_SPICES_PATH}`,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
    faqLd(gemsSpicesFaqs),
  );

  return (
    <div className="min-h-screen bg-sand-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <SiteHeader active="gems" />
      <GuideHero
        crumbs={[{ name: 'Gems & spices' }]}
        eyebrow="Gems & spices · the honest way"
        title="Sri Lanka’s gems and spices, without the hard sell"
        intro="Watch sapphires come out of a Ratnapura mine, see cinnamon peeled by hand on the south coast, and buy only what you want, at a fair price, from people who are licensed to sell it."
        image="/images/dest-hill.jpeg"
        imageAlt="Green hills of Sri Lanka's wet zone, where the gem country lies"
      />

      {/* The promise */}
      <section className="px-4 pt-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-saffron-200 sm:flex-row sm:items-center sm:p-8">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-saffron-100 text-saffron-700">
            <HeartHandshake size={28} />
          </span>
          <div className="grid gap-1">
            <h2 className="font-display text-xl font-extrabold text-ink">No commission. Ever.</h2>
            <p className="text-ink-soft">{NO_COMMISSION}</p>
          </div>
        </div>
      </section>

      {/* Experiences */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-2">
          <SectionTitle id="trips">Gem and spice trips</SectionTitle>
          <p className="max-w-2xl text-ink-soft">With your own driver, added to any tour or transfer, or as a day out on their own. Tell us your dates and we send a price.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {experiences.map((e) => (
            <article key={e.id} id={e.id} className="grid scroll-mt-24 content-start gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200 sm:p-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-lagoon-50 text-lagoon-700">
                {e.id.startsWith('gem') ? <Gem size={22} /> : <Leaf size={22} />}
              </span>
              <h3 className="font-display text-2xl font-extrabold text-ink">{e.title}</h3>
              <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-faint">
                <span className="inline-flex items-center gap-1"><MapPin size={14} className="text-saffron-600" /> {e.where}</span>
                <span className="inline-flex items-center gap-1"><Clock size={14} className="text-saffron-600" /> {e.length}</span>
              </p>
              <p className="text-ink">{e.body}</p>
              <ul className="grid gap-2 text-sm text-ink-soft">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <BadgeCheck size={16} className="mt-0.5 shrink-0 text-lagoon-600" /> {pt}
                  </li>
                ))}
              </ul>
              <a
                href={wa(e.ask)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-lagoon-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-lagoon-600"
              >
                <MessageCircle size={16} /> Ask for a price
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Buying gems */}
      <section className="bg-lagoon-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6">
          <div className="grid gap-2">
            <SectionTitle id="buying-gems">Buying gems safely</SectionTitle>
            <p className="max-w-2xl text-ink-soft">
              Sri Lanka has some of the world’s finest sapphires, and some of its best-known gem scams. Six rules that keep you on the right side of both.
            </p>
          </div>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {gemRules.map((r, i) => (
              <li key={r.title} className="grid content-start gap-2 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
                <span className="font-display text-sm font-extrabold text-saffron-600">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-lg font-bold text-ink">{r.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{r.body}</p>
              </li>
            ))}
          </ol>
          <p className="flex items-start gap-2 text-sm text-ink-soft">
            <ShieldAlert size={17} className="mt-0.5 shrink-0 text-coral-600" />
            <span>
              More tricks to watch for, from “the temple is closed today” to spice-garden hard sells, are in our{' '}
              <Link href="/fair-prices#scams" className="font-semibold text-lagoon-700 underline underline-offset-2">scam alerts</Link>.
            </span>
          </p>
        </div>
      </section>

      {/* Buying spices */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:px-8">
        <SectionTitle id="buying-spices">Buying spices and cinnamon</SectionTitle>
        <div className="grid gap-4 md:grid-cols-2">
          {spiceTips.map((s) => (
            <div key={s.title} className="grid content-start gap-2 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <Leaf size={18} className="text-lagoon-600" /> {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-3xl gap-5 px-4 pb-4 sm:px-6">
        <SectionTitle>Gems and spices: questions</SectionTitle>
        <FaqList faqs={gemsSpicesFaqs} />
        <div className="grid gap-2 text-sm text-ink-faint">
          <p>Facts checked {LAST_CHECKED}. Fees and export rules change; check them at the counter.</p>
          <ul className="grid gap-1">
            {SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 hover:text-lagoon-700">
                  {s.label} <ExternalLink size={12} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PlanTripCta />
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <Link href="/sri-lanka-travel-guide" className="inline-flex items-center gap-1.5 font-bold text-lagoon-700">
          Sri Lanka travel guide <ArrowRight size={15} />
        </Link>
      </div>
      <SiteFooter />
    </div>
  );
}
