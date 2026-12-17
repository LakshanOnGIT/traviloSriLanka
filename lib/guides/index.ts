// Lookups across the guide content, used by the page templates and llms.txt.
import { destinations } from './destinations';
import { months } from './months';
import type { DestinationSlug } from './types';

export { destinations, months };
export { travelFaqs } from './travel-faq';

export const destinationBySlug = (slug: string) => destinations.find((d) => d.slug === slug);
export const monthBySlug = (slug: string) => months.find((m) => m.slug === slug);

const REGION_SHORT: Record<string, string> = {
  'West & south coast': 'south & west coasts',
  'Hill country': 'hill country',
  'East coast': 'east coast',
  'North & Cultural Triangle': 'north & Cultural Triangle',
};

const regionList = (m: (typeof months)[number], ratings: string[]) => {
  const names = m.weather.filter((w) => ratings.includes(w.rating)).map((w) => REGION_SHORT[w.region]);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : (names[0] ?? '');
};

/**
 * Search snippet for a month page, at most 160 characters: the verdict, which regions are dry and which are wet
 * (straight from the page's own ratings, so it never disagrees with the page), then the best places.
 * Searchers want "is it rainy?", so the answer goes in the snippet itself.
 */
export function monthDescription(m: (typeof months)[number]): string {
  const names = m.goTo
    .slice(0, 3)
    .map((slug) => destinationBySlug(slug)?.name)
    .filter(Boolean) as string[];
  const where = names.length ? ` Go to ${names.slice(0, -1).join(', ')}${names.length > 1 ? ' or ' : ''}${names[names.length - 1]}.` : '';
  const dryCount = m.weather.filter((w) => w.rating === 'great' || w.rating === 'good').length;
  const rest = regionList(m, ['mixed', 'poor']);
  const restAllWet = m.weather.every((w) => w.rating !== 'mixed');
  let dry = regionList(m, ['great', 'good']);
  let wet = regionList(m, ['poor']);
  if (dryCount === m.weather.length) {
    dry = 'every region';
  } else if (dryCount >= 3) {
    dry = `everywhere except the ${rest}${restAllWet ? ' (rainy)' : ''}`;
    if (restAllWet) wet = '';
  }
  const weather = `${dry ? ` Good weather: ${dry}.` : ''}${wet ? ` Rainy: ${wet}.` : ''}`;
  const options = [
    `${m.verdict}.${weather}${where}`,
    `${m.verdict}.${weather}`,
    `${m.verdict}.${dry ? ` Good weather: ${dry}.` : ''}${where}`,
    `${m.verdict}.${where}`,
  ];
  const fit = options.find((o) => o.length <= 160) ?? options[options.length - 1];
  return fit.length <= 160 ? fit : `${fit.slice(0, 157)}…`;
}

/** Months that recommend a destination, in calendar order. */
export const bestMonthsFor = (slug: DestinationSlug) => months.filter((m) => m.goTo.includes(slug));

/** Guide pages that cover the beach party towns get a link to the parties page. */
export const PARTY_TOWNS: DestinationSlug[] = ['mirissa', 'galle'];

export const GUIDE_PATHS = {
  hub: '/sri-lanka-travel-guide',
  destinations: '/destinations',
  months: '/best-time-to-visit-sri-lanka',
  destination: (slug: string) => `/destinations/${slug}`,
  month: (slug: string) => `/best-time-to-visit-sri-lanka/${slug}`,
};
