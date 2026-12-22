import { describe, expect, it } from 'vitest';
import { tours } from '@/components/home/data';
import { TOUR_PAGES, otherTours, tourBySlug, tourDescription, tourFaqs, tourGuides, tourPage, tourPath, tourPrice } from './pages';

describe('tour pages', () => {
  it('every home page tour has a page, and every page a tour', () => {
    expect(Object.keys(TOUR_PAGES).map(Number).sort()).toEqual(tours.map((t) => t.id).sort());
  });

  it('slugs are unique, lower-case and find their tour', () => {
    expect(new Set(tours.map(tourPath)).size).toBe(tours.length);
    for (const t of tours) {
      const { slug } = t;
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(tourBySlug(slug)).toBe(t);
    }
    expect(tourBySlug('nowhere')).toBeUndefined();
  });

  it('titles and descriptions fit search results', () => {
    for (const t of tours) {
      const title = `${tourPage(t).seoTitle} | Travilo`;
      expect(title.length, title).toBeLessThanOrEqual(65);
      const d = tourDescription(t);
      expect(d.length, d).toBeLessThanOrEqual(165);
      expect(d).toContain(`USD ${tourPrice(t)}`);
    }
  });

  it('plans one entry per day, with a night for each day but the last', () => {
    for (const t of tours) {
      const { days } = tourPage(t);
      expect(days).toHaveLength(t.dayCount);
      expect(days.slice(0, -1).every((d) => d.night), t.name).toBe(true);
      expect(days[days.length - 1].night).toBeUndefined();
    }
  });

  it('covers every place on the home page card', () => {
    for (const t of tours) {
      const text = JSON.stringify(tourPage(t).days);
      for (const place of t.route.split(' · ')) expect(text, `${t.name}: ${place}`).toContain(place);
    }
  });

  it('answers the price question and links to guides and other tours', () => {
    for (const t of tours) {
      expect(tourFaqs(t)[0].a).toContain(`USD ${tourPrice(t)}`);
      expect(tourFaqs(t)[0].a).toContain('Fuel, tolls, parking');
      expect(tourGuides(t).length).toBeGreaterThan(1);
      expect(otherTours(t)).toHaveLength(tours.length - 1);
    }
  });
});
