import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CalendarDays, Car, Clock, Lightbulb, PartyPopper, Scale } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import FaqList from '@/components/site/FaqList';
import { BookWithUs, GuideHero, PlanTripCta, SectionTitle } from '@/components/guides/GuideParts';
import { GUIDE_PATHS, PARTY_TOWNS, bestMonthsFor, destinationBySlug, destinations } from '@/lib/guides';
import { SITE_URL, abs, breadcrumbLd, faqLd, ldGraph } from '@/lib/site';
import { englishOnly } from '@/lib/i18n/server';

type Props = { params: { locale: string; slug: string } };

export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { locale: string } }) =>
  params.locale !== 'en' ? [] : destinations.map((d) => ({ slug: d.slug }));

export function generateMetadata({ params }: Props): Metadata {
  const d = destinationBySlug(params.slug);
  if (!d) return {};
  return {
    title: { absolute: `${d.seoTitle} | Travilo` },
    description: d.seoDescription,
    alternates: { canonical: GUIDE_PATHS.destination(d.slug) },
    openGraph: { title: d.seoTitle, description: d.seoDescription, images: [{ url: d.image, alt: d.imageAlt }] },
  };
}

export default function DestinationPage({ params }: Props) {
  englishOnly(params.locale);
  const d = destinationBySlug(params.slug);
  if (!d) notFound();
  const months = bestMonthsFor(d.slug);
  const nearby = d.nearby.map(destinationBySlug).filter((n): n is NonNullable<typeof n> => !!n);
  const url = `${SITE_URL}${GUIDE_PATHS.destination(d.slug)}`;

  const ld = ldGraph(
    breadcrumbLd([
      { name: 'Destinations', path: GUIDE_PATHS.destinations },
      { name: d.name, path: GUIDE_PATHS.destination(d.slug) },
    ]),
    {
      '@type': 'TouristDestination',
      '@id': `${url}#destination`,
      name: d.name,
      description: d.seoDescription,
      url,
      image: abs(d.image),
      containedInPlace: { '@type': 'Country', name: 'Sri Lanka' },
      includesAttraction: d.thingsToDo.map((t) => ({ '@type': 'TouristAttraction', name: t.name, description: t.detail })),
    },
    {
      '@type': 'Article',
      headline: d.seoTitle,
      description: d.seoDescription,
      image: abs(d.image),
      mainEntityOfPage: url,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      dateModified: '2026-11-21',
      inLanguage: 'en',
    },
    faqLd(d.faqs),
  );

  return (
    <div className="min-h-screen bg-sand-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <SiteHeader active="destinations" />
      <GuideHero
        crumbs={[{ name: 'Destinations', href: GUIDE_PATHS.destinations }, { name: d.name }]}
        eyebrow={`${d.region} · Sri Lanka`}
        title={`${d.name} travel guide`}
        intro={d.tagline}
        image={d.image}
        imageAlt={d.imageAlt}
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:px-8">
        <main className="grid content-start gap-12">
          <section className="grid gap-4 text-lg leading-relaxed text-ink-soft">
            {d.intro.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </section>

          <section className="grid gap-5">
            <SectionTitle id="things-to-do">Things to do in {d.name}</SectionTitle>
            <ol className="grid gap-4">
              {d.thingsToDo.map((t, i) => (
                <li key={t.name} className="flex gap-4 rounded-2xl bg-white p-5 shadow-card ring-1 ring-sand-200">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-saffron-400 font-display font-extrabold text-ink">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold text-ink">{t.name}</h3>
                    <p className="mt-1 leading-relaxed text-ink-soft">{t.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid gap-5">
            <SectionTitle id="getting-there">How to get to {d.name}</SectionTitle>
            <div className="overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-sand-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-lagoon-900 text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">From</th>
                    <th className="px-4 py-3 font-semibold">By road</th>
                  </tr>
                </thead>
                <tbody>
                  {d.gettingThere.map((g) => (
                    <tr key={g.from} className="border-t border-sand-200 align-top">
                      <td className="px-4 py-3 font-semibold text-ink">{g.from}</td>
                      <td className="px-4 py-3 text-ink-soft">
                        {g.time}
                        {g.note && <span className="block text-xs text-ink-faint">{g.note}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-ink-soft">
              Times are typical for a private car and change with traffic.{' '}
              <Link href="/#taxi" className="font-semibold text-lagoon-700 underline decoration-saffron-400 underline-offset-2">
                Book a transfer or driver
              </Link>{' '}
              or{' '}
              <Link href="/fair-prices" className="font-semibold text-lagoon-700 underline decoration-saffron-400 underline-offset-2">
                check fair tuk-tuk fares
              </Link>
              .
            </p>
          </section>

          <section className="grid gap-5">
            <SectionTitle id="tips">Tips for visiting {d.name}</SectionTitle>
            <ul className="grid gap-3">
              {d.tips.map((t) => (
                <li key={t} className="flex gap-3 text-ink-soft">
                  <Lightbulb size={20} className="mt-0.5 shrink-0 text-saffron-500" />
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </section>

          <BookWithUs title={`Getting to ${d.name} and around`} />

          <section className="grid gap-5">
            <SectionTitle id="faq">{d.name}: questions travellers ask</SectionTitle>
            <FaqList faqs={d.faqs} />
          </section>
        </main>

        {/* Quick facts and onward links */}
        <aside className="grid content-start gap-5 lg:sticky lg:top-24">
          <div className="grid gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
            <h2 className="font-display text-lg font-extrabold text-ink">At a glance</h2>
            <Fact icon={<CalendarDays size={18} />} label="Best time" value={d.bestTime} />
            <Fact icon={<Clock size={18} />} label="How long" value={d.howLong} />
            {d.gettingThere[0] && <Fact icon={<Car size={18} />} label={`From ${d.gettingThere[0].from}`} value={d.gettingThere[0].time} />}
            {months.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-sand-200 pt-4">
                {months.map((m) => (
                  <Link
                    key={m.slug}
                    href={GUIDE_PATHS.month(m.slug)}
                    className="rounded-full bg-lagoon-50 px-3 py-1 text-xs font-semibold text-lagoon-700 hover:bg-lagoon-100"
                  >
                    {m.name.slice(0, 3)}
                  </Link>
                ))}
              </div>
            )}
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron-400 px-5 py-3 font-bold text-ink transition-colors hover:bg-saffron-300"
            >
              Plan a trip here <ArrowRight size={17} />
            </Link>
          </div>

          {PARTY_TOWNS.includes(d.slug) && (
            <Link href="/beach-parties" className="flex items-center gap-3 rounded-3xl bg-lagoon-950 p-5 text-white shadow-card">
              <PartyPopper size={22} className="shrink-0 text-coral-400" />
              <span>
                <span className="block font-semibold">Beach parties nearby</span>
                <span className="text-sm text-lagoon-100/75">What&rsquo;s on each night on the south coast</span>
              </span>
            </Link>
          )}
          <Link href="/fair-prices" className="flex items-center gap-3 rounded-3xl bg-white p-5 shadow-card ring-1 ring-sand-200">
            <Scale size={22} className="shrink-0 text-saffron-600" />
            <span>
              <span className="block font-semibold text-ink">Is that price fair?</span>
              <span className="text-sm text-ink-soft">Tuk-tuk fares, entry fees and scams to avoid</span>
            </span>
          </Link>

          {nearby.length > 0 && (
            <div className="grid gap-3 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
              <h2 className="font-display text-lg font-extrabold text-ink">Nearby</h2>
              {nearby.map((n) => (
                <Link key={n.slug} href={GUIDE_PATHS.destination(n.slug)} className="group flex items-center gap-3">
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                    <Image src={n.image} alt={`${n.name}, Sri Lanka`} fill sizes="56px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink group-hover:text-lagoon-700">{n.name}</span>
                    <span className="text-xs text-ink-faint">{n.region}</span>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </aside>
      </div>

      <PlanTripCta place={d.name} />
      <SiteFooter />
    </div>
  );
}

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 text-saffron-600">{icon}</span>
      <span>
        <span className="block text-xs font-bold uppercase tracking-wider text-ink-faint">{label}</span>
        <span className="text-sm text-ink">{value}</span>
      </span>
    </div>
  );
}
