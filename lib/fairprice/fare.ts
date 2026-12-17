import type { FareRule } from './types';

export const round50 = (n: number) => Math.round(n / 50) * 50;

/** Distance-based fare before any range is applied. */
export function baseFare(rule: FareRule, km: number, night: boolean): number {
  const distance = Math.max(0, km - 1);
  const fare = Math.max(rule.min_fare, rule.base + rule.per_km * distance);
  return fare * (night ? rule.night_multiplier : 1);
}

export type Range = { low: number; high: number };

/** Expected price range for one way of travelling, rounded to LKR 50. */
export function fareRange(rule: FareRule, km: number, night: boolean): Range {
  const fare = baseFare(rule, km, night);
  const low = round50(fare * rule.low_factor);
  const high = round50(Math.max(fare * rule.high_factor, rule.high_min));
  return { low, high: Math.max(low, high) };
}

export type VerdictKind = 'empty' | 'low' | 'fair' | 'high' | 'overcharge';

export type Verdict = {
  kind: VerdictKind;
  counterOffer: number;
  /** quote divided by the top of the fair range, e.g. 2.4 */
  times: number;
};

/** Compare a driver's quote with the fair street range. */
export function judgeQuote(quote: number, fair: Range): Verdict {
  const counterOffer = round50((fair.low + fair.high) / 2);
  const times = fair.high > 0 ? Math.round((quote / fair.high) * 10) / 10 : 0;
  let kind: VerdictKind;
  if (!quote || quote <= 0) kind = 'empty';
  else if (quote < fair.low * 0.9) kind = 'low';
  else if (quote <= fair.high) kind = 'fair';
  else if (quote <= fair.high * 1.4) kind = 'high';
  else kind = 'overcharge';
  return { kind, counterOffer, times };
}

export type Comparison = Range & { rule: FareRule; cheapestTuk: boolean };

/** Street tuk plus each ride app, with the cheapest tuk option marked. */
export function compareOptions(rules: FareRule[], km: number, night: boolean): Comparison[] {
  const rows = [...rules]
    .sort((a, b) => a.sort - b.sort)
    .map((rule) => ({ rule, ...fareRange(rule, km, night), cheapestTuk: false }));
  const tuks = rows.filter((r) => r.rule.vehicle === 'tuk');
  if (tuks.length) {
    const best = tuks.reduce((a, b) => (b.low < a.low ? b : a));
    best.cheapestTuk = true;
  }
  return rows;
}
