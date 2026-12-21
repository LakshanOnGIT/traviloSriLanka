'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Crown, Users } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import SectionHeading from './SectionHeading';
import { vehicles } from './data';
import { routeById, routes } from '@/lib/transfers/routes';

// Premium SUVs (lib/transfers/routes.ts `suv`): offered on the south-coast routes only.
// Photos: Wikimedia Commons, CC BY-SA 4.0; the credit under them is required by the licence.
const premium = [
  {
    name: 'Toyota Land Cruiser Prado',
    image: '/images/vehicle-prado.jpg',
    credit: 'Mr.choppers',
    source: 'https://commons.wikimedia.org/wiki/File:2024_Toyota_Land_Cruiser_250_VX_in_Platinum_White_Pearl_Mica,_front_left.jpg',
  },
  {
    name: 'Toyota Land Cruiser 300',
    image: '/images/vehicle-landcruiser-300.jpg',
    credit: 'Ethan Llamas',
    source: 'https://commons.wikimedia.org/wiki/File:Toyota_Land_Cruiser_300_3.3_ZX_Precious_White_Pearl.jpg',
  },
];
const premiumPerks = [
  m('Spacious, quiet and air-conditioned'),
  m('Up to 3 people, 3 large bags'),
  m('Driver waits at arrivals with your name'),
];
const SUV_FROM = Math.min(...routes.flatMap((r) => (r.suv ? [r.suv] : [])));
const SUV_MIRISSA = routeById('cmb-mirissa')?.suv;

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
              {t('A Toyota Land Cruiser Prado or similar for your airport transfer or trips along the coast. One fixed price per vehicle, shown before you book.')}
            </p>
            <ul className="grid gap-2.5">
              {premiumPerks.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-saffron-400 text-ink"><Check size={14} /></span>
                  {t(p)}
                </li>
              ))}
            </ul>
            <p className="font-display text-lg font-bold">
              {t('From USD {from}; Colombo airport to Mirissa USD {mirissa}', { from: SUV_FROM, mirissa: SUV_MIRISSA ?? '' })}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                className="inline-flex items-center gap-2 rounded-full bg-saffron-400 px-6 py-3 font-bold text-ink transition-colors hover:bg-saffron-300"
                onClick={() => {
                  trackEvent('click', { event_category: 'fleet', event_label: 'book_premium_suv' });
                  // English on purpose: the interest is sent to our team.
                  onBook('Premium SUV (Toyota Land Cruiser Prado or similar, up to 3 people)');
                }}
              >
                {t('Book a premium SUV')}
              </button>
              <Link
                href={href('/transfers')}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10"
                onClick={() => trackEvent('click', { event_category: 'fleet', event_label: 'premium_prices' })}
              >
                {t('See premium prices')} <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {premium.map((v) => (
              <figure key={v.image} className="grid gap-2">
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-lagoon-800">
                  <Image src={v.image} alt={v.name} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                </div>
                <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="font-display font-bold">{v.name}</span>
                  <span className="text-[11px] text-lagoon-200">
                    {t('Photo:')}{' '}
                    <a href={v.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">{v.credit}</a>,{' '}
                    <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer license" className="underline hover:text-white">CC BY-SA 4.0</a>
                  </span>
                </figcaption>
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
