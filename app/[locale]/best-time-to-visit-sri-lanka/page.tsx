import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import FaqList from '@/components/site/FaqList';
import { BookWithUs, GuideHero, PlanTripCta, RATING_STYLE, SectionTitle } from '@/components/guides/GuideParts';
import { GUIDE_PATHS, destinationBySlug, months } from '@/lib/guides';
import { breadcrumbLd, faqLd, ldGraph } from '@/lib/site';
import { englishOnly } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Best Time to Visit Sri Lanka: Weather Month by Month',
  description:
    'When to visit Sri Lanka: which coast is sunny each month, the two monsoons, hill country weather, festivals and wildlife seasons, with a guide for every month.',
  alternates: { canonical: GUIDE_PATHS.months },
};

const REGIONS = ['West & south coast', 'Hill country', 'East coast', 'North & Cultural Triangle'] as const;

const faqs = [
  {
    q: 'When is the best time to visit Sri Lanka?',
    a: 'December to March is best for the west and south coasts, the hill country and the Cultural Triangle. April to September is best for the east coast (Trincomalee, Arugam Bay). Because the two monsoons hit different sides of the island, somewhere is dry in every month.',
  },
  {
    q: 'What are the monsoon months in Sri Lanka?',
    a: 'The south-west monsoon brings rain to the west, south and hill country from about May to September. The north-east monsoon brings rain to the east and north from about November to February. October and November, and to a lesser extent March and April, have inter-monsoon showers across the island.',
  },
  {
    q: 'Is it worth visiting Sri Lanka in the rainy season?',
    a: 'Often, yes. Rain usually comes in short, heavy bursts rather than all day, prices are lower and sites are quieter. Choose the coast that is in its dry season and keep a flexible plan.',
  },
];

export default function BestTimePage({ params }: { params: { locale: string } }) {
  englishOnly(params.locale);
  const ld = ldGraph(breadcrumbLd([{ name: 'Best time to visit', path: GUIDE_PATHS.months }]), faqLd(faqs));

  return (
    <div className="min-h-screen bg-sand-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <SiteHeader />
      <GuideHero
        crumbs={[{ name: 'Best time to visit' }]}
        eyebrow="Weather and seasons"
        title="Best time to visit Sri Lanka, month by month"
        intro="Two monsoons arrive at different times on opposite sides of the island, so there is always a dry coast. Here is where the weather is good each month, and what is on."
        image="/images/hero-beach.jpeg"
        imageAlt="Beach on Sri Lanka's south coast"
      />

      <main className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:px-8">
        <section className="grid gap-5">
          <SectionTitle>Weather at a glance</SectionTitle>
          <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[640px] overflow-hidden rounded-2xl bg-white text-left text-sm shadow-card ring-1 ring-sand-200">
              <thead className="bg-lagoon-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Month</th>
                  {REGIONS.map((r) => (
                    <th key={r} className="px-4 py-3 font-semibold">{r}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {months.map((m) => (
                  <tr key={m.slug} className="border-t border-sand-200">
                    <td className="px-4 py-2.5">
                      <Link href={GUIDE_PATHS.month(m.slug)} className="font-semibold text-lagoon-700 hover:underline">
                        {m.name}
                      </Link>
                    </td>
                    {REGIONS.map((r) => {
                      const w = m.weather.find((x) => x.region === r);
                      const style = w ? RATING_STYLE[w.rating] : null;
                      return (
                        <td key={r} className="px-4 py-2.5">
                          {style && <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${style.className}`}>{style.label}</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-5">
          <SectionTitle>Sri Lanka, month by month</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {months.map((m) => (
              <Link
                key={m.slug}
                href={GUIDE_PATHS.month(m.slug)}
                className="group grid gap-2 rounded-3xl bg-white p-5 shadow-card ring-1 ring-sand-200 transition-shadow hover:shadow-lift"
              >
                <h3 className="font-display text-xl font-extrabold text-ink">Sri Lanka in {m.name}</h3>
                <p className="text-sm text-ink-soft">{m.verdict}</p>
                <p className="text-xs text-ink-faint">
                  Go to: {m.goTo.slice(0, 4).map((s) => destinationBySlug(s)?.name ?? s).join(', ')}
                </p>
                <span className="inline-flex items-center gap-1.5 pt-1 text-sm font-bold text-lagoon-700">
                  Read more <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <BookWithUs title="Whatever the month, we drive you to the dry side" />

        <section className="grid max-w-3xl gap-5">
          <SectionTitle>Questions about the weather</SectionTitle>
          <FaqList faqs={faqs} />
        </section>
      </main>

      <PlanTripCta />
      <SiteFooter />
    </div>
  );
}
