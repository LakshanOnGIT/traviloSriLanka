'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import SectionHeading from './SectionHeading';
import { VAN_DAY_RATE_USD, VAN_SEATS, tourPath, tours } from './data';

export default function ToursSection({ onAsk }: { onAsk: (interest: string) => void }) {
  const { t, rich, intl, href } = useI18n();
  return (
    <section id="tours" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('Popular tours')}
          title={t('Seven-day private tours')}
          intro={t('Each tour is private and can be changed to suit you: add a beach day, swap a hotel, slow it down.')}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tours.map((tour) => (
            <article key={tour.id} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-sand-200 transition-shadow hover:shadow-lift">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={tour.image} alt={t(tour.name)} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink">
                  <Clock size={12} /> {t(tour.days)}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="font-display text-lg font-bold leading-snug text-ink">
                  <Link href={href(tourPath(tour))} className="hover:text-lagoon-700">{t(tour.name)}</Link>
                </h3>
                <p className="flex items-start gap-1.5 text-xs font-semibold uppercase tracking-wide text-lagoon-700">
                  <MapPin size={14} className="mt-px shrink-0" /> {t(tour.route)}
                </p>
                <p className="text-sm text-ink-soft">{t(tour.highlights)}</p>
                <div className="mt-auto grid gap-4 border-t border-sand-200 pt-4">
                  <p className="text-sm text-ink-soft">
                    {rich(
                      '<b>From USD {total}</b> for your own van and driver, up to 6 people (about USD {each} each). Hotels and entry tickets extra.',
                      { b: (c) => <span className="text-base font-bold text-lagoon-700">{c}</span> },
                      {
                        total: (tour.dayCount * VAN_DAY_RATE_USD).toLocaleString(intl),
                        each: Math.ceil((tour.dayCount * VAN_DAY_RATE_USD) / VAN_SEATS).toLocaleString(intl),
                      },
                    )}
                  </p>
                  <Link href={href(tourPath(tour))} className="text-center text-sm font-semibold text-lagoon-700 underline decoration-saffron-400 underline-offset-4 hover:text-lagoon-600">
                    {t('See the day-by-day plan')}
                  </Link>
                  <button
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-lagoon-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lagoon-600"
                    onClick={() => {
                      trackEvent('click', { event_category: 'tour', event_label: 'ask_about_tour', tour_id: tour.id, tour_name: tour.name });
                      // English on purpose: the interest is sent to our team.
                      onAsk(`${tour.name} (${tour.days})`);
                    }}
                  >
                    {t('Ask about this tour')} <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
