'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Crown, Users } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import SectionHeading from './SectionHeading';
import { vehicles } from './data';

// Premium SUVs (lib/transfers/routes.ts `suv`): south-coast routes only, on enquiry (no price shown).
// Photos supplied by the owner (21 Dec 2026), on a white background.
const premium = [
  { name: 'Toyota Land Cruiser Prado', image: '/images/premium-prado.jpg' },
  { name: 'Toyota Land Cruiser 300', image: '/images/premium-landcruiser-300.jpg' },
];
const premiumPerks = [
  m('Spacious, quiet and air-conditioned'),
  m('Up to 3 people, 3 large bags'),
  m('Driver waits at arrivals with your name'),
];

const uses = [m('Airport pickups at any hour'), m('Day trips and round-island tours'), m('English-speaking drivers who know the roads')];

export default function FleetSection({ onBook }: { onBook: (interest: string) => void }) {
  const { t, href } = useI18n();
  return (
    <section id="taxi" className="scroll-mt-20 bg-lagoon-50 py-20 sm:py-24">
      {/* Premium SUVs: the lead of the section */}
      <div className="mx-auto mb-16 max-w-7xl px-4 sm:px-6 lg:px-8" data-section="premium-suv">
        <div className="grid gap-8 overflow-hidden rounded-[2rem] bg-lagoon-900 p-6 text-white shadow-card sm:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:items-center">
          <div className="grid content-start gap-5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-saffron-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
              <Crown size={14} /> {t('New on the south coast')}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{t('Premium SUVs with your own driver')}</h2>
            <p className="text-lagoon-100">
              {t('A Toyota Land Cruiser Prado or similar for your airport transfer or trips along the coast. Tell us your trip and we’ll send a price within 3 hours.')}
            </p>
            <ul className="grid gap-2.5">
              {premiumPerks.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-saffron-400 text-ink"><Check size={14} /></span>
                  {t(p)}
                </li>
              ))}
            </ul>
            <p className="font-display text-lg font-bold">{t('Price on request')}</p>
            <div className="flex flex-wrap gap-3">
              <button
                className="inline-flex items-center gap-2 rounded-full bg-saffron-400 px-6 py-3 font-bold text-ink transition-colors hover:bg-saffron-300"
                onClick={() => {
                  trackEvent('click', { event_category: 'fleet', event_label: 'book_premium_suv' });
                  // English on purpose: the interest is sent to our team.
                  onBook('Premium SUV (Toyota Land Cruiser Prado or similar, up to 3 people)');
                }}
              >
                {t('Ask for a premium SUV')}
              </button>
              <Link
                href={href('/transfers')}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10"
                onClick={() => trackEvent('click', { event_category: 'fleet', event_label: 'premium_routes' })}
              >
                {t('See the routes')} <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {premium.map((v) => (
              <figure key={v.image} className="grid gap-2">
                {/* The photos are cut out on white: shown whole (contain) on a white card. */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
                  <Image src={v.image} alt={v.name} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="object-contain p-2" />
                </div>
                <figcaption className="font-display font-bold">{v.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:px-8">
        <div className="grid content-start gap-6">
          <SectionHeading
            eyebrow={t('Transfers & drivers')}
            title={t('Vehicles we arrange')}
            intro={t('Our own and family-run cars first, then vetted local drivers. Pick the size that fits your group; we confirm the exact car and driver the day before.')}
          />
          <ul className="grid gap-3">
            {uses.map((u) => (
              <li key={u} className="flex items-center gap-3 text-ink">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-lagoon-600 text-white"><Check size={14} /></span>
                {t(u)}
              </li>
            ))}
          </ul>
          <Link
            href={href('/transfers')}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-lagoon-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-lagoon-600"
            onClick={() => trackEvent('click', { event_category: 'fleet', event_label: 'transfer_prices' })}
          >
            {t('See transfer prices')} <ArrowRight size={17} />
          </Link>
        </div>

        {/* Scrolls sideways on phones, grid on larger screens */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 xl:grid-cols-3">
          {vehicles.map((v) => (
            <article key={v.id} className="w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-lagoon-100 sm:w-auto">
              <div className="relative aspect-[16/10] bg-lagoon-100">
                <Image src={v.image} alt={t(v.name)} fill sizes="(min-width: 1280px) 22vw, (min-width: 640px) 35vw, 78vw" className="object-cover" />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-lagoon-900/85 px-2.5 py-1 text-xs font-semibold text-white">
                  <Users size={12} /> {t(v.capacity)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-ink">{t(v.name)}</h3>
                  <p className="truncate text-sm text-ink-soft">{t(v.description)}</p>
                </div>
                <button
                  className="shrink-0 rounded-full bg-saffron-400 px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-saffron-300"
                  onClick={() => {
                    trackEvent('click', { event_category: 'fleet', event_label: 'book_now', value: v.id, vehicle_name: v.name });
                    // English on purpose: the interest is sent to our team.
                    onBook(`${v.name} (${v.capacity})`);
                  }}
                >
                  {t('Book')}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
