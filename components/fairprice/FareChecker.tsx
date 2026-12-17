'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { compareOptions, fareRange, judgeQuote, type VerdictKind } from '@/lib/fairprice/fare';
import type { FareRoute, FareRule } from '@/lib/fairprice/types';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import type { Money } from './money';
import type { ShownPhrase } from './ShowToDriver';

const VERDICT: Record<VerdictKind, { title: string; tone: string }> = {
  empty: { title: m('Enter the price'), tone: 'bg-lagoon-700/5 text-lagoon-700' },
  low: { title: m('Lower than usual'), tone: 'bg-lagoon-500/10 text-lagoon-700' },
  fair: { title: m('Fair price'), tone: 'bg-emerald-50 text-emerald-800' },
  high: { title: m('A bit high'), tone: 'bg-amber-50 text-amber-800' },
  overcharge: { title: m('Overcharging'), tone: 'bg-red-50 text-red-700' },
};

const fieldClass =
  'w-full rounded-lg border-2 border-sand-200 bg-white px-3 py-2.5 text-ink focus:border-saffron-400 focus:outline-none focus:ring-2 focus:ring-saffron-400/40';

export default function FareChecker({
  rules,
  routes,
  money,
  onShow,
}: {
  rules: FareRule[];
  routes: FareRoute[];
  money: Money;
  onShow: (p: ShownPhrase) => void;
}) {
  const { t, href, intl } = useI18n();
  const defaultRoute = routes.find((r) => r.to_name === 'Nine Arch Bridge') ?? routes[0];
  const [routeId, setRouteId] = useState<string>(defaultRoute ? String(defaultRoute.id) : 'custom');
  const [customKm, setCustomKm] = useState(5);
  const [quote, setQuote] = useState(1500);
  const [night, setNight] = useState(false);

  const street = rules.find((r) => r.kind === 'street') ?? rules[0];
  const route = routes.find((r) => String(r.id) === routeId);
  const km = Math.max(0.5, route ? route.km : customKm || 0.5);

  const fair = fareRange(street, km, night);
  const verdict = judgeQuote(quote, fair);
  const options = useMemo(() => compareOptions(rules, km, night), [rules, km, night]);
  const regions = useMemo(() => Array.from(new Set(routes.map((r) => r.region))), [routes]);

  const scaleMax = Math.max(quote, fair.high * 1.6) * 1.15;
  const pct = (v: number) => `${Math.min(100, (v / scaleMax) * 100)}%`;
  const barMax = Math.max(quote, ...options.map((o) => o.high)) * 1.05;
  const unverified = rules.some((r) => !r.verified_at);

  const verdictText: Record<VerdictKind, string> = {
    empty: t('Type the price the driver asked for to see if it is fair.'),
    low: t('Good price. Confirm it is for the whole tuk and not per person.'),
    fair: t('This is within the normal range for this trip. Go ahead.'),
    high: t('Offer {offer}. Most drivers will accept somewhere near {near}.', {
      offer: money.one(verdict.counterOffer),
      near: money.one(fair.high),
    }),
    overcharge: t('That is {times}× the fair price. Offer {offer}, walk to the next tuk, or book a ride app.', {
      times: verdict.times.toLocaleString(intl),
      offer: money.one(verdict.counterOffer),
    }),
  };

  // The Sinhala and Tamil offer is for the driver, so its number keeps the form drivers read.
  const counter = verdict.counterOffer.toLocaleString('en-US');

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      {/* Inputs */}
      <div className="bg-white rounded-2xl border border-sand-200 p-6 grid gap-4 content-start">
        <h2 className="text-xl font-bold text-lagoon-700">{t('Check a tuk-tuk quote')}</h2>

        <label className="grid gap-1.5 text-sm font-semibold text-ink" htmlFor="fp-route">
          {t('Route')} <span className="font-normal text-gray-500">{t('Approximate road distance')}</span>
          <select id="fp-route" className={fieldClass} value={routeId} onChange={(e) => setRouteId(e.target.value)}>
            {regions.map((region) => (
              <optgroup key={region} label={t(region)}>
                {routes
                  .filter((r) => r.region === region)
                  .map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.from_name} → {r.to_name} ({t('{km} km', { km: r.km.toLocaleString(intl) })})
                    </option>
                  ))}
              </optgroup>
            ))}
            <optgroup label={t('Other')}>
              <option value="custom">{t('Enter my own distance')}</option>
            </optgroup>
          </select>
        </label>

        {!route && (
          <label className="grid gap-1.5 text-sm font-semibold text-ink" htmlFor="fp-km">
            {t('Distance in km')}
            <input
              id="fp-km"
              type="number"
              min={0.5}
              max={150}
              step={0.5}
              className={fieldClass}
              value={customKm}
              onChange={(e) => setCustomKm(Number(e.target.value))}
            />
          </label>
        )}

        <label className="grid gap-1.5 text-sm font-semibold text-ink" htmlFor="fp-quote">
          {t('What the driver asked')} <span className="font-normal text-gray-500">{t('Per vehicle, in LKR')}</span>
          <input
            id="fp-quote"
            type="number"
            min={0}
            step={50}
            inputMode="numeric"
            className={fieldClass}
            value={quote || ''}
            onChange={(e) => setQuote(Number(e.target.value))}
            onBlur={() => trackEvent('fairprice_check', { km, verdict: verdict.kind })}
          />
        </label>

        <label className="flex items-center gap-2 text-sm font-medium text-ink" htmlFor="fp-night">
          <input
            id="fp-night"
            type="checkbox"
            className="h-4 w-4 accent-lagoon-700"
            checked={night}
            onChange={(e) => setNight(e.target.checked)}
          />
          {t('Late night (after 10 pm)')}
        </label>

        <ul className="list-disc pl-5 text-sm text-gray-600 grid gap-1">
          <li>{t('Agree the price before you get in, or ask for the meter.')}</li>
          <li>{t('Confirm the price is for the whole tuk, not per person.')}</li>
          <li>{t('Ride apps show a fixed price before you book in most towns.')}</li>
        </ul>
      </div>

      {/* Result */}
      <div className="bg-white rounded-2xl border border-sand-200 p-6 grid gap-5 content-start" aria-live="polite">
        <div>
          <p className="text-sm text-gray-500">
            {route ? `${route.from_name} → ${route.to_name}` : t('Custom route, {km} km', { km: km.toLocaleString(intl) })}
          </p>
          <p className="flex flex-wrap items-baseline gap-x-3">
            <span className="text-sm text-gray-500">{t('Fair price')}</span>
            <span className="text-3xl font-bold text-lagoon-700 tabular-nums">{money.range(fair.low, fair.high)}</span>
          </p>
        </div>

        {/* Quote scale */}
        <div>
          <div className="relative h-3.5 mt-6 rounded-full bg-red-100">
            <div className="absolute inset-y-0 rounded-full bg-amber-200" style={{ left: pct(fair.high), width: `calc(${pct(fair.high * 1.4)} - ${pct(fair.high)})` }} />
            <div className="absolute inset-y-0 rounded-full bg-emerald-500" style={{ left: pct(fair.low), width: `calc(${pct(fair.high)} - ${pct(fair.low)})` }} />
            {quote > 0 && (
              <div
                className="absolute -top-6 -translate-x-1/2 flex flex-col items-center text-xs font-semibold text-ink whitespace-nowrap transition-[left] motion-reduce:transition-none"
                style={{ left: `clamp(28px, ${pct(quote)}, calc(100% - 28px))` }}
              >
                {t('Asked {amount}', { amount: quote.toLocaleString(intl) })}
                <span className="mt-0.5 h-8 w-[3px] rounded bg-ink" />
              </div>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />{t('Fair')}</span>
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-amber-200" />{t('A bit high')}</span>
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-red-100" />{t('Overcharging')}</span>
          </div>
        </div>

        <div className={`rounded-xl px-4 py-3 ${VERDICT[verdict.kind].tone}`}>
          <p className="text-lg font-bold">{t(VERDICT[verdict.kind].title)}</p>
          <p className="text-sm text-ink">{verdictText[verdict.kind]}</p>
        </div>

        {quote > fair.high && (
          <button
            className="justify-self-start px-4 py-2.5 rounded-lg bg-lagoon-700 text-white font-semibold text-sm hover:bg-lagoon-600"
            onClick={() => {
              trackEvent('fairprice_show_offer', { counter: verdict.counterOffer });
              onShow({
                sinhala: `රුපියල් ${counter}ට යමුද?`,
                tamil: `${counter} ரூபாய்க்கு போகலாமா?`,
                // For the visitor, in their language: what the Sinhala and Tamil say.
                english: t('"Shall we go for {amount} rupees?"', { amount: verdict.counterOffer.toLocaleString(intl) }),
              });
            }}
          >
            {t('Show my offer to the driver')}
          </button>
        )}

        {/* Ride app comparison */}
        <div className="grid gap-3 border-t border-sand-200 pt-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-lagoon-700">{t('Compare with ride apps')}</h3>
            {unverified && <span className="text-[11px] font-semibold uppercase tracking-wide rounded-full bg-saffron-50 text-saffron-700 px-2 py-0.5">{t('Estimates')}</span>}
          </div>
          <div className="grid gap-2.5">
            {options.map((o) => (
              <Row key={o.rule.code} label={t(o.rule.label)} note={o.rule.note && t(o.rule.note)} low={o.low} high={o.high} max={barMax} money={money}
                   color={o.rule.kind === 'street' ? 'bg-saffron-400' : 'bg-lagoon-600'} best={o.cheapestTuk} />
            ))}
            {quote > 0 && <Row label={t('Driver asked')} note={t('Your quote')} low={quote} high={quote} max={barMax} money={money} color="bg-red-500" />}
          </div>
          <p className="text-xs text-gray-500">
            {t('App prices are worked out from published rate cards, not live quotes. Surge pricing, waiting time and tolls change the real price, so check the app before you book.')}
          </p>
        </div>

        <div className="rounded-xl bg-lagoon-900 text-sand-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm">{t('Longer trip or a day out? Book a Travilo driver at a fixed price.')}</p>
          <Link
            href={href('/#contact')}
            className="px-4 py-2 rounded-lg bg-saffron-400 text-ink text-sm font-semibold hover:bg-saffron-300"
            onClick={() => trackEvent('click', { event_category: 'fairprice', event_label: 'book_travilo_driver' })}
          >
            {t('Get a quote')}
          </Link>
        </div>
      </div>
    </div>
  );
}

/** label and note arrive translated. */
function Row({ label, note, low, high, max, money, color, best }: {
  label: string; note: string | null; low: number; high: number; max: number; money: Money; color: string; best?: boolean;
}) {
  const { t } = useI18n();
  return (
    <div className="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)_auto] items-center gap-3 text-sm">
      <div className="font-semibold text-ink leading-tight">
        {label}
        {best && <span className="ml-1 align-middle text-[10px] font-bold uppercase tracking-wide rounded-full bg-emerald-50 text-emerald-700 px-1.5 py-0.5">{t('Cheapest tuk')}</span>}
        {note && <span className="block text-xs font-normal text-gray-500">{note}</span>}
      </div>
      <div className="relative h-2.5 rounded-full bg-gray-100">
        <span className={`absolute inset-y-0 min-w-[6px] rounded-full ${color}`} style={{ left: `${(low / max) * 100}%`, width: `${((high - low) / max) * 100}%` }} />
      </div>
      <div className="text-right font-medium tabular-nums whitespace-nowrap">{money.range(low, high)}</div>
    </div>
  );
}
