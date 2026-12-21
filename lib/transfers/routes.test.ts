import { describe, expect, it } from 'vitest';
import { routeVehicles, routes, transferPrice } from './routes';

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
    expect(transferPrice(r, 'suv', true)).toBe(r.suv! * 2);
  });

  it('offers the Premium SUV on the south-coast routes only, priced above the van', () => {
    const withSuv = routes.filter((r) => r.suv);
    expect(withSuv.map((r) => r.id).sort()).toEqual(
      ['cmb-bentota', 'cmb-galle', 'cmb-hiriketiya', 'cmb-matara', 'cmb-mirissa', 'cmb-weligama',
        'mirissa-ella', 'mirissa-galle', 'mirissa-hikkaduwa', 'mirissa-hiriketiya', 'mirissa-udawalawe', 'mirissa-yala'],
    );
    withSuv.forEach((r) => {
      expect(r.suv!).toBeGreaterThan(r.van);
      expect(r.suv! % 5).toBe(0);
      expect(routeVehicles(r)).toEqual(['car', 'van', 'suv']);
    });
    const kandy = routes.find((x) => x.id === 'cmb-kandy')!;
    expect(routeVehicles(kandy)).toEqual(['car', 'van']);
    expect(transferPrice(kandy, 'suv', false)).toBeNull();
  });
});
