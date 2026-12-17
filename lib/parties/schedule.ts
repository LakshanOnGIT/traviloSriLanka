// What's on when: pure date maths in Sri Lanka time, tested in schedule.test.ts.
import { fill, type Vars } from '../i18n/translate';
import type { PartyEvent, Weekday, WeeklyParty } from './types';

/** English weekday names, for logic and English-only text. Show visitors weekdayName(). */
export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
/** Monday first, the way a week reads on a party calendar. */
export const WEEK_ORDER: Weekday[] = [1, 2, 3, 4, 5, 6, 0];

const TZ = 'Asia/Colombo';

/** Today's date and weekday in Sri Lanka, whatever the visitor's own time zone. */
export function colomboToday(now: Date = new Date()): { date: string; weekday: Weekday } {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  return { date: parts, weekday: weekdayOf(parts) };
}

/** Weekday of a "YYYY-MM-DD" date (calendar date, no time zone involved). */
export function weekdayOf(date: string): Weekday {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() as Weekday;
}

export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** Parties on a weekday, earliest start first; after-midnight starts sort last, unknown times in the evening. */
export function partiesOn(weekday: Weekday, parties: WeeklyParty[]): WeeklyParty[] {
  const key = (t = '21:00') => (t < '06:00' ? `3${t}` : t);
  return parties.filter((p) => p.days.includes(weekday)).sort((a, b) => key(a.start).localeCompare(key(b.start)));
}

/** The next dates a party runs, from today on, each marked when it falls on a Poya day. */
export function nextDates(
  party: Pick<WeeklyParty, 'days'>,
  today: string,
  poyaDays: string[],
  count = 6,
): { date: string; poya: boolean }[] {
  const out: { date: string; poya: boolean }[] = [];
  for (let i = 0; i < 7 * 8 && out.length < count; i++) {
    const date = addDays(today, i);
    if (party.days.includes(weekdayOf(date))) out.push({ date, poya: poyaDays.includes(date) });
  }
  return out;
}

/** Events that have not finished yet: dated ones in date order, then recurring ones without a date. */
export function upcomingEvents(events: PartyEvent[], today: string): PartyEvent[] {
  const dated = events
    .filter((e) => e.start && (e.end ?? e.start) >= today)
    .sort((a, b) => a.start!.localeCompare(b.start!));
  const undated = events.filter((e) => !e.start);
  return [...dated, ...undated];
}

export function nextPoya(poyaDays: string[], today: string): string | undefined {
  return [...poyaDays].sort().find((d) => d >= today);
}

/**
 * "Fri 12 Dec" style label for a "YYYY-MM-DD" date. `intl` is the visitor's Intl locale on the
 * website; the WhatsApp bot and social images leave it out and get English.
 */
export function shortDate(date: string, intl = 'en-GB'): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Intl.DateTimeFormat(intl, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

/** A weekday's name for people ("Friday", "Fri" in English; "Freitag" in German). WEEKDAYS stays English for logic. */
export function weekdayName(day: Weekday, intl = 'en-GB', width: 'long' | 'short' = 'long'): string {
  // 4 Jan 2026 was a Sunday, so 4 + day falls on that weekday.
  return new Intl.DateTimeFormat(intl, { weekday: width, timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 0, 4 + day)));
}

/**
 * Translation for clock() and timeLabel(): the website passes its useI18n()/getI18n() helpers;
 * the bot and social images pass nothing and get the English wording.
 */
type Words = { t: (english: string, vars?: Vars) => string; intl?: string };
const ENGLISH: Words = { t: fill };

/** "10 pm", "11:30 pm", "2 am", "midnight" from "HH:MM" ("22:00" in other languages). */
export function clock(time: string, { t, intl }: Words = ENGLISH): string {
  const [h, m] = time.split(':').map(Number);
  if (h === 0 && m === 0) return t('midnight');
  if (intl && !intl.startsWith('en')) {
    return new Intl.DateTimeFormat(intl, { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2000, 0, 1, h, m)));
  }
  const suffix = h >= 12 && h < 24 ? 'pm' : 'am';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`;
}

/** "from 10 pm", "7 pm to about midnight", or "times vary" when no source gives a time. */
export function timeLabel(p: Pick<WeeklyParty, 'start' | 'end'>, words: Words = ENGLISH): string {
  const { t } = words;
  if (!p.start) return t('times vary');
  const end = p.end ? clock(p.end, words) : '';
  return end ? t('{start} to about {end}', { start: clock(p.start, words), end }) : t('from {time}', { time: clock(p.start, words) });
}
