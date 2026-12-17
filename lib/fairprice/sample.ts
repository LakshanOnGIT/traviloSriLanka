import seed from '@/data/fairprice-seed.json';
import type { FairPriceData, FareRule, PriceItem, Scam } from './types';

/** The bundled starting data, shaped like the database rows. */
export function sampleData(): FairPriceData {
  return {
    usdLkrRate: seed.settings.usd_lkr_rate,
    fareRules: seed.fare_rules as FareRule[],
    routes: seed.fare_routes.map((r, i) => ({ id: i + 1, ...r })),
    prices: seed.price_items.map((p, i) => ({ id: i + 1, ...p })) as PriceItem[],
    scams: seed.scams.map((s, i) => ({ id: i + 1, ...s })) as Scam[],
    phrases: seed.phrases.map((p, i) => ({ id: i + 1, ...p })),
    source: 'sample',
  };
}
