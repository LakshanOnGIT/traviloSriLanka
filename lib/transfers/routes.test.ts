import { describe, expect, it } from 'vitest';
import { routes, transferPrice } from './routes';

describe('transfer routes', () => {
  it('have unique ids and sensible prices', () => {
    expect(new Set(routes.map((r) => r.id)).size).toBe(routes.length);
    routes.forEach((r) => {
      expect(r.car).toBeGreaterThan(0);
      expect(r.van).toBeGreaterThan(r.car);
      expect(r.time).toMatch(/^about /);
    });
  });

  it('doubles the price for a return trip', () => {
    const r = routes.find((x) => x.id === 'cmb-mirissa')!;
    expect(transferPrice(r, 'car', false)).toBe(r.car);
    expect(transferPrice(r, 'van', true)).toBe(r.van * 2);
  });
});
