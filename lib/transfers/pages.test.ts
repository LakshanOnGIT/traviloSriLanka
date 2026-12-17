import { describe, expect, it } from 'vitest';
import { routes } from './routes';
import { ROUTE_PAGES, relatedRoutes, routeBySlug, routeDescription, routeFaqs, routeGuide, routePath, routeTitle } from './pages';

describe('transfer route pages', () => {
  it('every priced route has a page, and every page a route', () => {
    for (const r of routes) expect(ROUTE_PAGES[r.id], r.id).toBeDefined();
    expect(Object.keys(ROUTE_PAGES).sort()).toEqual(routes.map((r) => r.id).sort());
  });

  it('slugs are unique, lower-case words and find their route', () => {
    const slugs = routes.map((r) => r.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const r of routes) {
      expect(r.slug).toMatch(/^[a-z]+(-[a-z]+)*$/);
      expect(routeBySlug(r.slug)).toBe(r);
      expect(routePath(r)).toBe(`/transfers/${r.slug}`);
    }
    expect(routeBySlug('nowhere')).toBeUndefined();
  });

  it('titles and descriptions fit search results and show the current price', () => {
    for (const r of routes) {
      const title = `${routeTitle(r)} | Travilo`;
      expect(title.length, title).toBeLessThanOrEqual(70);
      expect(title).toContain(`USD ${r.car}`);
      const d = routeDescription(r);
      expect(d.length, d).toBeLessThanOrEqual(170);
      expect(d).toContain(`USD ${r.van}`);
    }
  });

  it('answers the price and time questions with the route data', () => {
    for (const r of routes) {
      const faqs = routeFaqs(r);
      expect(faqs[0].a).toContain(`USD ${r.car}`);
      expect(faqs[1].a.toLowerCase()).toContain(r.time.toLowerCase());
      expect(faqs.some((f) => f.a.includes(`USD ${r.car * 2}`))).toBe(true);
    }
  });

  it('links each route to others and to an existing guide', () => {
    for (const r of routes) {
      const rel = relatedRoutes(r);
      expect(rel.length, r.id).toBeGreaterThan(0);
      expect(rel).not.toContain(r);
      if (ROUTE_PAGES[r.id].guide) expect(routeGuide(r), r.id).toBeDefined();
    }
  });
});
