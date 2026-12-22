import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BedDouble, BookOpen, CalendarDays, Car, Check, MessageCircle, Plus, Users } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import FaqList from '@/components/site/FaqList';
import TourEnquiry from '@/components/tours/TourEnquiry';
import { GuideHero, SectionTitle } from '@/components/guides/GuideParts';
import { VAN_SEATS, tours } from '@/components/home/data';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import { englishOnly } from '@/lib/i18n/server';
import { SITE_URL, abs, breadcrumbLd, faqLd, ldGraph } from '@/lib/site';
import {
  TOUR_EXTRAS,
  TOUR_INCLUDED,
  otherTours,
  tourBySlug,
  tourDescription,
  tourFaqs,
  tourGuides,
  tourPage,
  tourPath,
  tourPrice,
  tourPricePerPerson,
} from '@/lib/tours/pages';

// One page per tour, English only (see lib/tours/pages.ts).
type Props = { params: { locale: string; slug: string } };

export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { locale: string } }) =>
  params.locale !== 'en' ? [] : tours.map((t) => ({ slug: t.slug }));

export function generateMetadata({ params }: Props): Metadata {
  const tour = tourBySlug(params.slug);
  if (!tour) return {};
  const title = tourPage(tour).seoTitle;
  const description = tourDescription(tour);
  return {
    title: { absolute: `${title} | Travilo` },
    description,
    alternates: { canonical: tourPath(tour) },
    openGraph: { title, description, url: `${SITE_URL}${tourPath(tour)}`, images: [{ url: tour.image, alt: tour.name }] },
  };
}

export default function TourPage({ params }: Props) {
  englishOnly(params.locale);
  const tour = tourBySlug(params.slug);
  if (!tour) notFound();
  const p = tourPage(tour);
  const price = tourPrice(tour);
  const faqs = tourFaqs(tour);
  const guides = tourGuides(tour);
  const url = `${SITE_URL}${tourPath(tour)}`;
  const askText = encodeURIComponent(`Hi Travilo, I'd like a quote for the ${tour.name} tour (${tour.days}).`);

  const ld = ldGraph(
    breadcrumbLd([
      { name: 'Tours', path: '/#tours' },
      { name: tour.name, path: tourPath(tour) },
    ]),
    {
      '@type': 'TouristTrip',
      '@id': `${url}#trip`,
      name: `${tour.name}, ${tour.days}`,
      description: tourDescription(tour),
      url,
      image: abs(tour.image),
      provider: { '@id': `${SITE_URL}/#organization` },
      itinerary: {
        '@type': 'ItemList',
        itemListElement: p.days.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: `Day ${i + 1}: ${d.title}`, description: d.text })),
      },
      offers: {
        '@type': 'Offer',
        price,
        priceCurrency: 'USD',
        url,
        description: `Private van and driver for up to ${VAN_SEATS} people. Hotels and entry tickets extra.`,
      },
    },
    faqLd(faqs),
  );

  return (
    <div className="min-h-screen bg-sand-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <SiteHeader active="tours" />
      <GuideHero
        crumbs={[{ name: 'Tours', href: '/#tours' }, { name: tour.name }]}
        eyebrow={`Private tour · ${tour.days} · from USD ${price}`}
        title={p.heading.replace('7-day', '7\u2011day')}
        intro={`${tour.route}. Your own van and English-speaking driver, for up to ${VAN_SEATS} people.`}
        image={tour.image}
        imageAlt={tour.name}
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:px-8">
        <main className="grid content-start gap-12">
          <section className="grid gap-4 text-lg leading-relaxed text-ink-soft">
            {p.intro.map((text) => (
              <p key={text.slice(0, 40)}>{text}</p>
            ))}
            {/* On phones the price box comes after the whole plan, so offer the quote here too. */}
            <a
              href="#quote"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-saffron-400 px-5 py-3 text-base font-bold text-ink hover:bg-saffron-300 lg:hidden"
            >
              Get a free quote <ArrowRight size={17} />
            </a>
          </section>

          <section className="grid gap-5">
            <SectionTitle id="itinerary">Day by day</SectionTitle>
            <ol className="grid gap-4">
              {p.days.map((d, i) => (
                <li key={d.title} className="grid gap-2 rounded-2xl bg-white p-5 shadow-card ring-1 ring-sand-200">
                  <span className="text-xs font-bold uppercase tracking-wider text-saffron-700">Day {i + 1}</span>
                  <h3 className="font-display text-lg font-bold text-ink">{d.title}</h3>
                  <p className="leading-relaxed text-ink-soft">{d.text}</p>
                  {(d.drive || d.night) && (
                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
                      {d.drive && (
                        <span className="flex items-center gap-1.5">
                          <Car size={16} className="shrink-0 text-lagoon-700" /> {d.drive}
                        </span>
                      )}
                      {d.night && (
                        <span className="flex items-center gap-1.5">
                          <BedDouble size={16} className="shrink-0 text-lagoon-700" /> Night in {d.night}
                        </span>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ol>
            <p className="text-sm text-ink-soft">This is a starting point. Drive times are typical and change with traffic and weather.</p>
          </section>

          <section className="grid gap-5">
            <SectionTitle id="included">What the price covers</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              <CoverList title={`Included from USD ${price}`} items={TOUR_INCLUDED} included />
              <CoverList title="Priced separately in your quote" items={[...TOUR_EXTRAS, ...p.extras]} />
            </div>
          </section>

          <section className="grid gap-5">
            <SectionTitle id="faq">Questions about this tour</SectionTitle>
            <FaqList faqs={faqs} />
          </section>

          <section id="quote" className="grid scroll-mt-24 gap-5">
            <TourEnquiry interest={`${tour.name} (${tour.days})`} />
          </section>
        </main>

        <aside className="grid content-start gap-5">
          <div className="grid gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
            <div>
              <span className="text-sm text-ink-soft">From</span>
              <p className="font-display text-4xl font-extrabold tabular-nums text-lagoon-800">USD {price}</p>
              <p className="text-sm text-ink-soft">
                For your van and driver, up to {VAN_SEATS} people. About USD {tourPricePerPerson(tour)} each for a group of {VAN_SEATS}.
              </p>
            </div>
            <Fact icon={<Users size={18} />} label="Good for" value={p.goodFor} />
            <Fact icon={<CalendarDays size={18} />} label="Best time" value={p.bestTime} />
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron-400 px-5 py-3 font-bold text-ink transition-colors hover:bg-saffron-300"
            >
              Get a free quote <ArrowRight size={17} />
            </a>
            <a
              href={`https://wa.me/${TRAVILO_WHATSAPP}?text=${askText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-lagoon-600 px-5 py-3 font-semibold text-lagoon-700 hover:bg-lagoon-50"
            >
              <MessageCircle size={17} /> Ask on WhatsApp
            </a>
          </div>

          <div className="grid gap-2 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
            <h2 className="font-display text-lg font-extrabold text-ink">Places on this tour</h2>
            {guides.map((g) => (
              <Link key={g.slug} href={g.path} className="flex items-center gap-2 py-1 font-semibold text-lagoon-700 hover:text-lagoon-600">
                <BookOpen size={16} /> {g.name} guide
              </Link>
            ))}
          </div>

          <div className="grid gap-3 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
            <h2 className="font-display text-lg font-extrabold text-ink">Other 7-day tours</h2>
            {otherTours(tour).map((o) => (
              <Link key={o.id} href={tourPath(o)} className="group flex items-center gap-3">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                  <Image src={o.image} alt="" fill sizes="56px" className="object-cover" />
                </span>
                <span>
                  <span className="block font-semibold leading-snug text-ink group-hover:text-lagoon-700">{o.name}</span>
                  <span className="text-xs text-ink-faint">{o.route}</span>
                </span>
              </Link>
            ))}
          </div>
        </aside>
      </div>
      <SiteFooter />
    </div>
  );
}

function CoverList({ title, items, included = false }: { title: string; items: string[]; included?: boolean }) {
  const Icon = included ? Check : Plus;
  return (
    <div className="grid content-start gap-3 rounded-2xl bg-white p-5 shadow-card ring-1 ring-sand-200">
      <h3 className="font-semibold text-ink">{title}</h3>
      <ul className="grid gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-ink-soft">
            <Icon size={18} className={`mt-0.5 shrink-0 ${included ? 'text-lagoon-600' : 'text-saffron-600'}`} /> {item}
          </li>
        ))}
      </ul>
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
