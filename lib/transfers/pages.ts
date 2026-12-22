// One page per priced transfer route: /transfers/colombo-airport-to-mirissa.
// Prices, times and vehicles come from routes.ts, so a price change there updates these pages.
// Page text is English only for now (like the destination and party pages); the /transfers
// price list stays translated and links here.
//
// Rules for the text: only what we know from routes.ts and the destination guides (road
// times, the expressways). No distances, exits or prices that aren't in routes.ts.
import { destinationBySlug, GUIDE_PATHS } from '@/lib/guides';
import type { DestinationSlug } from '@/lib/guides/types';
import { INCLUDED, VEHICLES, routePath, routes, type Route } from './routes';

export type RoutePage = {
  /** Short English names for titles: "Colombo Airport", "Mirissa". */
  fromName: string;
  toName: string;
  /** Other names people search for the destination, used once in the text. */
  alsoKnownAs?: string;
  /** Destination guide for the place you arrive at, when there is one. */
  guide?: DestinationSlug;
  /** One or two sentences unique to this route. */
  about: string;
};

export const ROUTE_PAGES: Record<string, RoutePage> = {
  'cmb-mirissa': {
    fromName: 'Colombo Airport',
    toName: 'Mirissa',
    guide: 'mirissa',
    about:
      'Mirissa is the south coast’s best-known beach town, for whale watching, surf and the party nights along this stretch of coast. Your driver takes the expressways round Colombo and down the Southern Expressway, so most of the trip is on fast, quiet roads.',
  },
  'cmb-weligama': {
    fromName: 'Colombo Airport',
    toName: 'Weligama',
    alsoKnownAs: 'Ahangama and Midigama',
    guide: 'mirissa',
    about:
      'Weligama’s long sandy bay is the easiest place on the south coast to learn to surf, and Ahangama and Midigama next door have the reef breaks, cafés and weekly party nights. The drive is almost all on the Southern Expressway.',
  },
  'cmb-matara': {
    fromName: 'Colombo Airport',
    toName: 'Matara',
    alsoKnownAs: 'Madiha and Polhena',
    about:
      'Matara is the south coast’s busy market town, with the quieter beaches of Madiha and Polhena just outside it: reef-protected swimming at Polhena and surf at Madiha. The Southern Expressway runs most of the way.',
  },
  'cmb-galle': {
    fromName: 'Colombo Airport',
    toName: 'Galle',
    alsoKnownAs: 'Unawatuna',
    guide: 'galle',
    about:
      'Galle Fort’s walls, lanes and cafés are the south coast’s main sight, and Unawatuna’s calm bay is ten minutes beyond it. It is the shortest of the south coast airport runs, on the Southern Expressway.',
  },
  'cmb-hikkaduwa': {
    fromName: 'Colombo Airport',
    toName: 'Hikkaduwa',
    about:
      'Hikkaduwa is a lively beach town between Bentota and Galle, known for surf, snorkelling and turtles on the reef, with its own weekly party nights. Most of the drive is on the expressways, so you can be on the beach the same afternoon if you land by midday.',
  },
  'cmb-hiriketiya': {
    fromName: 'Colombo Airport',
    toName: 'Hiriketiya',
    alsoKnownAs: 'Dikwella',
    about:
      'Hiriketiya is a small horseshoe bay near Dikwella with a gentle surf break, yoga and a lively weekend scene. It is the furthest of the south coast beaches from the airport, past Matara on the Southern Expressway.',
  },
  'cmb-bentota': {
    fromName: 'Colombo Airport',
    toName: 'Bentota',
    guide: 'bentota',
    about:
      'Bentota is the closest of the big beach resorts to the airport, with wide sands, a river for boat trips and water sports. The drive uses the expressways most of the way.',
  },
  'cmb-negombo': {
    fromName: 'Colombo Airport',
    toName: 'Negombo',
    about:
      'Negombo is the beach town closest to the airport, which makes it an easy first night after a late landing or a relaxed last night before an early flight. Your driver takes you straight to your hotel door, and can bring you back to the airport at any hour.',
  },
  'cmb-kandy': {
    fromName: 'Colombo Airport',
    toName: 'Kandy',
    guide: 'kandy',
    about:
      'Kandy, the hill capital, is home to the Temple of the Tooth and the gateway to the tea country. The road climbs inland through Kadawatha and Kegalle; traffic on that stretch decides how long the trip takes.',
  },
  'cmb-ella': {
    fromName: 'Colombo Airport',
    toName: 'Ella',
    guide: 'ella',
    about:
      'Ella is a village in the hills for Nine Arch Bridge, Little Adam’s Peak and the train through the tea country. It is a long day from the airport; if you would rather break the trip with a night in Kandy or on the coast, ask us and we price it for you.',
  },
  'mirissa-galle': {
    fromName: 'Mirissa',
    toName: 'Galle',
    alsoKnownAs: 'Unawatuna',
    guide: 'galle',
    about:
      'A short hop west along the coast road through Weligama, Ahangama and Koggala, past the stilt fishermen. Good for a day in Galle Fort or moving on to Unawatuna.',
  },
  'mirissa-hikkaduwa': {
    fromName: 'Mirissa',
    toName: 'Hikkaduwa',
    about:
      'Hikkaduwa is the west coast’s surf and snorkelling town, with turtles on the reef and its own party nights. The drive follows the coast west past Galle.',
  },
  'mirissa-hiriketiya': {
    fromName: 'Mirissa',
    toName: 'Hiriketiya',
    about:
      'East along the coast through Matara and Dondra to Hiriketiya’s little bay. Handy for a surf day, a weekend night out or moving to a quieter beach.',
  },
  'mirissa-yala': {
    fromName: 'Mirissa',
    toName: 'Yala',
    alsoKnownAs: 'Tissamaharama',
    guide: 'yala',
    about:
      'East along the coast through Matara, Tangalle and Hambantota to Tissamaharama, the base for Yala safaris and the best chance in Sri Lanka of seeing a leopard. We can also book your jeep for the morning or afternoon game drive.',
  },
  'mirissa-udawalawe': {
    fromName: 'Mirissa',
    toName: 'Udawalawe',
    guide: 'udawalawe',
    about:
      'Inland to Udawalawe National Park, the most reliable place to see wild elephant herds, and the Elephant Transit Home where orphaned calves are fed. We can book your safari jeep too.',
  },
  'mirissa-ella': {
    fromName: 'Mirissa',
    toName: 'Ella',
    guide: 'ella',
    about:
      'From the beach to the hills: along the coast, then up through Wellawaya and past Ravana Falls into Ella. Stops for a meal or a waterfall on the way are fine.',
  },
};

export { routePath };
export const routePage = (r: Route) => ROUTE_PAGES[r.id];
export const routeBySlug = (slug: string) => routes.find((r) => r.slug === slug);

/** "Colombo Airport to Mirissa". */
export const routeName = (r: Route) => `${ROUTE_PAGES[r.id].fromName} to ${ROUTE_PAGES[r.id].toName}`;

/** The guide for the place you arrive at, if there is one. */
export function routeGuide(r: Route) {
  const slug = ROUTE_PAGES[r.id].guide;
  const d = slug ? destinationBySlug(slug) : undefined;
  return d ? { name: d.name, path: GUIDE_PATHS.destination(d.slug), image: d.image, imageAlt: d.imageAlt } : undefined;
}

const capFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function routeTitle(r: Route): string {
  return `${routeName(r)} Taxi: USD ${r.car} Fixed Price`;
}

export function routeDescription(r: Route): string {
  const p = ROUTE_PAGES[r.id];
  const from = p.fromName === 'Colombo Airport' ? 'Colombo airport (BIA)' : p.fromName;
  return `Private transfer from ${from} to ${p.toName}: USD ${r.car} by car, USD ${r.van} by van, all-inclusive. ${capFirst(r.time)}. Driver named the day before.`;
}

/** Questions for the route page (also sent as FAQPage data). */
export function routeFaqs(r: Route): { q: string; a: string }[] {
  const p = ROUTE_PAGES[r.id];
  const airport = p.fromName === 'Colombo Airport';
  const suv = r.suv ? ` A Premium SUV (${VEHICLES.suv.seats}) is available on request; ask us for a price.` : '';
  const faqs = [
    {
      q: `How much is a taxi from ${p.fromName} to ${p.toName}?`,
      a: `USD ${r.car} by car (${VEHICLES.car.seats}) or USD ${r.van} by van (${VEHICLES.van.seats}).${suv} The price is per vehicle, one way, and includes fuel, highway tolls, parking and the driver. You pay the driver at the end, in rupees or US dollars.`,
    },
    {
      q: `How long does it take from ${p.fromName} to ${p.toName}?`,
      a: `${capFirst(r.time)} by road with a private driver. Traffic, weather and any stops you ask for can add time.`,
    },
    {
      q: `Can I book ${p.toName} to ${p.fromName} as well?`,
      a: `Yes, at the same price. Tick “Return trip too” in the booking form to book both ways at once (USD ${r.car * 2} by car, USD ${r.van * 2} by van), or send the trip back on its own.`,
    },
  ];
  if (airport) {
    faqs.push({
      q: 'What if my flight lands late at night or is delayed?',
      a: 'Airport pickups cost the same at any hour. We track your flight, and the first 60 minutes of waiting after landing are free; the driver waits in the arrivals hall with a sign showing your name.',
    });
  }
  faqs.push({
    q: 'Can we stop on the way?',
    a: 'Yes: a meal, a beach or a photo stop is fine. We never stop at gem, spice or souvenir shops you did not ask for.',
  });
  return faqs;
}

/** Other routes to show on a route page: same start first, then routes to or from the same place. */
export function relatedRoutes(r: Route, max = 8): Route[] {
  const p = ROUTE_PAGES[r.id];
  const sameStart = routes.filter((o) => o.id !== r.id && ROUTE_PAGES[o.id].fromName === p.fromName);
  const samePlace = routes.filter(
    (o) => o.id !== r.id && !sameStart.includes(o) && (ROUTE_PAGES[o.id].toName === p.toName || ROUTE_PAGES[o.id].fromName === p.toName),
  );
  return [...samePlace, ...sameStart].slice(0, max);
}

export { INCLUDED };
