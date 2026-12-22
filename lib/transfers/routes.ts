// Fixed transfer prices for /transfers and the transfer booking form.
//
// Peak season 2026/27 (owner, 7 Dec 2026): +USD 10 on every route, +USD 5 on routes under USD 50.
// Off-season prices were USD 10 (or 5) lower; bring them back down around April.
// Confirmed by the owner 1 Dec 2026: set at or just under the prices competitors publish for the same routes
// (Daytrip, Mirissa Cabs, Kiwitaxi, Lakpura; see the business plan, section 3). Review them every quarter
// against your own and partner drivers' costs
// (exchange rate, fuel price). Travel times match the destination guides.
//
// Airport to Hikkaduwa and Negombo added 22 Dec 2026 at peak prices (approved by the owner).
// Negombo needs a driver based near the airport. Off-season, take no more than USD 5 off the Hikkaduwa car.
//
// Premium SUV (owner, 21 Dec 2026): offered on the south-coast routes only, on enquiry: no price is
// shown; we quote each request. Routes without `suv` don't offer it.
//
// Text a visitor reads is marked with m() and shown with t(). Place names stay as written;
// the words around them ("Colombo airport", "or") are translated. routeLabel() is the English
// label sent to our team; localRouteLabel() is the label shown on the page.
import { m } from '@/lib/i18n/mark';

export type Route = {
  id: string;
  /** Address of the route's own page: /transfers/<slug> (lib/transfers/pages.ts). */
  slug: string;
  from: string;
  to: string;
  /** Typical driving time, worded like the guides. */
  time: string;
  /** All-inclusive price per vehicle, one way, USD. */
  car: number;
  van: number;
  /** Premium SUV (Toyota Land Cruiser Prado or similar) offered on enquiry, price quoted per request. */
  suv?: true;
  popular?: boolean;
};

export const VEHICLES = {
  car: { label: m('Car'), seats: m('up to 3 people, 2 large bags') },
  van: { label: m('Van'), seats: m('up to 6 people, 6 large bags') },
  suv: { label: m('Premium SUV'), seats: m('Toyota Land Cruiser Prado or similar, up to 3 people, 3 large bags') },
} as const;

export type VehicleKind = keyof typeof VEHICLES;

export const INCLUDED = [
  m('Fuel, highway tolls and parking'),
  m('Your driver named, with car and plate, the day before'),
  m('Flight tracking and up to 60 minutes of free waiting at the airport'),
  m('Bottled water; child seats on request'),
  m('No shop stops; stops you ask for on the way are fine'),
];

export const routes: Route[] = [
  { id: 'cmb-mirissa', slug: 'colombo-airport-to-mirissa', from: m('Colombo airport (BIA)'), to: 'Mirissa', time: m('about 2.5 to 3 hours'), car: 88, van: 128, suv: true, popular: true },
  { id: 'cmb-weligama', slug: 'colombo-airport-to-weligama', from: m('Colombo airport (BIA)'), to: m('Weligama or Ahangama'), time: m('about 2.5 hours'), car: 86, van: 125, suv: true, popular: true },
  { id: 'cmb-matara', slug: 'colombo-airport-to-matara', from: m('Colombo airport (BIA)'), to: m('Matara, Madiha or Polhena'), time: m('about 3 hours'), car: 80, van: 115, suv: true, popular: true },
  { id: 'cmb-galle', slug: 'colombo-airport-to-galle', from: m('Colombo airport (BIA)'), to: m('Galle or Unawatuna'), time: m('about 2 to 2.5 hours'), car: 78, van: 115, suv: true, popular: true },
  { id: 'cmb-hikkaduwa', slug: 'colombo-airport-to-hikkaduwa', from: m('Colombo airport (BIA)'), to: 'Hikkaduwa', time: m('about 2 to 2.5 hours'), car: 75, van: 105, suv: true },
  { id: 'cmb-hiriketiya', slug: 'colombo-airport-to-hiriketiya', from: m('Colombo airport (BIA)'), to: m('Hiriketiya or Dikwella'), time: m('about 3.5 hours'), car: 98, van: 140, suv: true },
  { id: 'cmb-bentota', slug: 'colombo-airport-to-bentota', from: m('Colombo airport (BIA)'), to: 'Bentota', time: m('about 2 hours'), car: 65, van: 95, suv: true },
  { id: 'cmb-negombo', slug: 'colombo-airport-to-negombo', from: m('Colombo airport (BIA)'), to: 'Negombo', time: m('about 20 to 30 minutes'), car: 22, van: 35 },
  { id: 'cmb-kandy', slug: 'colombo-airport-to-kandy', from: m('Colombo airport (BIA)'), to: 'Kandy', time: m('about 3 hours'), car: 70, van: 105 },
  { id: 'cmb-ella', slug: 'colombo-airport-to-ella', from: m('Colombo airport (BIA)'), to: 'Ella', time: m('about 6 to 7 hours'), car: 160, van: 220 },
  { id: 'mirissa-galle', slug: 'mirissa-to-galle', from: 'Mirissa', to: m('Galle or Unawatuna'), time: m('about 45 minutes to 1 hour'), car: 43, van: 63, suv: true },
  { id: 'mirissa-hikkaduwa', slug: 'mirissa-to-hikkaduwa', from: 'Mirissa', to: 'Hikkaduwa', time: m('about 1.5 hours'), car: 60, van: 85, suv: true },
  { id: 'mirissa-hiriketiya', slug: 'mirissa-to-hiriketiya', from: 'Mirissa', to: 'Hiriketiya', time: m('about 45 minutes'), car: 30, van: 43, suv: true },
  { id: 'mirissa-yala', slug: 'mirissa-to-yala', from: 'Mirissa', to: 'Yala (Tissamaharama)', time: m('about 2.5 hours'), car: 75, van: 105, suv: true },
  { id: 'mirissa-udawalawe', slug: 'mirissa-to-udawalawe', from: 'Mirissa', to: 'Udawalawe', time: m('about 2.5 hours'), car: 75, van: 105, suv: true },
  { id: 'mirissa-ella', slug: 'mirissa-to-ella', from: 'Mirissa', to: 'Ella', time: m('about 4 hours'), car: 95, van: 135, suv: true },
];

export const routeById = (id: string) => routes.find((r) => r.id === id);
/** The route's own page. */
export const routePath = (r: Route) => `/transfers/${r.slug}`;
export const routeLabel = (r: Route) => `${r.from} → ${r.to}`;
/** The label shown to a visitor, in their language (pass the page's t). */
export const localRouteLabel = (r: Route, t: (english: string) => string) => `${t(r.from)} → ${t(r.to)}`;

/** The vehicles a route can be booked with, in the order they are shown. */
export const routeVehicles = (r: Route): VehicleKind[] => (r.suv ? ['car', 'van', 'suv'] : ['car', 'van']);

/** Price for a booking: one way, or both ways for a return trip. Null when we quote instead (Premium SUV). */
export function transferPrice(r: Route, vehicle: VehicleKind, returnTrip: boolean): number | null {
  if (vehicle === 'suv') return null;
  const one = r[vehicle];
  return returnTrip ? one * 2 : one;
}
