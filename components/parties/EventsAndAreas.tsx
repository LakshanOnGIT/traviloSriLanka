'use client';
import { ArrowRight, CalendarClock, ExternalLink, MapPin, Sparkles, Sun } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import type { Area, AreaId, PartyEvent, WeeklyParty } from '@/lib/parties/types';

const dayNum = (d: string) => Number(d.slice(8, 10));
const monthShort = (d: string, intl: string) =>
  new Intl.DateTimeFormat(intl, { month: 'short', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`));
const longDate = (d: string, intl: string) =>
  new Intl.DateTimeFormat(intl, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${d}T00:00:00Z`),
  );

export function EventsList({ events, onAsk }: { events: PartyEvent[]; onAsk: (option: string) => void }) {
  const { t, intl } = useI18n();
  if (events.length === 0) {
    return (
      <p className="rounded-3xl bg-white p-8 text-center text-ink-soft shadow-lift">
        {t('No big events are announced yet for the coming weeks. Ask us on WhatsApp and we’ll tell you as soon as tickets go on sale.')}
      </p>
    );
  }
  return (
    <div className="grid gap-4">
      {events.map((e) => (
        <article key={e.id} className="grid gap-4 rounded-3xl bg-white p-5 text-ink shadow-lift sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6">
          {e.start ? (
            <div className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-coral-500 to-saffron-400 text-center text-white">
              <span className="leading-none">
                <span className="block font-display text-3xl font-extrabold">{dayNum(e.start)}</span>
                <span className="block text-xs font-bold uppercase tracking-wider">{monthShort(e.start, intl)}</span>
              </span>
            </div>
          ) : (
            <div className="grid h-20 w-20 place-items-center rounded-2xl bg-lagoon-50 text-center text-lagoon-700">
              <span className="px-1 text-xs font-bold uppercase leading-tight tracking-wider">
                {t('Date\nTBA')
                  .split('\n')
                  .map((line, i) => (
                    <span key={i}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
              </span>
            </div>
          )}
          <div className="grid gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${
                  e.status === 'confirmed' ? 'bg-lagoon-700 text-white' : 'bg-sand-200 text-ink-soft'
                }`}
              >
                {e.status === 'confirmed' ? t('Confirmed') : t('Every year')}
              </span>
              <span className="text-sm font-semibold text-coral-600">
                {e.start
                  ? e.end && e.end !== e.start
                    ? t('{start} to {end}', { start: longDate(e.start, intl), end: longDate(e.end, intl) })
                    : longDate(e.start, intl)
                  : e.usually && t(e.usually)}
              </span>
            </div>
            <h3 className="font-display text-xl font-extrabold leading-tight">{t(e.name)}</h3>
            <p className="flex items-start gap-1.5 text-sm text-ink-soft">
              <MapPin size={15} className="mt-0.5 shrink-0 text-saffron-600" /> {t(e.venue)}, {t(e.place)}
            </p>
            {e.lineup && <p className="text-sm text-ink-soft"><strong className="text-ink">{t('Line-up:')}</strong> {e.lineup}</p>}
            {e.price && <p className="text-sm text-ink-soft"><strong className="text-ink">{t('Tickets:')}</strong> {t(e.price)}</p>}
            {e.note && <p className="text-sm text-ink-soft">{t(e.note)}</p>}
            {e.links.length > 0 && (
              <p className="flex flex-wrap gap-3 text-sm">
                {e.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 font-semibold text-lagoon-700 hover:text-lagoon-600">
                    {t(l.label)} <ExternalLink size={13} />
                  </a>
                ))}
              </p>
            )}
          </div>
          <button
            onClick={() => {
              trackEvent('click', { event_category: 'parties', event_label: `event_${e.id}` });
              onAsk(`e:${e.id}`);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-saffron-400 px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-saffron-300"
          >
            {e.status === 'confirmed' ? t('Tickets & ride') : t('Tell me when it’s on')} <ArrowRight size={15} />
          </button>
        </article>
      ))}
    </div>
  );
}

export function AreaGrid({
  areas,
  parties,
  onPick,
}: {
  areas: Area[];
  parties: WeeklyParty[];
  onPick: (id: AreaId) => void;
}) {
  const { t, rich, plural } = useI18n();
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {areas.map((a) => {
        const count = parties.filter((p) => p.area === a.id).length;
        return (
          <article key={a.id} className="flex flex-col gap-3 rounded-3xl bg-white p-6 text-ink shadow-lift">
            <h3 className="font-display text-2xl font-extrabold">{a.name}</h3>
            <p className="text-ink-soft">{t(a.blurb)}</p>
            <ul className="grid gap-1.5 text-sm text-ink-soft">
              {a.bigNight && (
                <li className="flex gap-2">
                  <Sparkles size={16} className="mt-0.5 shrink-0 text-coral-500" />{' '}
                  {rich('Big night: <b>{night}</b>', { b: (c) => <strong className="text-ink">{c}</strong> }, { night: t(a.bigNight) })}
                </li>
              )}
              <li className="flex gap-2"><Sun size={16} className="mt-0.5 shrink-0 text-saffron-600" /> {t('Season: {season}', { season: t(a.season) })}</li>
              {a.fromMirissa && (
                <li className="flex gap-2">
                  <CalendarClock size={16} className="mt-0.5 shrink-0 text-lagoon-600" /> {t('From Mirissa: {time}', { time: t(a.fromMirissa) })}
                </li>
              )}
            </ul>
            {count > 0 && (
              <button
                onClick={() => onPick(a.id)}
                className="mt-auto inline-flex w-fit items-center gap-1.5 pt-2 text-sm font-bold text-lagoon-700 hover:text-lagoon-600"
              >
                {plural(count, 'See {n} weekly party', 'See {n} weekly parties')} <ArrowRight size={15} />
              </button>
            )}
          </article>
        );
      })}
    </div>
  );
}
