'use client';
import { useState } from 'react';
import type { Scam } from '@/lib/fairprice/types';
import { trackEvent } from '@/lib/analytics';
import { trackFormError } from '@/components/site/AnalyticsEvents';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';

// Area values stay English (they are compared and sent with a report); they are shown with t().
// Area words are marked in lib/fairprice/content.ts; the rest are place names.
const AREAS = ['Colombo', 'Negombo', 'Kandy', 'Ella', 'South coast', 'Cultural Triangle', 'Anywhere'];
const SEVERITY: Record<Scam['severity'], { label: string; cls: string }> = {
  high: { label: m('High risk'), cls: 'bg-red-50 text-red-700' },
  med: { label: m('Common'), cls: 'bg-amber-50 text-amber-800' },
  low: { label: m('Minor'), cls: 'bg-gray-100 text-gray-600' },
};

export default function ScamAlerts({ scams }: { scams: Scam[] }) {
  const { t, rich } = useI18n();
  const [area, setArea] = useState('All');
  const shown = scams.filter((s) => area === 'All' || s.area === area || s.area === 'Anywhere');

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label={t('Filter by area')}>
        {[m('All'), ...AREAS].map((a) => (
          <button
            key={a}
            aria-pressed={area === a}
            onClick={() => setArea(a)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              area === a ? 'bg-lagoon-700 text-white border-lagoon-700' : 'bg-white text-lagoon-700 border-sand-200 hover:border-saffron-400'
            }`}
          >
            {t(a)}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="text-gray-500">{t('No alerts for this area yet.')}</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 items-start">
          {shown.map((s) => (
            <article key={s.id} className="bg-white rounded-2xl border border-sand-200 p-5 grid gap-2">
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wide rounded-full bg-lagoon-700/5 text-lagoon-700 px-2 py-0.5">{t(s.area)}</span>
                <span className={`text-[11px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 ${SEVERITY[s.severity].cls}`}>{t(SEVERITY[s.severity].label)}</span>
              </div>
              <h3 className="font-bold text-lagoon-700">{t(s.title)}</h3>
              <p className="text-sm text-gray-600">{t(s.body)}</p>
              {s.how_to_avoid && (
                <p className="text-sm text-ink">
                  {rich('<b>Do this:</b> {advice}', { b: (c) => <b className="text-emerald-700">{c}</b> }, { advice: t(s.how_to_avoid) })}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      <ReportForm />
    </div>
  );
}

// Messages are kept in English (ours and the API's) and shown with t().
function ReportForm() {
  const { t } = useI18n();
  const [state, setState] = useState<{ status: 'idle' | 'sending' | 'done' | 'error'; message?: string }>({ status: 'idle' });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ status: 'sending' });
    try {
      const res = await fetch('/api/fair-prices/scam-reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || m('Could not send the report. Please try again.'));
      form.reset();
      trackEvent('fairprice_scam_report', { area: data.area });
      setState({ status: 'done', message: m('Thank you. A moderator checks each report before it is published.') });
    } catch (err) {
      trackFormError('scam_report', 'not_sent');
      setState({ status: 'error', message: (err as Error).message });
    }
  }

  const field = 'w-full rounded-lg border-2 border-sand-200 bg-white px-3 py-2.5 focus:border-saffron-400 focus:outline-none focus:ring-2 focus:ring-saffron-400/40';
  return (
    <form data-form="scam_report" onSubmit={submit} className="bg-white rounded-2xl border border-sand-200 p-6 grid gap-4 max-w-3xl">
      <h3 className="text-lg font-bold text-lagoon-700">{t('Report a scam or overcharge')}</h3>
      <div className="grid gap-4 sm:grid-cols-[12rem_minmax(0,1fr)]">
        <label className="grid gap-1.5 text-sm font-semibold" htmlFor="fp-r-area">
          {t('Area')}
          <select id="fp-r-area" name="area" className={field} defaultValue="Anywhere">
            {AREAS.map((a) => (
              <option key={a} value={a}>
                {t(a)}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-semibold" htmlFor="fp-r-title">
          {t('What happened, in short')}
          <input id="fp-r-title" name="title" required minLength={3} maxLength={120} className={field} placeholder={t('e.g. Fake ticket seller at the station')} />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="fp-r-details">
        {t('Details')}
        <textarea id="fp-r-details" name="details" rows={3} maxLength={1000} className={field} placeholder={t('What was said, what it cost, how to avoid it')} />
      </label>
      {/* Hidden from people; bots fill it in. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={state.status === 'sending'}
          className="px-5 py-2.5 rounded-lg bg-saffron-400 text-ink font-semibold hover:bg-saffron-300 disabled:opacity-60"
        >
          {state.status === 'sending' ? t('Sending…') : t('Send report')}
        </button>
        {state.message && (
          <p className={`text-sm ${state.status === 'error' ? 'text-red-700' : 'text-emerald-700'}`} role="status">{t(state.message)}</p>
        )}
      </div>
    </form>
  );
}
