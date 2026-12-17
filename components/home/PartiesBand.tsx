'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, PartyPopper } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import { NYE_DATE, nyeEvents } from '@/components/parties/NyeOffer';
import { areas, dryDays, lastReviewed, partyEvents, weeklyParties } from '@/lib/parties/data';
import { WEEK_ORDER, colomboToday, partiesOn, upcomingEvents } from '@/lib/parties/schedule';
import type { Confidence, Weekday } from '@/lib/parties/types';

const TRUST_ORDER: Record<Confidence, number> = { high: 0, medium: 1, low: 2 };

// Day names by weekday number (0 = Sunday), as in WEEKDAYS of lib/parties/schedule.
const DAY_NAMES = [m('Sunday'), m('Monday'), m('Tuesday'), m('Wednesday'), m('Thursday'), m('Friday'), m('Saturday')];

/** Home page teaser for /beach-parties: the week at a glance and the next big event. */
export default function PartiesBand() {
  const { t, rich, plural, href, intl } = useI18n();
  const [today, setToday] = useState<{ date: string; weekday: Weekday } | null>(null);
  useEffect(() => setToday(colomboToday()), []);

  const nextEvent = upcomingEvents(partyEvents, today?.date ?? lastReviewed).find((e) => e.start);
  const areaName = (id: string) => areas.find((a) => a.id === id)?.name ?? '';
  // "Fri 12 Dec" style label for a "YYYY-MM-DD" date, in the page's language.
  const shortDate = (date: string) => {
    const [y, mo, d] = date.split('-').map(Number);
    return new Intl.DateTimeFormat(intl, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(
      new Date(Date.UTC(y, mo - 1, d)),
    );
  };

  return (
    <section id="parties" className="relative scroll-mt-20 overflow-hidden bg-lagoon-950 px-4 py-16 text-white sm:px-6 lg:px-8">
      <Image src="/images/Blue Beach Island.jpeg" alt={t("Beach on Sri Lanka's south coast")} fill sizes="100vw" className="object-cover opacity-20" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-lagoon-950 via-lagoon-950/90 to-lagoon-950/60" />
      <div aria-hidden className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-coral-500/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-saffron-400/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="grid gap-5">
          <span className="flex w-fit items-center gap-2 rounded-full bg-coral-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            <PartyPopper size={14} /> {t('New · Mirissa & the south coast')}
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            {rich('Beach parties, DJs and the <hl>big nights</hl> of the season', {
              hl: (c) => <span className="text-saffron-400">{c}</span>,
            })}
          </h2>
          <p className="max-w-xl text-lg text-lagoon-100/85">
            {t(
              'See which beach is partying tonight, from Mirissa to Hikkaduwa, plus the EDM events and New Year’s Eve. Book your entry and a driver who brings you home safely.',
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={href('/beach-parties')}
              onClick={() => trackEvent('click', { event_category: 'parties_band', event_label: 'see_whats_on' })}
              className="inline-flex items-center gap-2 rounded-full bg-saffron-400 px-6 py-3 font-bold text-ink transition-colors hover:bg-saffron-300"
            >
              {t('See what’s on')} <ArrowRight size={18} />
            </Link>
            <Link
              href={href('/beach-parties#book')}
              onClick={() => trackEvent('click', { event_category: 'parties_band', event_label: 'book_party' })}
              className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 font-semibold transition-colors hover:bg-white/10"
            >
              {t('Book a party night')}
            </Link>
          </div>
          {today && today.date <= NYE_DATE && (
            <Link
              href={href('/beach-parties#nye')}
              className="flex w-fit items-center gap-3 rounded-2xl bg-coral-500 px-4 py-3 text-white transition-colors hover:bg-coral-600"
            >
              <PartyPopper size={20} />
              <span className="leading-tight">
                <span className="block text-xs font-bold uppercase tracking-wider text-white/85">{t('New Year’s Eve')}</span>
                <span className="font-semibold">
                  {plural(nyeEvents.length, '{n} party: book your safe ride now', '{n} parties: book your safe ride now')}
                </span>
              </span>
            </Link>
          )}
          {nextEvent?.start && (
            <Link
              href={href('/beach-parties#events')}
              className="flex w-fit items-center gap-3 rounded-2xl bg-white/[0.07] px-4 py-3 ring-1 ring-white/15 transition-colors hover:bg-white/10"
            >
              <CalendarDays size={20} className="text-coral-400" />
              <span className="leading-tight">
                <span className="block text-xs font-bold uppercase tracking-wider text-saffron-300">
                  {t('Next big event · {date}', { date: shortDate(nextEvent.start) })}
                </span>
                <span className="font-semibold">{t(nextEvent.name)}</span>
              </span>
            </Link>
          )}
        </div>

        {/* The week at a glance */}
        <div className="grid gap-2 rounded-3xl bg-white/[0.06] p-4 ring-1 ring-white/15 backdrop-blur sm:p-5">
          {WEEK_ORDER.map((d) => {
            // Lead with the best-confirmed party of the night.
            const list = partiesOn(d, weeklyParties).sort((a, b) => TRUST_ORDER[a.confidence] - TRUST_ORDER[b.confidence]);
            const isToday = today?.weekday === d;
            const dry = isToday && today ? dryDays.find((x) => x.date === today.date) : undefined;
            return (
              <Link
                key={d}
                href={href('/beach-parties#week')}
                className={`grid grid-cols-[5.5rem_1fr_auto] items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors ${
                  isToday ? 'bg-saffron-400 text-ink' : 'hover:bg-white/10'
                }`}
              >
                <span className="text-sm font-bold">{isToday ? t('Tonight') : t(DAY_NAMES[d])}</span>
                <span className={`truncate text-sm ${isToday ? 'font-semibold' : 'text-lagoon-100/80'}`}>
                  {dry
                    ? t('{name}: dry day, most parties off', { name: t(dry.name) })
                    : list.length === 0
                      ? t('Quiet night')
                      : `${list[0].venue}, ${areaName(list[0].area)}`}
                </span>
                {!dry && list.length > 1 ? (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold ${isToday ? 'bg-ink/10' : 'bg-white/10 text-lagoon-50'}`}
                  >
                    +{list.length - 1}
                  </span>
                ) : (
                  <span />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
