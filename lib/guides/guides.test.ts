import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { destinations, monthDescription, months, travelFaqs } from './index';

const slugs = new Set(destinations.map((d) => d.slug));
const publicFile = (p: string) => existsSync(join(__dirname, '..', '..', 'public', p));

describe('destination guides', () => {
  it('have unique slugs', () => {
    expect(slugs.size).toBe(destinations.length);
  });

  it.each(destinations.map((d) => [d.slug, d] as const))('%s is complete and links only to real guides', (_, d) => {
    expect(d.seoTitle.length).toBeLessThanOrEqual(60);
    expect(d.seoDescription.length).toBeGreaterThanOrEqual(120);
    expect(d.seoDescription.length).toBeLessThanOrEqual(165);
    expect(d.thingsToDo.length).toBeGreaterThanOrEqual(5);
    expect(d.faqs.length).toBeGreaterThanOrEqual(4);
    expect(publicFile(d.image)).toBe(true);
    d.nearby.forEach((n) => expect(slugs.has(n)).toBe(true));
    expect(d.nearby).not.toContain(d.slug);
  });
});

describe('month guides', () => {
  it.each(months.map((m) => [m.slug, m] as const))('%s has a search title and snippet that fit', (_, m) => {
    expect(m.seoTitle.startsWith(`Sri Lanka Weather in ${m.name}`)).toBe(true);
    expect(m.seoTitle.length).toBeLessThanOrEqual(55);
    const d = monthDescription(m);
    expect(d.length).toBeLessThanOrEqual(160);
    expect(d.startsWith(m.verdict)).toBe(true);
  });
  it("quotes a temperature in a title only when that month's weather notes give it", () => {
    for (const m of months) {
      for (const t of m.seoTitle.match(/\d+(?:–\d+)? °C/g) ?? []) {
        expect(m.weather.some((w) => w.note.includes(t.replace(/ °C$/, '')))).toBe(true);
      }
    }
  });
  it('cover all 12 months in order', () => {
    expect(months.map((m) => m.month)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });

  it.each(months.map((m) => [m.slug, m] as const))('%s has every region and real destinations', (_, m) => {
    expect(m.weather).toHaveLength(4);
    expect(m.goTo.length).toBeGreaterThan(0);
    m.goTo.forEach((s) => expect(slugs.has(s)).toBe(true));
    expect(m.faqs.length).toBeGreaterThan(0);
  });
});

describe('travel FAQ', () => {
  it('has answers for every question', () => {
    travelFaqs.forEach((t) => t.faqs.forEach((f) => expect(f.a.length).toBeGreaterThan(20)));
  });
});
