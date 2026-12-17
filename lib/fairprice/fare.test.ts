import { describe, expect, it } from 'vitest';
import { baseFare, compareOptions, fareRange, judgeQuote, round50 } from './fare';
import { sampleData } from './sample';

const rules = sampleData().fareRules;
const street = rules.find((r) => r.code === 'street_tuk')!;

describe('fare maths', () => {
  it('rounds to the nearest 50 rupees', () => {
    expect(round50(1074)).toBe(1050);
    expect(round50(1076)).toBe(1100);
  });

  it('charges the minimum fare on very short trips', () => {
    expect(baseFare(street, 0.5, false)).toBe(200);
  });

  it('adds the per-km rate after the first km', () => {
    // 100 + 90 * 11
    expect(baseFare(street, 12, false)).toBe(1090);
  });

  it('applies the night multiplier', () => {
    expect(baseFare(street, 12, true)).toBeCloseTo(1308);
  });

  it('gives the street range with the tourist allowance', () => {
    // 1090 → low 1100, high 1090 * 1.3 = 1417 → 1400
    expect(fareRange(street, 12, false)).toEqual({ low: 1100, high: 1400 });
  });

  it('never returns a high below the low', () => {
    const r = fareRange({ ...street, high_factor: 0.5, high_min: 0 }, 5, false);
    expect(r.high).toBeGreaterThanOrEqual(r.low);
  });
});

describe('quote verdicts', () => {
  const fair = { low: 300, high: 450 };
  it.each([
    [0, 'empty'],
    [200, 'low'],
    [300, 'fair'],
    [450, 'fair'],
    [600, 'high'],
    [1500, 'overcharge'],
  ])('quote %i is %s', (quote, kind) => {
    expect(judgeQuote(quote, fair).kind).toBe(kind);
  });

  it('suggests the middle of the fair range as a counter-offer', () => {
    expect(judgeQuote(1500, fair).counterOffer).toBe(400);
  });

  it('says how many times the fair price a quote is', () => {
    expect(judgeQuote(1350, fair).times).toBe(3);
  });
});

describe('app comparison', () => {
  it('marks exactly one cheapest tuk and never a car', () => {
    const rows = compareOptions(rules, 3, false);
    const marked = rows.filter((r) => r.cheapestTuk);
    expect(marked).toHaveLength(1);
    expect(marked[0].rule.vehicle).toBe('tuk');
  });

  it('keeps the street tuk first', () => {
    expect(compareOptions(rules, 3, false)[0].rule.code).toBe('street_tuk');
  });
});
