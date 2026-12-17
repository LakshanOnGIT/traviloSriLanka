// One page per weekly party (/beach-parties/<slug>), so a search for the party's own name
// ("monday funday mirissa", "lamana ahangama party") lands on a page about exactly that night.
// Search Console showed people search parties by name; keep slugs stable once published.
import { areas, weeklyParties } from './data';
import { WEEKDAYS, clock, timeLabel } from './schedule';
import type { WeeklyParty } from './types';

type PartyPage = {
  slug: string;
  /** H1 and the core of the page title: party name first, then place, as people search it. */
  headline: string;
  /** A helpful line when people search the party under a different town. */
  searchNote?: string;
};

export const PARTY_PAGES: Record<string, PartyPage> = {
  'taboo-friday': { slug: 'taboo-lounge-mirissa-friday-party', headline: 'Taboo Lounge Friday Night Party, Mirissa' },
  'doctors-house-saturday': { slug: 'doctors-house-madiha-send-it-saturday', headline: "Send It Saturday at The Doctor's House, Madiha" },
  'doctors-house-wednesday': { slug: 'doctors-house-madiha-wednesday-dj-night', headline: "Wednesday DJ Night at The Doctor's House, Madiha" },
  'shima-guni-after-party': { slug: 'shima-guni-madiha-after-party', headline: 'Shima Guni After-Party, Madiha' },
  'beach-break-monday': {
    slug: 'monday-funday-weligama',
    headline: 'Monday Funday, Weligama (near Mirissa)',
    searchNote:
      'Often searched as "Monday Funday Mirissa": the party is on the rooftop of Beach Break Surf Hostel in Weligama, about 15 minutes from Mirissa by tuk-tuk.',
  },
  'secret-pearl-friday': { slug: 'secret-pearl-weligama-friday-house-night', headline: 'Origins at The Secret Pearl, Weligama (Fridays)' },
  'secret-pearl-saturday': { slug: 'secret-pearl-weligama-saturday-techno-night', headline: 'Rumble In The Jungle at The Secret Pearl, Weligama' },
  'lazies-tuesday': {
    slug: 'lazies-midigama-tuesday-rooftop-party',
    headline: 'Lazies Tuesday Rooftop Party, Midigama',
    searchNote: 'Midigama sits between Weligama and Ahangama on the main coast road, about 30 minutes from Mirissa.',
  },
  mono: { slug: 'mono-ahangama-vinyl-bar', headline: 'MONO Vinyl and Cocktail Bar, Ahangama' },
  'lamana-skate-jam': { slug: 'lamana-ahangama-skate-jam-party', headline: 'Lamana Skate Jam Party, Ahangama' },
  'vibration-friday': { slug: 'vibration-hikkaduwa-friday-party', headline: 'Hotel Vibration Friday Party, Hikkaduwa' },
  'funky-de-bar-thursday': { slug: 'funky-de-bar-hikkaduwa-thursday-beach-party', headline: 'Funky De Bar Thursday Beach Party, Hikkaduwa' },
  'chill-space': { slug: 'chill-space-hikkaduwa-party-night', headline: 'Chill Space Party Night, Hikkaduwa' },
  'kingfisher-saturday': { slug: 'kingfisher-unawatuna-saturday-night-sessions', headline: 'Kingfisher Saturday Night Sessions, Unawatuna' },
  'dots-saturday': { slug: 'dots-bay-house-hiriketiya-saturday-dj-night', headline: 'Dots Bay House Saturday DJ Night, Hiriketiya' },
  'dots-hiri-swimming-club': { slug: 'hiri-swimming-club-pool-party-hiriketiya', headline: 'Hiri Swimming Club Pool Party at Dots, Hiriketiya' },
  'secret-jungle-party': { slug: 'secret-jungle-party-hiriketiya', headline: 'Secret Jungle Party, Hiriketiya' },
};

export const partyPage = (p: WeeklyParty) => PARTY_PAGES[p.id];
export const partyPath = (p: WeeklyParty) => `/beach-parties/${PARTY_PAGES[p.id].slug}`;
export const partyBySlug = (slug: string) => weeklyParties.find((p) => PARTY_PAGES[p.id]?.slug === slug);
export const areaOf = (p: WeeklyParty) => areas.find((a) => a.id === p.area)!;

const TITLE_MAX = 60;

/** "Free entry" stays as it is; otherwise the first clause, or just the first LKR price when that is shorter. */
function shortEntry(entry: string | undefined): string | null {
  if (!entry) return null;
  const first = entry.split(/, |\. /)[0].replace(/\.$/, '').trim();
  if (/^free entry$/i.test(first)) return 'Free Entry';
  if (first.length <= 18) return first;
  const price = entry.match(/LKR \d[\d,]*/);
  return price ? price[0] : null;
}

/**
 * Search title for a party page: the headline, then the facts people search for and the listing
 * really has (the days when the headline does not name them, start time, entry), as many as fit
 * in 60 characters. Without a time or an entry price it says the page covers how to get there.
 */
export function partyTitle(p: WeeklyParty): string {
  const headline = partyPage(p).headline;
  const days = p.days.map((d) => WEEKDAYS[d]);
  const dayFact = days.some((d) => headline.includes(d))
    ? null
    : days.length === 1
      ? `${days[0]}s`
      : days.map((d) => d.slice(0, 3)).join(' & ');
  const timeFact = p.start ? (p.end ? `${clock(p.start)}–${clock(p.end)}` : `from ${clock(p.start)}`) : null;
  const entryFact = shortEntry(p.entry);
  const fits = (t: string) => t.length <= TITLE_MAX;

  if (timeFact || entryFact) {
    const facts = [dayFact, timeFact, entryFact].filter((f): f is string => !!f);
    for (let n = facts.length; n > 0; n--) {
      for (let start = 0; start + n <= facts.length; start++) {
        const title = `${headline}: ${facts.slice(start, start + n).join(', ')}`;
        if (fits(title)) return title;
      }
    }
  }
  const candidates = [
    dayFact && `${headline}: ${dayFact} & How to Get There`,
    dayFact && `${headline}: ${dayFact}`,
    `${headline}: Dates & How to Get There`,
    `${headline}: How to Get There`,
  ].filter((t): t is string => !!t);
  return candidates.find(fits) ?? headline;
}

/** Search snippet for a party page: what and where, the days and time it has, the entry, then the ride. At most 160 characters. */
export function partyDescription(p: WeeklyParty): string {
  const where = `${p.name}${p.venue.toLowerCase().startsWith(p.name.toLowerCase()) ? '' : ` at ${p.venue}`}, ${areaOf(p).name}`;
  const when = `${dayList(p)}${p.start ? `, ${timeLabel(p)}` : ''}`;
  const entry = p.entry ? ` ${p.entry.replace(/\.$/, '')}.` : '';
  const head = `${where}: ${when}.`;
  const candidates = [
    `${head}${entry} Where it is, next dates and a safe ride there and back.`,
    `${head}${entry} Book a safe ride there and back.`,
    `${head}${entry}`,
    `${head} Where it is, next dates and a safe ride there and back.`,
  ];
  return candidates.find((c) => c.length <= 160) ?? `${head.slice(0, 157)}…`;
}

/** "every Monday" / "every Wednesday and Saturday". */
export function dayList(p: WeeklyParty): string {
  const names = p.days.map((d) => WEEKDAYS[d]);
  return `every ${names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]}`;
}

/** Questions people ask about one party night, answered only from what the listing says. */
export function partyFaqs(p: WeeklyParty): { q: string; a: string }[] {
  const area = areaOf(p);
  const faqs: { q: string; a: string }[] = [
    {
      q: `What day is ${p.name} at ${p.venue}?`,
      a: `It runs ${dayList(p)} in the season (November to April). Nights can change or be cancelled, so check with us or the venue before you go.`,
    },
  ];
  if (p.start) {
    faqs.push({ q: `What time does it start?`, a: `Usually ${timeLabel(p)}. Most places fill up after 11 pm.` });
  }
  faqs.push({
    q: `Where is ${p.venue}?`,
    a: `${p.location}.${area.fromMirissa ? ` It is ${area.fromMirissa} from Mirissa by car or tuk-tuk.` : ''}`,
  });
  faqs.push({
    q: `How much is entry, and how do I get in?`,
    a: `${p.entry ? `${p.entry}. ` : 'We have no confirmed entry price for this season; ask us before you go. '}${p.howToGetIn}`,
  });
  faqs.push({
    q: 'Is it on during Poya (full moon) days?',
    a: 'Usually not. Alcohol may not be sold on Poya days or on Christmas Day, so most parties skip those nights.',
  });
  faqs.push({
    q: 'How do I get back to my hotel afterwards?',
    a: 'Late-night rides are hard to find and tuk-tuks waiting outside venues often charge far more than normal. Book a driver for the way back before you go, or agree the fare first.',
  });
  return faqs;
}

export const KIND_LABEL: Record<WeeklyParty['kind'], string> = {
  beach: 'Beach party',
  club: 'Club night',
  bar: 'Beach bar',
  hostel: 'Hostel party',
  sunset: 'Sunset session',
  pool: 'Pool party',
  live: 'Live music',
};

export const TRUST_LABEL: Record<WeeklyParty['confidence'], { label: string; className: string }> = {
  high: { label: 'Confirmed recently', className: 'bg-lagoon-50 text-lagoon-700' },
  medium: { label: 'Check before you go', className: 'bg-saffron-50 text-saffron-700' },
  low: { label: 'Not recently confirmed', className: 'bg-coral-50 text-coral-700' },
};
