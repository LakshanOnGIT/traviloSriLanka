import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Car, ChevronRight, Gem, MessageCircle, Plane } from 'lucide-react';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import { getI18n } from '@/lib/i18n/server';
import { routes } from '@/lib/transfers/routes';
import { VAN_DAY_RATE_USD, VAN_SEATS } from '@/components/home/data';

// Server components (only pages import them). Text props (titles, crumbs, place) arrive translated.

/** Visible breadcrumb trail; the matching BreadcrumbList data is added by each page. */
export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  const { t, href } = getI18n();
  return (
    <nav aria-label={t('Breadcrumb')} className="text-sm text-lagoon-100/75">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href={href('/')} className="hover:text-saffron-300">{t('Home')}</Link>
        </li>
        {items.map((item) => (
          <li key={item.name} className="flex items-center gap-1.5">
            <ChevronRight size={14} aria-hidden />
            {item.href ? (
              <Link href={href(item.href)} className="hover:text-saffron-300">{item.name}</Link>
            ) : (
              <span aria-current="page" className="text-white">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function GuideHero({
  crumbs,
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  crumbs: { name: string; href?: string }[];
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <header className="relative overflow-hidden bg-lagoon-900 text-white">
      {image && <Image src={image} alt={imageAlt ?? title} fill priority sizes="100vw" className="object-cover opacity-30" />}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-lagoon-950 via-lagoon-900/90 to-lagoon-900/50" />
      <div className="relative mx-auto grid max-w-7xl gap-5 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <Breadcrumbs items={crumbs} />
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-400">{eyebrow}</span>
        <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">{title}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-lagoon-100/85">{intro}</p>
      </div>
    </header>
  );
}

/** Call to action at the end of guide pages: the reason these pages exist for the business. */
export function PlanTripCta({ place }: { place?: string }) {
  const { t, href } = getI18n();
  // The WhatsApp message goes to our team, so it stays English.
  const text = place ? `Hi Travilo, I'd like to plan a trip that includes ${place}.` : "Hi Travilo, I'd like help planning a trip to Sri Lanka.";
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-6 rounded-[2rem] bg-gradient-to-br from-lagoon-700 to-lagoon-900 p-8 text-white sm:p-12 lg:grid-cols-[1.5fr_1fr]">
        <div className="grid gap-3">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">
            {place ? t('Visit {place} with your own driver', { place }) : t('Plan your Sri Lanka trip with a local')}
          </h2>
          <p className="text-lg text-lagoon-100/85">
            {t('Tell us your dates and what you like. We plan the route, drive you there and stay on WhatsApp the whole way. Free quote, no obligation.')}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link
            href={href('/#contact')}
            className="inline-flex items-center gap-2 rounded-full bg-saffron-400 px-6 py-3 font-bold text-ink transition-colors hover:bg-saffron-300"
          >
            {t('Get a free quote')} <ArrowRight size={18} />
          </Link>
          <a
            href={`https://wa.me/${TRAVILO_WHATSAPP}?text=${encodeURIComponent(text)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold transition-colors hover:bg-white/10"
          >
            <MessageCircle size={18} /> {t('WhatsApp us')}
          </a>
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
      {children}
    </h2>
  );
}

// Used only by the English-only best-time guides, so the labels are not marked for translation.
export const RATING_STYLE = {
  great: { label: 'Great', className: 'bg-lagoon-600 text-white' },
  good: { label: 'Good', className: 'bg-lagoon-100 text-lagoon-800' },
  mixed: { label: 'Mixed', className: 'bg-saffron-100 text-saffron-800' },
  poor: { label: 'Rainy', className: 'bg-coral-100 text-coral-700' },
} as const;

/** Lowest car price from Colombo airport, so the "from USD" figure always matches the price table. */
const AIRPORT_FROM_USD = Math.min(...routes.filter((r) => r.id.startsWith('cmb-')).map((r) => r.car));

/**
 * The three things we sell, for guide and party pages that get read but rarely lead anywhere.
 * `title` arrives translated (or English on English-only pages); the card text is translated here.
 */
export function BookWithUs({ title, dark = false }: { title?: string; dark?: boolean }) {
  const { t, href } = getI18n();
  const cards = [
    {
      icon: Plane,
      label: t('Airport transfers'),
      text: t('Fixed prices from Colombo airport, from USD {price} by car. No bargaining.', { price: AIRPORT_FROM_USD }),
      to: '/transfers',
    },
    {
      icon: Car,
      label: t('Private tours'),
      text: t('Your own van and driver for up to {seats} people, USD {rate} a day.', { seats: VAN_SEATS, rate: VAN_DAY_RATE_USD }),
      to: '/#tours',
    },
    {
      icon: Gem,
      label: t('Gems & spices'),
      text: t('A gem mine, cinnamon peeling or a spice garden. We take no commission.'),
      to: '/gems-and-spices',
    },
  ];
  return (
    <section aria-label={title ?? t('Travel with Travilo')} className="grid gap-4" data-section="book-with-us">
      <h2 className={`font-display text-2xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
        {title ?? t('Travel with a local driver')}
      </h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map(({ icon: Icon, label, text, to }) => (
          <Link
            key={to}
            href={href(to)}
            className="group grid content-start gap-2 rounded-2xl bg-white p-5 shadow-card ring-1 ring-sand-200 transition-shadow hover:shadow-lift"
          >
            <span className="flex items-center gap-2 font-display font-extrabold text-ink">
              <Icon size={20} className="text-lagoon-700" /> {label}
            </span>
            <span className="text-sm leading-relaxed text-ink-soft">{text}</span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-lagoon-700">
              {t('See prices')} <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
