// Home page content. Edit text, prices and images here; the section components only lay it out.
// Text is marked with m() for translation and shown with t(value). Tour, vehicle, destination and
// package names are also the "interests" sent to our team, so the values stay English.
import { m } from '@/lib/i18n/mark';

export const vehicles = [
  { id: 1, name: m('Budget City'), capacity: m('2 people'), image: '/images/vehicle-city.jpg', description: m('Solo travellers and couples') },
  { id: 2, name: m('Sedan'), capacity: m('3 people'), image: '/images/vehicle-sedan.jpg', description: m('Small families, airport runs') },
  { id: 3, name: m('Compact SUV'), capacity: m('4 people'), image: '/images/vehicle-suv.jpg', description: m('Extra luggage space') },
  { id: 4, name: m('Family Van'), capacity: m('2–6 people'), image: '/images/vehicle-van.jpg', description: m('Families, flexible seating') },
  { id: 5, name: m('Mini Coach'), capacity: m('10–12 people'), image: '/images/vehicle-coach.jpg', description: m('Groups and large families') },
  { id: 6, name: m('Safari Jeep'), capacity: m('3–5 people'), image: '/images/vehicle-jeep.jpg', description: m('Yala and Udawalawe safaris') },
];

/** Family Van with driver, per day, in USD. Tour "from" prices are days × this rate. */
export const VAN_DAY_RATE_USD = 120;
/** People a Family Van seats, for the per-person figure. */
export const VAN_SEATS = 6;

export const tours = [
  {
    id: 1,
    slug: '7-day-cultural-triangle-and-coast',
    name: m('Cultural Triangle & Coast'),
    days: m('7 days'),
    dayCount: 7,
    image: '/images/tour-srilanka.jpeg',
    route: m('Sigiriya · Dambulla · Kandy · Galle'),
    highlights: m('Climb Sigiriya at sunrise, see the Temple of the Tooth in Kandy, then finish with two days on the south coast.'),
  },
  {
    id: 2,
    slug: '7-day-tea-country-and-ella',
    name: m('Highland Tea Plantation Escape'),
    days: m('7 days'),
    dayCount: 7,
    image: '/images/tour-tea.jpeg',
    route: m('Kandy · Nuwara Eliya · Ella'),
    highlights: m('Ride the hill-country train, visit a working tea factory and walk to Little Adam’s Peak and the Nine Arch Bridge.'),
  },
  {
    id: 3,
    slug: '7-day-south-coast-beaches',
    name: m('Golden Coast & Beaches'),
    days: m('7 days'),
    dayCount: 7,
    image: '/images/tour-beach.jpeg',
    route: m('Bentota · Galle · Mirissa · Tangalle'),
    highlights: m('Walk Galle Fort at sunset, go whale watching from Mirissa (November to April) and find quieter bays further east.'),
  },
  {
    id: 4,
    slug: '7-day-wildlife-safari',
    name: m('Wildlife Safari: Yala & Udawalawe'),
    days: m('7 days'),
    dayCount: 7,
    image: '/images/tour-wildlife.jpeg',
    route: m('Udawalawe · Yala · Ella'),
    highlights: m('Two jeep safaris: elephant herds in Udawalawe and leopards in Yala, plus the Elephant Transit Home and a cool-down in Ella.'),
  },
];

/** The tour's own page (text in lib/tours/pages.ts). Kept here so the home page doesn't load that text. */
export const tourPath = (tour: { slug: string }) => `/tours/${tour.slug}`;

export type DestinationIcon = 'landmark' | 'mountain' | 'waves' | 'leaf' | 'train';

export const destinations: {
  id: number; name: string; description: string; image: string; icon: DestinationIcon;
  category: string; region: string; avgStay: string; popular: boolean;
}[] = [
  { id: 1, name: m('Sigiriya & Cultural Triangle'), description: m('Ancient cities, rock fortresses and sacred temples steeped in history.'), image: '/images/hero-sigiriya.jpeg', icon: 'landmark', category: m('Cultural'), region: 'Central', avgStay: '3', popular: true },
  { id: 2, name: m('Nuwara Eliya Tea Country'), description: m('Rolling hills, colonial charm and world-famous Ceylon tea estates.'), image: '/images/tour-tea.jpeg', icon: 'mountain', category: m('Highlands'), region: 'Central', avgStay: '4', popular: false },
  { id: 3, name: m('South Coast Beaches'), description: m('Golden sands, turquoise water and lively coastal towns.'), image: '/images/tour-beach.jpeg', icon: 'waves', category: m('Beach'), region: 'Southern', avgStay: '5', popular: true },
  { id: 4, name: m('Yala National Park'), description: m('Leopards, elephants and rich wildlife in Sri Lanka’s best-known park.'), image: '/images/tour-wildlife.jpeg', icon: 'leaf', category: m('Wildlife'), region: 'Southeast', avgStay: '2', popular: false },
  { id: 5, name: m('Kandy & Hill Country'), description: m('The Temple of the Tooth, green valleys and the gateway to tea country.'), image: '/images/kandy.jpeg', icon: 'train', category: m('Heritage'), region: 'Central', avgStay: '3', popular: true },
];

export const travelInfo = [
  {
    name: m('Culture & etiquette'),
    category: m('Local insight'),
    description: m('How to greet people, dress for temples, and what “Ayubowan”, Sri Lanka’s warm welcome, means.'),
    facts: [[m('Greeting'), 'Ayubowan'], [m('Temples'), m('Cover shoulders & knees')], [m('Languages'), m('Sinhala, Tamil, English')], [m('Visa'), m('ETA before arrival')]],
    link: { label: m('Read the travel guide'), href: '/sri-lanka-travel-guide' },
  },
  {
    name: m('Climate & seasons'),
    category: m('When to go'),
    description: m('Two monsoons hit different coasts, so there is always a sunny side of the island.'),
    facts: [[m('West & south'), m('Dec – Mar')], [m('East coast'), m('Apr – Sep')], [m('Coast'), '27–32 °C'], [m('Hill country'), m('Cooler, 15–22 °C')]],
    link: { label: m('Weather month by month'), href: '/best-time-to-visit-sri-lanka' },
  },
  {
    name: m('Getting around'),
    category: m('Practical'),
    description: m('Scenic trains through tea country, tuk-tuks in town and private drivers for longer days.'),
    facts: [[m('Hill country train'), m('Nanu Oya → Ella running')], [m('Short hops'), m('Tuk-tuk or ride app')], [m('Long days'), m('Private driver')], [m('Tip'), m('Agree fares first')]],
    link: { label: m('Check fair tuk-tuk fares'), href: '/fair-prices' },
  },
];

export const customPackages = [
  { title: m('Cultural Triangle Explorer'), subtitle: m('Anuradhapura · Polonnaruwa · Sigiriya'), description: m('UNESCO World Heritage cities, cave temples and a sunrise climb.'), image: '/images/package-cultural.jpeg' },
  { title: m('Beach Paradise Getaway'), subtitle: m('Mirissa · Unawatuna · Bentota'), description: m('Quiet bays, whale watching and long seafood dinners by the sea.'), image: '/images/package-beach.jpeg' },
  { title: m('Wildlife Safari Adventure'), subtitle: m('Yala · Udawalawe'), description: m('Jeep safaris for leopards, elephants and hundreds of bird species.'), image: '/images/package-wildlife.jpeg' },
];
