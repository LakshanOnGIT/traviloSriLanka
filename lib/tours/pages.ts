// One page per tour on the home page: /tours/7-day-cultural-triangle-and-coast.
// Name, address, image, days and the van rate come from components/home/data.ts, so a price change there
// updates these pages. Page text is English only for now (like the destination guides).
//
// Rules for the text: facts and road times come from the destination guides (lib/guides). Only say
// "included" for what the price covers; hotels, tickets and jeeps are quoted separately.
import { VAN_DAY_RATE_USD, VAN_SEATS, tourPath, tours } from '@/components/home/data';
import { GUIDE_PATHS, destinationBySlug } from '@/lib/guides';
import type { DestinationSlug, Faq } from '@/lib/guides/types';

export type Tour = (typeof tours)[number];

export type TourDay = {
  title: string;
  /** Driving that day, e.g. "Airport to Sigiriya, about 4 hours". */
  drive?: string;
  text: string;
  /** Where you sleep; the last day has none. */
  night?: string;
  guide?: DestinationSlug;
};

export type TourPage = {
  /** What people search for, at most 60 characters with the " | Travilo" ending added later. */
  seoTitle: string;
  heading: string;
  /** Start of the search description; the price is added to it. */
  summary: string;
  intro: string[];
  days: TourDay[];
  bestTime: string;
  goodFor: string;
  /** Priced separately, on top of hotels and meals. */
  extras: string[];
  faqs: Faq[];
};

export const TOUR_PAGES: Record<number, TourPage> = {
  1: {
    seoTitle: '7-Day Sri Lanka Tour: Sigiriya, Kandy & Galle',
    heading: 'Cultural Triangle & Coast: 7-day private tour',
    summary: 'Climb Sigiriya, see Dambulla and Kandy, then relax near Galle.',
    intro: [
      'This is the tour to choose for a first visit: the rock fortress at Sigiriya, the painted caves of Dambulla, the Temple of the Tooth in Kandy, and the walls of Galle Fort with a beach close by.',
      'You stay two nights in each area, so you unpack only three times. There is one long drive, from Kandy to the coast.',
    ],
    days: [
      { title: 'Arrive and drive to Sigiriya', drive: 'Colombo airport to Sigiriya, about 4 hours', text: 'Your driver meets you at the airport and takes you to your hotel near Sigiriya. If you land late, spend the first night in Negombo and set off in the morning.', night: 'Sigiriya', guide: 'sigiriya' },
      { title: 'Sigiriya Rock', text: 'Start the climb when the gates open, before the heat and the queues. Allow two to three hours for the water gardens, the frescoes and the summit. In the afternoon, rest, cycle through the villages, or add an elephant safari at Minneriya or Kaudulla.', night: 'Sigiriya', guide: 'sigiriya' },
      { title: 'Dambulla caves, then Kandy', drive: 'Sigiriya to Kandy, about 2.5 hours', text: 'Stop at Dambulla Cave Temple, where five caves are filled with Buddha statues and painted ceilings. Reach Kandy in time for the evening ceremony at the Temple of the Tooth.', night: 'Kandy', guide: 'kandy' },
      { title: 'A day in Kandy', text: 'Walk through the Royal Botanical Gardens at Peradeniya, then around Kandy Lake. In the evening, see a Kandyan dance show with drumming and fire walking.', night: 'Kandy', guide: 'kandy' },
      { title: 'Down to the south coast', drive: 'Kandy to Galle, about 4.5 to 5 hours', text: 'The longest drive of the week, with a stop for lunch on the way. Arrive in time for a walk on the walls of Galle Fort as the sun goes down.', night: 'Galle or Unawatuna', guide: 'galle' },
      { title: 'Galle Fort and the beach', text: 'See the lanes, lighthouse and museums of the fort in the quiet of the morning. Spend the afternoon on the sand at Unawatuna or Jungle Beach, both about 15 minutes away.', night: 'Galle or Unawatuna', guide: 'galle' },
      { title: 'Back to the airport', drive: 'Galle to Colombo airport, about 2 to 2.5 hours', text: 'Have a last swim or a slow breakfast, depending on your flight. The expressway runs most of the way.' },
    ],
    bestTime: 'January to April suits the whole route: the Cultural Triangle is usually dry and the sea near Galle is calm. June to September is mostly dry at Sigiriya, but the south coast sea is rough.',
    goodFor: 'First visits, history, and a mix of sights and beach',
    extras: ['Entry tickets for Sigiriya, Dambulla, the Temple of the Tooth and the botanical gardens', 'A safari jeep and park tickets, if you add Minneriya or Kaudulla'],
    faqs: [
      { q: 'Is the Sigiriya climb hard?', a: 'There are about 1,200 steps, and most people reach the top in 45 minutes to an hour. It does not suit anyone with limited mobility or a strong fear of heights; your driver can take you to other sights instead.' },
      { q: 'Can we add Ella or the tea country?', a: 'Yes, but seven days gets tight. We suggest two more days, or giving up the coast. Tell us your dates and we send both options with prices.' },
    ],
  },
  2: {
    seoTitle: '7-Day Tea Country Tour: Kandy, Nuwara Eliya & Ella',
    heading: 'Highland Tea Plantation Escape: 7-day private tour',
    summary: 'Kandy, a tea factory, the hill train to Ella and easy hikes.',
    intro: [
      'A week in the cool hills: the temple city of Kandy, the tea estates of Nuwara Eliya, and Ella for short walks with big views.',
      'The part most people remember is the train from Nanu Oya to Ella, about 2.5 to 3 hours through tea estates and tunnels. Your driver takes your bags by road and meets you at the other end.',
    ],
    days: [
      { title: 'Arrive and drive to Kandy', drive: 'Colombo airport to Kandy, about 3 hours', text: 'Your driver meets you at the airport and takes you up to Kandy. If you arrive early enough, walk around the lake before dinner.', night: 'Kandy', guide: 'kandy' },
      { title: 'A day in Kandy', text: 'Visit the Royal Botanical Gardens at Peradeniya in the morning, and the Temple of the Tooth for the evening ceremony, when the drummers play.', night: 'Kandy', guide: 'kandy' },
      { title: 'Tea estates to Nuwara Eliya', drive: 'Kandy to Nuwara Eliya, about 3 hours', text: 'A winding mountain road past waterfalls and tea estates. Stop at a working tea factory to see how the leaf is made, and taste the result.', night: 'Nuwara Eliya', guide: 'nuwara-eliya' },
      { title: 'Horton Plains or a slow day', text: 'Leave before dawn for the walk to World’s End, a loop of about 9 km that takes around three hours. If you would rather sleep in, see Hakgala Botanical Garden and Gregory Lake.', night: 'Nuwara Eliya', guide: 'nuwara-eliya' },
      { title: 'The hill train to Ella', drive: 'Nanu Oya to Ella by train, about 2.5 to 3 hours', text: 'Board at Nanu Oya, about 20 minutes from town. Your driver meets you in Ella with your bags. If the train is not running, we drive the route instead, about 2.5 hours.', night: 'Ella', guide: 'ella' },
      { title: 'Ella on foot', text: 'Walk up Little Adam’s Peak early for the clearest view, about 45 minutes to the top, then go to the Nine Arch Bridge. If you want more, Ella Rock takes three to four hours return.', night: 'Ella', guide: 'ella' },
      { title: 'Back to the airport', drive: 'Ella to Colombo airport, about 6 to 7 hours', text: 'A long drive, so this day suits an evening or night flight. For a morning flight, leave Ella on day 6 and spend the last night in Negombo.' },
    ],
    bestTime: 'January to April usually has the clearest weather in the hills. October to December is the wettest time, when views can be lost to cloud and rain can disturb the train and roads.',
    goodFor: 'Cool weather, scenery, walking and tea',
    extras: ['Train tickets; reserved seats sell out, so tell us your dates early', 'Entry tickets for the Temple of the Tooth, the gardens and Horton Plains'],
    faqs: [
      { q: 'Is the train to Ella running?', a: 'The Nanu Oya to Ella section is running (checked December 2026). The line between Kandy and Nanu Oya is still closed for repairs after Cyclone Ditwah, so we drive that part. Heavy rain can stop trains at short notice; if that happens, your driver takes you by road.' },
      { q: 'How cold does it get in Nuwara Eliya?', a: 'Days are mild, usually in the high teens Celsius, and nights are cold, sometimes in single figures. Bring a warm jacket, especially for an early start at Horton Plains.' },
    ],
  },
  3: {
    seoTitle: '7-Day Sri Lanka Beach Tour: Bentota to Tangalle',
    heading: 'Golden Coast & Beaches: 7-day private tour',
    summary: 'Bentota, Galle Fort, Mirissa whale watching and quiet Tangalle.',
    intro: [
      'A slow week along the coast with short drives: the river and gardens of Bentota, the old streets of Galle Fort, whale watching from Mirissa, and the quieter bays around Tangalle.',
      'We are based in Matara, in the middle of this coast, so this is home ground for us.',
    ],
    days: [
      { title: 'Arrive and drive to Bentota', drive: 'Colombo airport to Bentota, about 2 hours', text: 'Your driver meets you at the airport and has you at the beach about two hours later. The rest of the day is yours.', night: 'Bentota', guide: 'bentota' },
      { title: 'River and gardens', text: 'Take a boat up the Bentota River to look for birds and monitor lizards among the mangroves. In the afternoon, visit Lunuganga, the country estate of architect Geoffrey Bawa.', night: 'Bentota', guide: 'bentota' },
      { title: 'Along the coast to Galle', drive: 'Bentota to Galle, about 1 hour', text: 'Stop at the mask workshops of Ambalangoda, then explore the lanes of Galle Fort. Walk the walls at sunset, when the light is best.', night: 'Galle or Unawatuna', guide: 'galle' },
      { title: 'On to Mirissa', drive: 'Galle to Mirissa, about 45 minutes', text: 'Take a surf lesson in the gentle waves of Weligama on the way. Watch the sunset from Coconut Tree Hill.', night: 'Mirissa', guide: 'mirissa' },
      { title: 'Whale watching', text: 'From November to April, boats leave around dawn to look for blue whales and dolphins, for three to five hours. Spend the afternoon on the beach. Outside the season, we plan a different morning with you.', night: 'Mirissa', guide: 'mirissa' },
      { title: 'Quiet bays near Tangalle', drive: 'Mirissa to Tangalle, about 1 to 1.5 hours', text: 'Stop at Hiriketiya, a small horseshoe bay with a gentle surf break, before the long, quiet beaches around Tangalle.', night: 'Tangalle' },
      { title: 'Back to the airport', drive: 'Tangalle to Colombo airport, about 3.5 to 4 hours', text: 'Have a last morning by the sea if your flight allows. The drive is mostly on the expressway.' },
    ],
    bestTime: 'December to April, when the sea is calm and whale trips run. From May to October the south-west monsoon brings rough seas and swimming is often unsafe, so we would suggest the east coast instead.',
    goodFor: 'Beach time, couples, families and short drives',
    extras: ['Whale watching, boat trips and surf lessons', 'Entry to Lunuganga and museums in Galle'],
    faqs: [
      { q: 'Will we see whales?', a: 'Sightings are never guaranteed, but blue whales are seen on most trips in the main season, roughly November to April. If you get seasick, take a tablet before you go.' },
      { q: 'Can we do this tour between May and October?', a: 'We would not recommend it for swimming. In those months the east coast around Trincomalee and Arugam Bay has the calmer sea and drier weather, and we can plan the week there.' },
    ],
  },
  4: {
    seoTitle: '7-Day Sri Lanka Safari Tour: Yala & Udawalawe',
    heading: 'Wildlife Safari: 7-day private tour',
    summary: 'Elephants in Udawalawe, leopards in Yala, then the hills of Ella.',
    intro: [
      'Two very different national parks in one week. Udawalawe is open grassland where wild elephants are seen on almost every drive. Yala is the place to look for leopards.',
      'After the early starts, you finish with two nights in the cooler hills of Ella.',
    ],
    days: [
      { title: 'Arrive and drive to Udawalawe', drive: 'Colombo airport to Udawalawe, about 4 hours', text: 'Your driver meets you at the airport and takes you to your hotel near the park. Rest before the early start.', night: 'Udawalawe', guide: 'udawalawe' },
      { title: 'Elephants in Udawalawe', text: 'Take a morning jeep safari of about three to four hours to see the elephant herds. Later, watch orphaned calves being fed at the Elephant Transit Home, which raises them for release into the wild.', night: 'Udawalawe', guide: 'udawalawe' },
      { title: 'Across to Yala', drive: 'Udawalawe to Tissamaharama, about 2 hours', text: 'A short drive to Tissamaharama, the base for Yala. In the evening, visit the pilgrimage town of Kataragama for the temple ceremony, about 30 minutes away.', night: 'Tissamaharama', guide: 'yala' },
      { title: 'Leopards in Yala', text: 'Leave around 5:30 am to be at the gate when it opens. Look for leopards, elephants, sloth bears and crocodiles. Rest in the afternoon, or make it a full-day safari for a better chance of a leopard.', night: 'Tissamaharama', guide: 'yala' },
      { title: 'Up to the hills', drive: 'Yala to Ella, about 2.5 hours', text: 'The road climbs through Wellawaya and past Ravana Falls. Arrive in Ella in time for a walk to the Nine Arch Bridge.', night: 'Ella', guide: 'ella' },
      { title: 'A cooler day in Ella', text: 'Walk up Little Adam’s Peak through the tea bushes, visit a tea factory, or do nothing at all in one of the cafés.', night: 'Ella', guide: 'ella' },
      { title: 'Back to the airport', drive: 'Ella to Colombo airport, about 6 to 7 hours', text: 'A long drive, so this day suits an evening or night flight. For a morning flight, leave Ella on day 6 and spend the last night in Negombo.' },
    ],
    bestTime: 'February to July is the dry season in Yala, when animals gather around the remaining water. The main blocks of Yala usually close for part of September and October. Elephants are seen in Udawalawe all year.',
    goodFor: 'Wildlife, photography and families who like early mornings',
    extras: ['Safari jeeps and national park tickets for both parks', 'Entry to the Elephant Transit Home'],
    faqs: [
      { q: 'Will we see a leopard in Yala?', a: 'Your chances are good, especially on a full-day or second safari, but no one can guarantee it. We would rather tell you that now than promise you one.' },
      { q: 'What if Yala is closed?', a: 'Blocks 1 and 2 usually close for a few weeks in September and October. In 2026 they closed from 14 September to 15 October. For those weeks we plan another block or another park with you.' },
    ],
  },
};

/** What the day rate covers (confirmed by the owner, 22 Dec 2026). */
export const TOUR_INCLUDED = [
  'Your own air-conditioned van, for your group only',
  'An English-speaking driver for all 7 days',
  'Fuel, highway tolls and parking',
  'Your driver’s meals and room',
  'Pickup and drop-off at Colombo airport, at any hour',
  'A route planned with you before you arrive, and changes along the way',
];

/** Extras that apply to every tour. */
export const TOUR_EXTRAS = ['Hotels, chosen with you to suit your budget', 'Meals, flights and your visa'];

export { tourPath };
export const tourPage = (t: Tour) => TOUR_PAGES[t.id];
export const tourBySlug = (slug: string) => tours.find((t) => t.slug === slug);
/** "From" price for the van and driver, in USD. */
export const tourPrice = (t: Tour) => t.dayCount * VAN_DAY_RATE_USD;
export const tourPricePerPerson = (t: Tour) => Math.ceil(tourPrice(t) / VAN_SEATS);
export const otherTours = (t: Tour) => tours.filter((o) => o.id !== t.id);

export const tourDescription = (t: Tour) =>
  `${TOUR_PAGES[t.id].summary} Private van and driver from USD ${tourPrice(t)} for up to ${VAN_SEATS} people. Day-by-day plan.`;

/** Guides for the places on the tour, in route order. */
export function tourGuides(t: Tour) {
  const slugs = [...new Set(TOUR_PAGES[t.id].days.map((d) => d.guide).filter((g): g is DestinationSlug => !!g))];
  return slugs.map((slug) => ({ slug, name: destinationBySlug(slug)!.name, path: GUIDE_PATHS.destination(slug) }));
}

/** Questions for the tour page (also sent as FAQPage data): price first, then the tour's own. */
export function tourFaqs(t: Tour): Faq[] {
  return [
    {
      q: 'How much does this tour cost?',
      a: `From USD ${tourPrice(t)} for ${t.dayCount} days with your own van and driver, for up to ${VAN_SEATS} people. That is about USD ${tourPricePerPerson(t)} each for a group of ${VAN_SEATS}. Fuel, tolls, parking and your driver’s meals and room are included. Your hotels, entry tickets and activities are extra; we list them in a free written quote before you book anything.`,
    },
    ...TOUR_PAGES[t.id].faqs,
    { q: 'Can we change the plan?', a: 'Yes. The tour is private, so you can add a night, skip a stop or slow down. Tell us before you arrive, or ask your driver along the way.' },
    { q: 'What if we are fewer or more than 6 people?', a: 'For one to three people, ask us for a price with a smaller car. For 10 to 12 people we arrange a mini coach. Tell us your group size and we quote for the right vehicle.' },
    { q: 'How do we book, and can we cancel?', a: 'Send the form and we reply within 3 hours, 7 am to 9 pm Sri Lanka time. Once you agree the plan, we may ask for a deposit; the amount is in your written confirmation. You can cancel free of charge up to 48 hours before pickup.' },
  ];
}
