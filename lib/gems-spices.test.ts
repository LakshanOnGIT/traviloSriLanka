import { describe, expect, it } from 'vitest';
import { NO_COMMISSION, SOURCES, experiences, gemRules, gemsSpicesFaqs, spiceTips } from './gems-spices';

describe('gems & spices guide', () => {
  it('keeps the no-commission promise on the page and in the FAQ', () => {
    expect(NO_COMMISSION).toMatch(/no commission/i);
    expect(gemsSpicesFaqs.some((f) => /commission/i.test(f.q) && /^No\b/.test(f.a))).toBe(true);
  });

  it('offers the four agreed trips, each with a WhatsApp message for the team', () => {
    expect(experiences.map((e) => e.id)).toEqual(['gem-mine', 'cinnamon', 'spice-garden', 'gem-testing']);
    for (const e of experiences) {
      expect(e.ask).toMatch(/^Hi Travilo/);
      expect(e.points.length).toBeGreaterThan(0);
    }
  });

  it('has buying advice, questions and official https sources', () => {
    expect(gemRules.length).toBeGreaterThanOrEqual(5);
    expect(spiceTips.length).toBeGreaterThanOrEqual(3);
    expect(gemsSpicesFaqs.length).toBeGreaterThanOrEqual(5);
    for (const s of SOURCES) expect(s.url).toMatch(/^https:\/\//);
  });
});
