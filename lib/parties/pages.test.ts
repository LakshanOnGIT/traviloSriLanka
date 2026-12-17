import { describe, expect, it } from 'vitest';
import { weeklyParties } from './data';
import { partyDescription, partyPage, partyTitle } from './pages';

const byId = (id: string) => weeklyParties.find((p) => p.id === id)!;

describe('party page titles', () => {
  it.each(weeklyParties.map((p) => [p.id, p] as const))('%s fits and starts with the headline', (_, p) => {
    const t = partyTitle(p);
    expect(t.length).toBeLessThanOrEqual(60);
    expect(t.startsWith(partyPage(p).headline)).toBe(true);
    expect(t).not.toContain('Time & Entry');
  });

  it('never cuts a price at its thousands comma', () => {
    for (const p of weeklyParties) expect(partyTitle(p)).not.toMatch(/LKR \d{1,3}(?![\d,])/);
  });

  it('carries the facts people search for', () => {
    expect(partyTitle(byId('lazies-tuesday'))).toContain('Free before 8 pm');
    expect(partyTitle(byId('mono'))).toContain('Wed & Sun');
    expect(partyTitle(byId('mono'))).toContain('Free Entry');
    expect(partyTitle(byId('beach-break-monday'))).toContain('LKR 1,000');
  });

  it('says how to get there when the listing has no time or price', () => {
    expect(partyTitle(byId('secret-jungle-party'))).toBe('Secret Jungle Party, Hiriketiya: Fridays & How to Get There');
  });
});

describe('party page snippets', () => {
  it.each(weeklyParties.map((p) => [p.id, p] as const))('%s fits and never says "times vary"', (_, p) => {
    const d = partyDescription(p);
    expect(d.length).toBeLessThanOrEqual(160);
    expect(d).not.toContain('times vary');
    // The venue is left out when the name already says it (not "Secret Jungle Party at Secret Jungle Party").
    expect(d).not.toMatch(/^(.+?) at \1,/);
  });

  it('keeps the entry price', () => {
    expect(partyDescription(byId('lazies-tuesday'))).toContain('Free before 8 pm');
  });
});
