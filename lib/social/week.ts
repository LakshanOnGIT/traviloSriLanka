// The week's party line-up for Instagram graphics and captions (/social), built from the same
// listings as /beach-parties so posts never disagree with the website.
import { areas, dryDays, partyEvents, weeklyParties } from '@/lib/parties/data';
import { addDays, colomboToday, partiesOn, shortDate, timeLabel, weekdayOf } from '@/lib/parties/schedule';
import type { PartyEvent, WeeklyParty } from '@/lib/parties/types';

export type DayLineup = {
  date: string;
  dayName: string;
  /** Name of the dry day (Poya, Christmas) if alcohol is not sold that day. */
  dry?: string;
  parties: WeeklyParty[];
  events: PartyEvent[];
};

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TRUST: Record<WeeklyParty['confidence'], number> = { high: 0, medium: 1, low: 2 };

export const areaName = (id: string) => areas.find((a) => a.id === id)?.name ?? '';

/** Monday of the week containing `date` ("YYYY-MM-DD"). */
export function mondayOf(date: string): string {
  const wd = weekdayOf(date);
  return addDays(date, wd === 0 ? -6 : 1 - wd);
}

/** The current week's Monday in Sri Lanka time. */
export const thisMonday = (now = new Date()) => mondayOf(colomboToday(now).date);

/** Seven days from Monday, each with its parties (best-confirmed first) and dated events. */
export function weekLineup(monday: string): DayLineup[] {
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(monday, i);
    const dry = dryDays.find((d) => d.date === date)?.name;
    const parties = partiesOn(weekdayOf(date), weeklyParties)
      // Leave unconfirmed nights out of posts; the website still lists them with a warning.
      .filter((p) => p.confidence !== 'low')
      .sort((a, b) => TRUST[a.confidence] - TRUST[b.confidence]);
    const events = partyEvents.filter((e) => e.start && e.start <= date && (e.end ?? e.start) >= date);
    return { date, dayName: DAY_NAMES[weekdayOf(date)], dry, parties, events };
  });
}

export const weekRange = (monday: string) => `${shortDate(monday).slice(4)} – ${shortDate(addDays(monday, 6)).slice(4)}`;

/** "@thesecretpearlbar" from a listing's Instagram link. */
export function instagramHandle(p: WeeklyParty): string | undefined {
  const url = p.links.find((l) => l.url.includes('instagram.com'))?.url;
  const m = url?.match(/instagram\.com\/([A-Za-z0-9._]+)/);
  return m ? `@${m[1]}` : undefined;
}

const HASHTAGS = '#Mirissa #Weligama #Ahangama #SriLanka #SriLankaNightlife #BeachParty #SouthCoastSriLanka #TraviloNights';

export function weekCaption(monday: string): string {
  const days = weekLineup(monday);
  const lines = days.map((d) => {
    if (d.dry) return `${d.dayName}: ${d.dry}, dry day, most parties off`;
    const names = [...d.events.map((e) => `${e.name} (${e.place})`), ...d.parties.map((p) => `${p.name} at ${p.venue}`)];
    return `${d.dayName}: ${names.length ? names.slice(0, 3).join(' · ') : 'quiet night'}`;
  });
  const handles = Array.from(new Set(days.flatMap((d) => d.parties.map(instagramHandle)).filter(Boolean)));
  return [
    `This week on the south coast, ${weekRange(monday)} 🌴🎶`,
    '',
    ...lines,
    '',
    'Times, entry fees and every venue: link in bio → travilosrilanka.com/beach-parties',
    'Want entry sorted and a safe ride home? WhatsApp +94 72 988 9017',
    '',
    'Nights can change, so check before you go. Save this for the week 📌',
    handles.length ? `\n${handles.join(' ')}` : '',
    '',
    HASHTAGS,
  ].join('\n');
}

export function tonightCaption(date: string): string {
  const day = weekLineup(mondayOf(date)).find((d) => d.date === date)!;
  if (day.dry) return `Tonight is ${day.dry}: a dry day, so most parties are off. Back to normal tomorrow 🌙\n\n${HASHTAGS}`;
  const list = [...day.events.map((e) => `${e.name}, ${e.place}`), ...day.parties.map((p) => `${p.name}, ${p.venue} (${areaName(p.area)}) ${timeLabel(p)}`)];
  return [`Tonight on the south coast 🎉`, '', ...list.map((l) => `• ${l}`), '', 'Safe ride there and back: WhatsApp +94 72 988 9017', '', HASHTAGS].join('\n');
}
