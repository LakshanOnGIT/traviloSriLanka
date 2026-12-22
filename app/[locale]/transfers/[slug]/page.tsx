import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BookOpen, Car, Check, Clock, Crown, MessageCircle, Users } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import FaqList from '@/components/site/FaqList';
import { GuideHero, SectionTitle } from '@/components/guides/GuideParts';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import { englishOnly } from '@/lib/i18n/server';
import { SITE_URL, breadcrumbLd, faqLd, ldGraph } from '@/lib/site';
import { INCLUDED, VEHICLES, routeVehicles, routes, type VehicleKind } from '@/lib/transfers/routes';
import {
  relatedRoutes,
  routeBySlug,
  routeDescription,
  routeFaqs,
  routeGuide,
  routeName,
  routePage,
  routePath,
  routeTitle,
} from '@/lib/transfers/pages';

// One page per priced route, English only (see lib/transfers/pages.ts).
type Props = { params: { locale: string; slug: string } };

export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { locale: string } }) =>
  params.locale !== 'en' ? [] : routes.map((r) => ({ slug: r.slug }));

const bookHref = (id: string, vehicle: VehicleKind) => `/transfers?route=${id}${vehicle === 'car' ? '' : `&vehicle=${vehicle}`}#book`;
const VEHICLE_ICON = { car: Car, van: Users, suv: Crown } as const;
const bookLabel = (v: VehicleKind) => (v === 'suv' ? 'Ask about the SUV' : `Book by ${VEHICLES[v].label.toLowerCase()}`);

export function generateMetadata({ params }: Props): Metadata {
  const r = routeBySlug(params.slug);
  if (!r) return {};
  const title = routeTitle(r);
  const description = routeDescription(r);
  const guide = routeGuide(r);
  return {
    title: { absolute: `${title} | Travilo` },
    description,
    alternates: { canonical: routePath(r) },
    openGraph: { title, description, url: `${SITE_URL}${routePath(r)}`, ...(guide ? { images: [{ url: guide.image, alt: guide.imageAlt }] } : {}) },
  };
}

export default function TransferRoutePage({ params }: Props) {
  englishOnly(params.locale);
  const r = routeBySlug(params.slug);
  if (!r) notFound();
  const p = routePage(r);
  const name = routeName(r);
  const guide = routeGuide(r);
  const faqs = routeFaqs(r);
  const related = relatedRoutes(r);
  const askText = encodeURIComponent(`Hi Travilo, I'd like a transfer from ${p.fromName} to ${p.toName}.`);

  const ld = ldGraph(
    breadcrumbLd([
      { name: 'Transfers', path: '/transfers' },
      { name, path: routePath(r) },
    ]),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${routePath(r)}#service`,
      serviceType: 'Private transfer',
      name: `${name} private transfer`,
      description: routeDescription(r),
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'Country', name: 'Sri Lanka' },
      offers: (['car', 'van'] as const).map((v) => ({
        '@type': 'Offer',
        name: `${VEHICLES[v].label}, ${VEHICLES[v].seats}`,
        price: r[v],
        priceCurrency: 'USD',
        url: `${SITE_URL}${routePath(r)}`,
      })),
    },
    faqLd(faqs),
  );

  return (
    <div className="min-h-screen bg-sand-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <SiteHeader active="taxi" />
      <GuideHero
        crumbs={[{ name: 'Transfers', href: '/transfers' }, { name }]}
        eyebrow={`Private transfer · from USD ${r.car}`}
        title={`${name} taxi`}
        intro={`A private car${r.suv ? ', van or premium SUV' : ' or van'} with your own driver from ${r.from} to ${r.to}${p.alsoKnownAs ? ` (and ${p.alsoKnownAs})` : ''}. One fixed, all-inclusive price per vehicle; ${r.time}.`}
        image={guide?.image ?? '/images/hero-beach.jpeg'}
        imageAlt={guide?.imageAlt ?? "Beach on Sri Lanka's south coast"}
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
        <main className="grid content-start gap-10">
          {/* Prices */}
          <section className="grid gap-4" aria-labelledby="prices">
            <SectionTitle id="prices">Price, one way</SectionTitle>
            <div className={`grid gap-4 sm:grid-cols-2 ${r.suv ? 'xl:grid-cols-3' : ''}`}>
              {routeVehicles(r).map((v) => {
                const Icon = VEHICLE_ICON[v];
                const one = v === 'suv' ? null : r[v];
                return (
                  <div key={v} className="grid content-start gap-3 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
                    <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-faint">
                      <Icon size={17} /> {VEHICLES[v].label}
                      {v === 'suv' && <span className="rounded-full bg-saffron-100 px-2 py-0.5 text-[11px] text-saffron-800">New</span>}
                    </span>
                    <span className="font-display text-4xl font-extrabold tabular-nums text-lagoon-800">{one ? `USD ${one}` : 'On request'}</span>
                    <span className="text-sm text-ink-soft">
                      {one ? `Per vehicle, ${VEHICLES[v].seats}. Both ways: USD ${one * 2}.` : `${VEHICLES[v].seats}. Send the form and we quote within 3 hours.`}
                    </span>
                    <Link
                      href={bookHref(r.id, v)}
                      className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-saffron-400 px-5 py-3 font-bold text-ink hover:bg-saffron-300"
                    >
                      {bookLabel(v)} <ArrowRight size={17} />
                    </Link>
                  </div>
                );
              })}
            </div>
            <p className="flex items-center gap-2 text-sm text-ink-soft">
              <Clock size={16} className="text-saffron-600" /> Driving time: {r.time}. Same price day or night; pay the driver at the end.
            </p>
          </section>

          {/* About the route */}
          <section className="grid gap-4">
            <SectionTitle>The trip</SectionTitle>
            <p className="text-lg leading-relaxed text-ink">{p.about}</p>
            {guide && (
              <Link href={guide.path} className="inline-flex w-fit items-center gap-2 font-semibold text-lagoon-700 hover:text-lagoon-600">
                <BookOpen size={17} /> {guide.name} travel guide: what to do, when to go
              </Link>
            )}
          </section>

          {/* Included */}
          <section className="grid gap-4">
            <SectionTitle>Included in the price</SectionTitle>
            <ul className="grid gap-2.5 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
              {INCLUDED.map((i) => (
                <li key={i} className="flex gap-3 text-ink">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lagoon-600 text-white">
                    <Check size={12} />
                  </span>
                  {i}
                </li>
              ))}
            </ul>
          </section>

          <section className="grid gap-4">
            <SectionTitle>{name}: questions</SectionTitle>
            <FaqList faqs={faqs} />
          </section>
        </main>

        <aside className="grid content-start gap-5 lg:sticky lg:top-24">
          <div className="grid gap-3 rounded-3xl bg-lagoon-900 p-6 text-white shadow-card">
            <h2 className="font-display text-xl font-extrabold">Book in two minutes</h2>
            <p className="text-sm text-lagoon-100/80">
              Send your date and pickup; we confirm on WhatsApp within 3 hours (7 am to 9 pm) and name your driver the day before. Nothing to pay until the trip.
            </p>
            <Link
              href={bookHref(r.id, 'car')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron-400 px-5 py-3 font-bold text-ink hover:bg-saffron-300"
            >
              Book this transfer <ArrowRight size={17} />
            </Link>
            <a
              href={`https://wa.me/${TRAVILO_WHATSAPP}?text=${askText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 font-semibold hover:bg-white/10"
            >
              <MessageCircle size={17} /> Ask on WhatsApp
            </a>
          </div>

          {related.length > 0 && (
            <div className="grid gap-2 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
              <h2 className="font-display text-lg font-extrabold text-ink">Other transfers</h2>
              {related.map((o) => (
                <Link key={o.id} href={routePath(o)} className="group flex items-center justify-between gap-3 py-1.5">
                  <span className="font-semibold text-ink group-hover:text-lagoon-700">{routeName(o)}</span>
                  <span className="shrink-0 font-display font-extrabold tabular-nums text-lagoon-700">USD {o.car}</span>
                </Link>
              ))}
            </div>
          )}

          <Link href="/transfers" className="inline-flex items-center gap-1.5 font-bold text-lagoon-700">
            All transfer prices <ArrowRight size={15} />
          </Link>
        </aside>
      </div>
      <SiteFooter />
    </div>
  );
}
