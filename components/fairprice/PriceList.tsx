'use client';
import { useMemo, useState } from 'react';
import type { PriceItem } from '@/lib/fairprice/types';
import { useI18n } from '@/lib/i18n/client';
import type { Money } from './money';

// Categories, names and notes come from the database in English and are shown with t()
// (the bundled ones are marked in lib/fairprice/content.ts). Search matches both languages.
export default function PriceList({ items, usdLkrRate, money }: { items: PriceItem[]; usdLkrRate: number; money: Money }) {
  const { t } = useI18n();
  const [q, setQ] = useState('');
  const toLkr = (p: PriceItem, v: number) => (p.currency === 'USD' ? v * usdLkrRate : v);

  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const text = (p: PriceItem) => `${p.category} ${p.name} ${p.note ?? ''}`;
    const shown = (p: PriceItem) => `${t(p.category)} ${t(p.name)} ${p.note ? t(p.note) : ''}`;
    const match = (p: PriceItem) => !needle || `${text(p)} ${shown(p)}`.toLowerCase().includes(needle);
    const map = new Map<string, PriceItem[]>();
    items.filter(match).forEach((p) => map.set(p.category, [...(map.get(p.category) ?? []), p]));
    return Array.from(map.entries());
  }, [items, q, t]);

  return (
    <div className="grid gap-5">
      <input
        type="search"
        id="fp-price-search"
        aria-label={t('Search prices')}
        placeholder={t('Search, e.g. coconut, Sigiriya, train')}
        className="w-full max-w-md rounded-lg border-2 border-sand-200 bg-white px-3 py-2.5 focus:border-saffron-400 focus:outline-none focus:ring-2 focus:ring-saffron-400/40"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {groups.length === 0 ? (
        <p className="text-gray-500">{t('Nothing matches “{query}”. Try another word.', { query: q })}</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 items-start">
          {groups.map(([category, rows]) => (
            <div key={category} className="bg-white rounded-2xl border border-sand-200 p-5">
              <h3 className="font-bold text-lagoon-700 mb-2">{t(category)}</h3>
              <ul>
                {rows.map((p) => (
                  <li key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 py-2.5 border-t border-sand-200 first:border-t-0">
                    <span className="text-ink">{t(p.name)}</span>
                    <span className="text-right font-semibold tabular-nums whitespace-nowrap">
                      {money.range(toLkr(p, p.min_amount), toLkr(p, p.max_amount))}
                    </span>
                    <span className="col-span-2 text-xs text-gray-500">
                      {p.note && t(p.note)}
                      {!p.verified_at && <span className="ml-1 text-saffron-700">· {t('not yet verified')}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      <p className="text-sm text-gray-500 max-w-2xl">
        {t('Bottled water, soft drinks and packaged snacks have a maximum retail price (MRP) printed on the label. Paying more than the MRP is an overcharge.')}
      </p>
    </div>
  );
}
