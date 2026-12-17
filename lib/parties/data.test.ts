import { describe, expect, it } from 'vitest';
import { areas, dryDays, partyEvents, weeklyParties } from './data';

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const areaIds = new Set(areas.map((a) => a.id));

describe('party listings', () => {
  it('have unique ids', () => {
    const ids = [...weeklyParties.map((p) => p.id), ...partyEvents.map((e) => e.id)];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(weeklyParties.map((p) => [p.id, p] as const))('%s is complete and sourced', (_, p) => {
    expect(areaIds.has(p.area)).toBe(true);
    expect(p.days.length).toBeGreaterThan(0);
    p.days.forEach((d) => expect(d >= 0 && d <= 6).toBe(true));
    if (p.start) expect(p.start).toMatch(TIME);
    if (p.end) expect(p.end).toMatch(TIME);
    expect(p.lastChecked).toMatch(/^\d{4}-\d{2}$/);
    expect(p.sources.length).toBeGreaterThan(0);
    [...p.sources, ...p.links.map((l) => l.url)].forEach((u) => expect(u).toMatch(/^https:\/\//));
  });

  it.each(partyEvents.map((e) => [e.id, e] as const))('event %s has a date or a usual time, and a source', (_, e) => {
    if (e.status === 'confirmed') expect(e.start).toMatch(DATE);
    else expect(e.usually).toBeTruthy();
    if (e.end) expect(e.end >= e.start!).toBe(true);
    if (e.area) expect(areaIds.has(e.area)).toBe(true);
    expect(e.sources.length).toBeGreaterThan(0);
  });

  it('lists dry days in date order', () => {
    const dates = dryDays.map((d) => d.date);
    dates.forEach((d) => expect(d).toMatch(DATE));
    expect([...dates].sort()).toEqual(dates);
  });
});

describe('party pages', () => {
  it('every weekly party has a page with a unique slug', async () => {
    const { PARTY_PAGES } = await import('./pages');
    weeklyParties.forEach((p) => expect(PARTY_PAGES[p.id], p.id).toBeTruthy());
    const slugs = Object.values(PARTY_PAGES).map((x) => x.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((s) => expect(s).toMatch(/^[a-z0-9-]+$/));
  });
});
