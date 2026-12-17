'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FairPriceData } from '@/lib/fairprice/types';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import FareChecker from './FareChecker';
import PriceList from './PriceList';
import ScamAlerts from './ScamAlerts';
import Phrases from './Phrases';
import ShowToDriver, { type ShownPhrase } from './ShowToDriver';
import { makeMoney, type Currency } from './money';

const TABS = [
  { id: 'fares', label: m('Tuk-tuk fares') },
  { id: 'prices', label: m('Price list') },
  { id: 'scams', label: m('Scam alerts') },
  { id: 'phrases', label: m('Phrases') },
] as const;
type TabId = (typeof TABS)[number]['id'];

export default function FairPriceApp({ data }: { data: FairPriceData }) {
  const { t, intl } = useI18n();
  const [tab, setTab] = useState<TabId>('fares');
  const [currency, setCurrency] = useState<Currency>('LKR');
  const [shown, setShown] = useState<ShownPhrase | null>(null);
  const free = t('Free');
  const money = useMemo(() => makeMoney(currency, data.usdLkrRate, intl, free), [currency, data.usdLkrRate, intl, free]);
  const closeShown = useCallback(() => setShown(null), []);

  // Tabs follow the URL hash so /fair-prices#scams can be shared.
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1) as TabId;
      if (TABS.some((x) => x.id === h)) setTab(h);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  const choose = (id: TabId) => {
    setTab(id);
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-sand-200">
        <div role="tablist" aria-label={t('FairPrice sections')} className="flex gap-1 overflow-x-auto -mb-px">
          {TABS.map((item) => (
            <button
              key={item.id}
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={tab === item.id}
              aria-controls={`panel-${item.id}`}
              onClick={() => choose(item.id)}
              className={`shrink-0 px-4 py-3 text-sm sm:text-base font-semibold border-b-[3px] transition-colors ${
                tab === item.id ? 'border-saffron-400 text-lagoon-700' : 'border-transparent text-gray-500 hover:text-lagoon-700'
              }`}
            >
              {t(item.label)}
            </button>
          ))}
        </div>
        <div role="group" aria-label={t('Currency')} className="mb-2 inline-flex rounded-full border border-sand-200 bg-white p-1">
          {(['LKR', 'USD'] as const).map((c) => (
            <button
              key={c}
              aria-pressed={currency === c}
              onClick={() => setCurrency(c)}
              className={`px-3 py-1 rounded-full text-xs font-bold ${currency === c ? 'bg-lagoon-700 text-white' : 'text-gray-500'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <section role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === 'fares' && <FareChecker rules={data.fareRules} routes={data.routes} money={money} onShow={setShown} />}
        {tab === 'prices' && <PriceList items={data.prices} usdLkrRate={data.usdLkrRate} money={money} />}
        {tab === 'scams' && <ScamAlerts scams={data.scams} />}
        {tab === 'phrases' && <Phrases phrases={data.phrases} onShow={setShown} />}
      </section>

      <ShowToDriver phrase={shown} onClose={closeShown} />
    </div>
  );
}
