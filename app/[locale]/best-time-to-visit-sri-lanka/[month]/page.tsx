import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarHeart, Lightbulb } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import FaqList from '@/components/site/FaqList';
import { BookWithUs, GuideHero, PlanTripCta, RATING_STYLE, SectionTitle } from '@/components/guides/GuideParts';
import { GUIDE_PATHS, destinationBySlug, monthBySlug, monthDescription, months } from '@/lib/guides';
import { SITE_URL, breadcrumbLd, faqLd, ldGraph } from '@/lib/site';
import { englishOnly } from '@/lib/i18n/server';

type Props = { params: { locale: string; month: string } };

export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { locale: string } }) =>
  params.locale !== 'en' ? [] : months.map((m) => ({ month: m.slug }));

export function generateMetadata({ params }: Props): Metadata {
  const m = monthBySlug(params.month);
  if (!m) return {};
  const title = m.seoTitle;
  const description = monthDescription(m);
  return { title: { absolute: `${title} | Travilo` }, description, alternates: { canonical: GUIDE_PATHS.month(m.slug) }, openGraph: { title, description } };
}

export default function MonthPage({ params }: Props) {
  englishOnly(params.locale);
  const m = monthBySlug(params.month);
  if (!m) notFound();
  const i = months.indexOf(m);
  const prev = months[(i + 11) % 12];
  const next = months[(i + 1) % 12];
  const places = m.goTo.map(destinationBySlug).filter((d): d is NonNullable<typeof d> => !!d);
  const url = `${SITE_URL}${GUIDE_PATHS.month(m.slug)}`;

  const ld = ldGraph(
    breadcrumbLd([
      { name: 'Best time to visit', path: GUIDE_PATHS.months },
      { name: m.name, path: GUIDE_PATHS.month(m.slug) },
    ]),
    {
      '@type': 'Article',
      headline: `Sri Lanka in ${m.name}`,
      description: m.verdict,
      mainEntityOfPage: url,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      dateModified: '2026-12-14',
      inLanguage: 'en',
    },
    faqLd(m.faqs),
  );

  return (
    <div className="min-h-screen bg-sand-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <SiteHeader />
      <GuideHero
        crumbs={[{ name: 'Best time to visit', href: GUIDE_PATHS.months }, { name: m.name }]}
        eyebrow="Month by month"
        title={`Sri Lanka in ${m.name}`}
        intro={m.verdict}
        image={places[0]?.image}
        imageAlt={places[0]?.imageAlt}
      />

      <main className="mx-auto grid max-w-5xl gap-12 px-4 py-12 sm:px-6 lg:px-8">
        <section className="grid gap-4 text-lg leading-relaxed text-ink-soft">
          {m.summary.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </section>

        <section className="grid gap-5">
          <SectionTitle>Weather in {m.name} by region</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {m.weather.map((w) => {
              const style = RATING_STYLE[w.rating];
              return (
                <div key={w.region} className="grid gap-2 rounded-2xl bg-white p-5 shadow-card ring-1 ring-sand-200">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-ink">{w.region}</h3>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${style.className}`}>{style.label}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-soft">{w.note}</p>
                </div>
              );
            })}
          </div>
        </section>

        {places.length > 0 && (
          <section className="grid gap-5">
            <SectionTitle>Where to go in {m.name}</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {places.map((d) => (
                <Link key={d.slug} href={GUIDE_PATHS.destination(d.slug)} className="group overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-sand-200">
                  <div className="relative aspect-[16/10]">
                    <Image src={d.image} alt={d.imageAlt} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="grid gap-1 p-4">
                    <h3 className="font-display text-lg font-extrabold text-ink">{d.name}</h3>
                    <p className="text-sm text-ink-soft">{d.tagline}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {m.happenings.length > 0 && (
          <section className="grid gap-5">
            <SectionTitle>What&rsquo;s on in {m.name}</SectionTitle>
            <ul className="grid gap-3">
              {m.happenings.map((h) => (
                <li key={h.name} className="flex gap-3 rounded-2xl bg-white p-5 shadow-card ring-1 ring-sand-200">
                  <CalendarHeart size={20} className="mt-0.5 shrink-0 text-coral-500" />
                  <div>
                    <h3 className="font-semibold text-ink">{h.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{h.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="grid gap-5">
          <SectionTitle>Tips for {m.name}</SectionTitle>
          <ul className="grid gap-3">
            {m.tips.map((t) => (
              <li key={t} className="flex gap-3 text-ink-soft">
                <Lightbulb size={20} className="mt-0.5 shrink-0 text-saffron-500" />
                <span className="leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </section>

        <BookWithUs title={`Travelling in ${m.name}? Let us drive`} />

        <section className="grid gap-5">
          <SectionTitle>Visiting Sri Lanka in {m.name}: questions</SectionTitle>
          <FaqList faqs={m.faqs} />
        </section>

        <nav aria-label="Other months" className="flex flex-wrap justify-between gap-3">
          <Link href={GUIDE_PATHS.month(prev.slug)} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-lagoon-700 shadow-card">
            <ArrowLeft size={16} /> {prev.name}
          </Link>
          <Link href={GUIDE_PATHS.months} className="inline-flex items-center rounded-full px-5 py-2.5 font-semibold text-lagoon-700">
            All months
          </Link>
          <Link href={GUIDE_PATHS.month(next.slug)} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-lagoon-700 shadow-card">
            {next.name} <ArrowRight size={16} />
          </Link>
        </nav>
      </main>

      <PlanTripCta />
      <SiteFooter />
    </div>
  );
}
