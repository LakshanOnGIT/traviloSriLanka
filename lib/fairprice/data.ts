import 'server-only';
import { publicClient } from '@/lib/supabase/public';
import { sampleData } from './sample';
import type { FairPriceData } from './types';

/**
 * Everything the FairPrice page shows. Reads Supabase when it is configured;
 * otherwise, or if any query fails, falls back to the bundled sample data so the page never breaks.
 */
export async function getFairPriceData(): Promise<FairPriceData> {
  const db = publicClient();
  if (!db) return sampleData();

  const [settings, rules, routes, prices, scams, phrases] = await Promise.all([
    db.from('app_settings').select('value').eq('key', 'usd_lkr_rate').maybeSingle(),
    db.from('fare_rules').select('*').order('sort'),
    db.from('fare_routes').select('id, region, from_name, to_name, km').eq('active', true).order('sort'),
    db.from('price_items').select('id, category, name, min_amount, max_amount, currency, note, verified_at').eq('active', true).order('sort'),
    db.from('scams').select('id, title, area, severity, body, how_to_avoid').eq('status', 'published').order('sort'),
    db.from('phrases').select('id, english, sinhala, sinhala_latin, tamil, tamil_latin').order('sort'),
  ]);

  const failed = [settings, rules, routes, prices, scams, phrases].find((r) => r.error);
  if (failed || !rules.data?.length) {
    console.error('FairPrice: database read failed, using sample data', failed?.error?.code);
    return sampleData();
  }

  // Postgres numeric arrives as a string; coerce the fields the maths uses.
  const num = (v: unknown) => Number(v);
  return {
    usdLkrRate: num(settings.data?.value ?? 300),
    fareRules: rules.data.map((r) => ({
      ...r,
      base: num(r.base), per_km: num(r.per_km), min_fare: num(r.min_fare),
      low_factor: num(r.low_factor), high_factor: num(r.high_factor),
      high_min: num(r.high_min), night_multiplier: num(r.night_multiplier),
    })),
    routes: (routes.data ?? []).map((r) => ({ ...r, km: num(r.km) })),
    prices: (prices.data ?? []).map((p) => ({ ...p, min_amount: num(p.min_amount), max_amount: num(p.max_amount) })),
    scams: scams.data ?? [],
    phrases: phrases.data ?? [],
    source: 'database',
  };
}
