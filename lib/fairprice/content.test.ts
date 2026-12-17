import { describe, expect, it } from 'vitest';
import seed from '@/data/fairprice-seed.json';
import { AREA_TEXT, FARE_RULE_TEXT, PHRASE_TEXT, PRICE_TEXT, SCAM_TEXT } from './content';

const marked = new Set([...AREA_TEXT, ...FARE_RULE_TEXT, ...PRICE_TEXT, ...SCAM_TEXT, ...PHRASE_TEXT]);

describe('FairPrice text marked for translation', () => {
  it('covers every sentence of the bundled data', () => {
    const sentences = [
      ...seed.fare_rules.map((r) => r.note),
      ...seed.price_items.flatMap((p) => [p.category, p.note]),
      ...seed.scams.flatMap((s) => [s.title, s.body, s.how_to_avoid]),
      ...seed.phrases.map((p) => p.english),
    ].filter((v): v is string => Boolean(v));
    expect(sentences.filter((s) => !marked.has(s))).toEqual([]);
  });

  it('marks nothing the bundled data no longer has', () => {
    const seedText = new Set<string>(
      [
        ...seed.fare_rules.flatMap((r) => [r.label, r.note]),
        ...seed.fare_routes.map((r) => r.region),
        ...seed.price_items.flatMap((p) => [p.category, p.name, p.note]),
        ...seed.scams.flatMap((s) => [s.title, s.area, s.body, s.how_to_avoid]),
        ...seed.phrases.map((p) => p.english),
      ].filter((v): v is string => Boolean(v)),
    );
    const extra = ['No details given.'];
    expect([...marked].filter((s) => !seedText.has(s) && !extra.includes(s))).toEqual([]);
  });
});
