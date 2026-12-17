'use client';
import { CalendarCheck, Clock, ExternalLink, MapPin, Moon, Music, Ticket } from 'lucide-react';
import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import { WEEK_ORDER, nextDates, partiesOn, shortDate, timeLabel, weekdayName } from '@/lib/parties/schedule';
import type { Area, AreaId, Weekday, WeeklyParty } from '@/lib/parties/types';
import { TRUST_LABEL, partyPath } from '@/lib/parties/pages';

// Same wording as KIND_LABEL and TRUST_LABEL in lib/parties/pages.ts (English-only party pages),
// marked here for translation; keep the two in step.
const KIND: Record<WeeklyParty['kind'], string> = {
  beach: m('Beach party'),
  club: m('Club night'),
  bar: m('Beach bar'),
  hostel: m('Hostel party'),
  sunset: m('Sunset session'),
  pool: m('Pool party'),
  live: m('Live music'),
};
const TRUST: Record<WeeklyParty['confidence'], { label: string; className: string }> = {
  high: { label: m('Confirmed recently'), className: TRUST_LABEL.high.className },
  medium: { label: m('Check before you go'), className: TRUST_LABEL.medium.className },
  low: { label: m('Not recently confirmed'), className: TRUST_LABEL.low.className },
};

const monthLabel = (ym: string, intl: string) => {
  const [y, mo] = ym.split('-').map(Number);
  return new Intl.DateTimeFormat(intl, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, mo - 1, 1)));
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function WeekPlanner({
  parties,
  areas,
  today,
  todayDry,
  day,
  onDay,
  area,
  onArea,
  poyaDays,
  onBook,
}: {
  parties: WeeklyParty[];
  areas: Area[];
  today: { date: string; weekday: Weekday } | null;
  /** Name of today's dry day (Poya or Christmas), if it is one. English value; shown through t(). */
  todayDry?: string;
  day: Weekday;
  onDay: (d: Weekday) => void;
  area: AreaId | 'all';
  onArea: (a: AreaId | 'all') => void;
  poyaDays: string[];
  onBook: (option: string, date: string) => void;
}) {
  const { t, plural, intl } = useI18n();
  const areasWithParties = areas.filter((a) => parties.some((p) => p.area === a.id));
  const list = partiesOn(day, parties).filter((p) => area === 'all' || p.area === area);
  const isToday = today?.weekday === day;

  return (
    <div className="grid gap-6">
      {/* Day picker: Monday first, today marked */}
      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div className="flex min-w-max gap-2" role="tablist" aria-label={t('Day of the week')}>
          {WEEK_ORDER.map((d) => {
            const count = parties.filter((p) => p.days.includes(d) && (area === 'all' || p.area === area)).length;
            const on = d === day;
            return (
              <button
                key={d}
                role="tab"
                aria-selected={on}
                onClick={() => onDay(d)}
                className={`grid min-w-[5.5rem] gap-0.5 rounded-2xl px-4 py-3 text-left transition-colors ${
                  on ? 'bg-saffron-400 text-ink shadow-lg shadow-saffron-500/20' : 'bg-white/5 text-lagoon-50 ring-1 ring-white/10 hover:bg-white/10'
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-wider opacity-75">
                  {today?.weekday === d ? t('Tonight') : weekdayName(d, intl, 'short')}
                </span>
                <span className="font-display text-lg font-extrabold">{cap(weekdayName(d, intl))}</span>
                <span className="text-xs opacity-75">{count === 0 ? t('Quiet') : plural(count, '{n} party', '{n} parties')}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Area filter */}
      <div className="flex flex-wrap gap-2" aria-label={t('Area')}>
        {[{ id: 'all' as const, name: t('All areas') }, ...areasWithParties].map((a) => (
          <button
            key={a.id}
            onClick={() => onArea(a.id)}
            aria-pressed={area === a.id}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              area === a.id ? 'bg-white text-lagoon-900' : 'text-lagoon-100/80 ring-1 ring-white/15 hover:text-white'
            }`}
          >
            {a.name}
          </button>
        ))}
      </div>

      {isToday && todayDry && (
        <p className="flex items-start gap-3 rounded-2xl bg-saffron-400/15 p-4 text-saffron-100 ring-1 ring-saffron-400/30">
          <Moon size={20} className="mt-0.5 shrink-0 text-saffron-300" />
          {t('Today is {name}, a dry day: shops and bars may not sell alcohol, so most parties are off. Ask us what’s on.', { name: t(todayDry) })}
        </p>
      )}

      {list.length === 0 ? (
        <div className="rounded-3xl bg-white/5 p-8 text-center text-lagoon-100/80 ring-1 ring-white/10">
          <p className="font-display text-xl font-extrabold text-white">
            {area !== 'all'
              ? t('No regular party listed for {day} in this area.', { day: weekdayName(day, intl) })
              : t('No regular party listed for {day}.', { day: weekdayName(day, intl) })}
          </p>
          <p className="mt-2">{t('Pop-up parties and events happen too. Ask us on WhatsApp what’s on, or pick another night.')}</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {list.map((p) => (
            <PartyCard
              key={p.id}
              party={p}
              areaName={areas.find((a) => a.id === p.area)?.name ?? ''}
              nextDate={today ? nextDates({ days: [day] }, today.date, poyaDays, 4).find((d) => !d.poya)?.date : undefined}
              onBook={onBook}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function PartyCard({
  party: p,
  areaName,
  nextDate,
  onBook,
}: {
  party: WeeklyParty;
  areaName: string;
  nextDate?: string;
  onBook: (option: string, date: string) => void;
}) {
  const i18n = useI18n();
  const { t, href, intl } = i18n;
  const trust = TRUST[p.confidence];
  const days = p.days.length === 7 ? t('Every night') : t('Every {days}', { days: p.days.map((d) => weekdayName(d, intl)).join(' & ') });
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white text-ink shadow-lift">
      <div className="grid gap-3 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-lagoon-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-saffron-300">{t(KIND[p.kind])}</span>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${trust.className}`}>{t(trust.label)}</span>
        </div>
        <div>
          <h3 className="font-display text-xl font-extrabold leading-tight">
            <Link href={href(partyPath(p))} className="hover:text-lagoon-700 hover:underline decoration-saffron-400 underline-offset-4">{t(p.name)}</Link>
          </h3>
          <p className="text-sm font-semibold text-lagoon-700">
            {p.venue} · {areaName}
          </p>
        </div>
        <ul className="grid gap-2 text-sm text-ink-soft">
          <li className="flex gap-2.5">
            <CalendarCheck size={17} className="mt-0.5 shrink-0 text-saffron-600" />
            <span>
              <strong className="text-ink">{days}</strong>
            </span>
          </li>
          <li className="flex gap-2.5">
            <Clock size={17} className="mt-0.5 shrink-0 text-saffron-600" />
            <span className="first-letter:uppercase">{timeLabel(p, i18n)}</span>
          </li>
          <li className="flex gap-2.5">
            <MapPin size={17} className="mt-0.5 shrink-0 text-saffron-600" />
            <span>{t(p.location)}</span>
          </li>
          {p.music.length > 0 && (
            <li className="flex gap-2.5">
              <Music size={17} className="mt-0.5 shrink-0 text-saffron-600" />
              <span>{p.music.map((x) => t(x)).join(', ')}</span>
            </li>
          )}
          <li className="flex gap-2.5">
            <Ticket size={17} className="mt-0.5 shrink-0 text-saffron-600" />
            <span>
              {p.entry ? `${t(p.entry)}. ` : ''}
              {t(p.howToGetIn)}
            </span>
          </li>
        </ul>
        {p.note && <p className="rounded-xl bg-sand-100 px-3 py-2 text-sm text-ink-soft">{t(p.note)}</p>}
      </div>

      <div className="mt-auto grid gap-3 border-t border-sand-200 p-5 sm:px-6">
        <button
          onClick={() => {
            trackEvent('click', { event_category: 'parties', event_label: `book_${p.id}` });
            onBook(`p:${p.id}`, nextDate ?? '');
          }}
          className="w-full rounded-full bg-lagoon-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lagoon-600"
        >
          {nextDate ? t('Book ride & entry for {date}', { date: shortDate(nextDate, intl) }) : t('Book ride & entry')}
        </button>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-faint">
          <span>{t('Last checked {month}', { month: monthLabel(p.lastChecked, intl) })}</span>
          <span className="flex flex-wrap gap-3">
            {p.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-1 font-semibold text-lagoon-700 hover:text-lagoon-600"
              >
                {t(l.label)} <ExternalLink size={12} />
              </a>
            ))}
          </span>
        </div>
      </div>
    </article>
  );
}
