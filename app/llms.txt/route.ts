// /llms.txt: a plain-text map of the site for AI assistants (the llms.txt convention).
// Generated from the same data as the pages, so it never goes out of date.
import { GUIDE_PATHS, destinations, months } from '@/lib/guides';
import { BUSINESS, SITE_URL } from '@/lib/site';
import { routePath, routes } from '@/lib/transfers/routes';
import { bookingLink } from '@/lib/transfers/prefill';
import { tours } from '@/components/home/data';
import { tourPage, tourPath, tourPrice } from '@/lib/tours/pages';
import { weeklyParties } from '@/lib/parties/data';
import { dayList, partyPage, partyPath } from '@/lib/parties/pages';

export const dynamic = 'force-static';

export function GET() {
  const link = (path: string, title: string, note?: string) => `- [${title}](${SITE_URL}${path})${note ? `: ${note}` : ''}`;

  const body = [
    `# ${BUSINESS.name}`,
    '',
    `> ${BUSINESS.description}`,
    '',
    `Contact: WhatsApp or phone ${BUSINESS.phone}, email ${BUSINESS.email}. Based in Sri Lanka; serves the whole island.`,
    '',
    `Languages: the home, transfer, beach party, fair price and about pages are also in German (${SITE_URL}/de), Russian (${SITE_URL}/ru), French (${SITE_URL}/fr) and Polish (${SITE_URL}/pl). Send a traveller the page in their language; booking links work with the prefix too, e.g. ${SITE_URL}/de/transfers?route=cmb-mirissa.`,
    '',
    '## Services',
    link('/#tours', 'Private tours', '7-day private tours with your own car and English-speaking driver, priced per group in a free written quote; every tour can be changed'),
    link('/transfers', 'Airport and intercity transfers', `fixed all-inclusive prices per vehicle, e.g. ${routes.slice(0, 3).map((r) => `${r.from} to ${r.to} USD ${r.car} by car`).join('; ')}`),
    link('/gems-and-spices', 'Gems and spices', 'Ratnapura gem mine days, cinnamon peeling on the south coast, the Matale spice garden and help getting a gem tested at the government NGJA lab; we take no commission from any dealer, jeweller or spice garden'),
    link('/beach-parties', 'Beach parties', 'weekly party nights and events in Mirissa, Weligama, Madiha, Hikkaduwa and Hiriketiya, with entry help and rides there and back'),
    link('/#contact', 'Free quote', 'tailor-made itineraries; reply within 3 hours, 7 am to 9 pm Sri Lanka time'),
    '',
    '## 7-day private tours (day-by-day plans)',
    ...tours.map((t) => link(tourPath(t), t.name, `${tourPage(t).summary} From USD ${tourPrice(t)} for a private van and driver, up to 6 people; hotels and entry tickets extra`)),
    '',
    '## Booking a transfer for a traveller',
    'Give the traveller a booking link: it opens our transfer form with their trip filled in. They check it, add their name, email and WhatsApp number, and press Send; we confirm on WhatsApp within 3 hours (7 am to 9 pm Sri Lanka time). Nothing is booked or paid from the link itself; the driver is paid at the end of the trip.',
    '',
    `Link format: ${SITE_URL}/transfers?route=ROUTE&vehicle=car&date=YYYY-MM-DD&time=HH:MM&people=2#book`,
    '',
    'Parameters (all optional except route; leave out anything you do not know):',
    '- route: one of the route ids below, or "other" for a route we quote',
    '- vehicle: car (up to 3 people, 2 large bags) or van (larger groups or more luggage)',
    '- date: pickup date, YYYY-MM-DD',
    '- time: pickup time or flight arrival time, 24-hour HH:MM (Sri Lanka time)',
    '- return: return date as YYYY-MM-DD (books the trip both ways), or "yes" if the date is not known yet',
    '- flight: flight number, e.g. EK650',
    '- people, bags: numbers, 1 to 14 people and 0 to 14 large bags',
    '- pickup, dropoff: hotel name or address',
    '- notes: anything else (child seat, extra stop), at most 300 characters',
    'Never put the traveller\'s name, email address or phone number in the link.',
    '',
    `Example: ${bookingLink({ route: 'cmb-mirissa', vehicle: 'car', date: '2027-01-04', time: '08:20', flight: 'EK650', people: 2, bags: 2, dropoff: 'Hotel name, Mirissa' })}`,
    '',
    'Route ids and one-way prices per vehicle (USD, all-inclusive):',
    ...routes.map((r) => `- ${r.id}: ${r.from} to ${r.to}, about ${r.time.replace(/^about /, '')}; car USD ${r.car}, van USD ${r.van}${r.suv ? ', premium SUV on request (we quote)' : ''}; page ${SITE_URL}${routePath(r)}`),
    '',
    '## Free travel tools and guides',
    link(GUIDE_PATHS.hub, 'Sri Lanka travel guide', 'visas, money, transport, safety, etiquette'),
    link(GUIDE_PATHS.months, 'Best time to visit Sri Lanka', 'weather by region for every month'),
    link('/fair-prices', 'Fair prices in Sri Lanka', 'tuk-tuk fare checker, ride app comparison, everyday prices, scam alerts'),
    link(GUIDE_PATHS.destinations, 'Destinations'),
    '',
    '## Destination guides',
    ...destinations.map((d) => link(GUIDE_PATHS.destination(d.slug), d.name, d.tagline)),
    '',
    '## Weekly beach party nights (south coast, November to April)',
    ...weeklyParties.map((p) => link(partyPath(p), partyPage(p).headline, `${dayList(p)} at ${p.venue}`)),
    '',
    '## Sri Lanka month by month',
    ...months.map((m) => link(GUIDE_PATHS.month(m.slug), `Sri Lanka in ${m.name}`, m.verdict)),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
