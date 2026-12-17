import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { GuideHero, PlanTripCta } from '@/components/guides/GuideParts';
import { GUIDE_PATHS, destinations } from '@/lib/guides';
import { SITE_URL, abs, breadcrumbLd, ldGraph } from '@/lib/site';
import { englishOnly } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Sri Lanka Destinations: Where to Go and What to See',
  description:
    'Where to go in Sri Lanka: Sigiriya, Kandy, Ella, Yala, Mirissa, Galle and more, with things to do, the best time to go, how long to stay and how to get there.',
  alternates: { canonical: GUIDE_PATHS.destinations },
};

export default function DestinationsPage({ params }: { params: { locale: string } }) {
  englishOnly(params.locale);
  const ld = ldGraph(breadcrumbLd([{ name: 'Destinations', path: GUIDE_PATHS.destinations }]), {
    '@type': 'ItemList',
    name: 'Sri Lanka destinations',
    itemListElement: destinations.map((d, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}${GUIDE_PATHS.destination(d.slug)}`,
      name: d.name,
      image: abs(d.image),
    })),
  });

  return (
    <div className="min-h-screen bg-sand-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <SiteHeader active="destinations" />
      <GuideHero
        crumbs={[{ name: 'Destinations' }]}
        eyebrow="Sri Lanka destinations"
        title="Where to go in Sri Lanka"
        intro="Ancient cities, tea country, wildlife parks and beaches, all within a few hours of each other. Each guide covers what to do, when to go, how long to stay and how to get there."
        image="/images/dest-cultural.jpeg"
      />
      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {destinations.map((d) => (
          <Link
            key={d.slug}
            href={GUIDE_PATHS.destination(d.slug)}
            className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-sand-200 transition-shadow hover:shadow-lift"
          >
            <div className="relative aspect-[16/10]">
              <Image src={d.image} alt={d.imageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute left-3 top-3 rounded-full bg-lagoon-900/85 px-3 py-1 text-xs font-bold text-saffron-300">{d.region}</span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h2 className="font-display text-xl font-extrabold text-ink">{d.name}</h2>
              <p className="text-sm leading-relaxed text-ink-soft">{d.tagline}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-lagoon-700">
                Read the guide <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </main>
      <PlanTripCta />
      <SiteFooter />
    </div>
  );
}
