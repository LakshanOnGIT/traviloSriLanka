// The WhatsApp party assistant's conversation, as pure functions: given a message and the guest's
// state, decide the replies. No network here, so every turn is covered by bot.test.ts.
// Party facts come from lib/parties/data.ts (the same listings as the website and Instagram kit).
import { partyEvents, weeklyParties } from '@/lib/parties/data';
import { addDays, colomboToday, shortDate, timeLabel, weekdayOf } from '@/lib/parties/schedule';
import { areaName, mondayOf, weekLineup, type DayLineup } from '@/lib/social/week';

const SITE = 'https://www.travilosrilanka.com';

export type Out =
  | { type: 'text'; text: string }
  | { type: 'buttons'; text: string; buttons: { id: string; title: string }[] }
  | { type: 'list'; text: string; button: string; rows: { id: string; title: string; description?: string }[] };

export type Draft = { item: string; date: string; group?: string; returnRide?: boolean };

export type BotState = {
  /** Waiting for the guest to type their pickup place. */
  step?: 'pickup';
  draft?: Draft;
  /** A person is handling this chat: the assistant stays quiet until then (ms since epoch). */
  mutedUntil?: number;
  /** Last "a person will reply" message, so we don't repeat it on every message. */
  lastFallback?: number;
};

export type Incoming = { from: string; name?: string; text?: string; replyId?: string };

export type Booking = { name?: string; phone: string; item: string; date: string; group: string; returnRide: boolean; pickup: string };

export type Decision = {
  replies: Out[];
  state: BotState;
  booking?: Booking;
  /** Something a person should see (handoff, a question the assistant can't answer). */
  notify?: string;
};

const HOUR = 60 * 60 * 1000;
const MUTE_MS = 12 * HOUR;
const FALLBACK_GAP_MS = HOUR / 2;
const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

// ── Text helpers ──

const clip = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, n - 1).trimEnd()}…`);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function dayLabel(date: string, today: string): string {
  if (date === today) return `Tonight, ${shortDate(date)}`;
  if (date === addDays(today, 1)) return `Tomorrow, ${shortDate(date)}`;
  return shortDate(date);
}

function lineupFor(date: string): DayLineup {
  return weekLineup(mondayOf(date)).find((d) => d.date === date)!;
}

/** "p.<partyId>" or "e.<eventId>" → a short description for messages and emails. */
export function itemLabel(item: string): string {
  const [kind, id] = [item.slice(0, 2), item.slice(2)];
  if (kind === 'p.') {
    const p = weeklyParties.find((x) => x.id === id);
    if (p) return `${p.name} at ${p.venue}, ${areaName(p.area)}`;
  }
  if (kind === 'e.') {
    const e = partyEvents.find((x) => x.id === id);
    if (e) return `${e.name} at ${e.venue}, ${e.place}`;
  }
  return 'A party (to be confirmed)';
}

/** The day's line-up as a WhatsApp message (WhatsApp uses *bold*). */
export function scheduleText(date: string, today: string): string {
  const day = lineupFor(date);
  const head = `🎉 *${dayLabel(date, today)}* on the south coast`;
  if (day.dry) {
    return `${head}\n\n🌙 It's *${day.dry}*, a dry day: no alcohol is sold, so most parties are off. Tap *Other nights* to see what's on next.`;
  }
  const blocks = [
    ...day.events.map((e) => [`⭐ *${e.name}* · ${e.venue}`, `📍 ${e.place}`, e.price ? `🎟 ${e.price}` : '', e.note ? `ℹ️ ${e.note}` : ''].filter(Boolean).join('\n')),
    ...day.parties.map((p) =>
      [
        `*${p.name}* · ${p.venue}`,
        `📍 ${areaName(p.area)}: ${clip(p.location, 90)}`,
        `🕘 ${cap(timeLabel(p))}${p.entry ? ` · ${p.entry.split('. ')[0]}` : ''}`,
      ].join('\n'),
    ),
  ];
  if (blocks.length === 0) {
    return `${head}\n\nNo regular party is listed for this night. Pop-ups happen, so ask us and we'll check what's on nearby.`;
  }
  return `${head}:\n\n${blocks.join('\n\n')}\n\nAll details: ${SITE}/beach-parties\nNights can change, so we confirm before you go.`;
}

const afterSchedule = (date: string): Out => ({
  type: 'buttons',
  text: 'Want us to sort your entry and a safe ride there and back?',
  buttons: [
    { id: `book:${date}`, title: 'Book a night' },
    { id: 'days', title: 'Other nights' },
    { id: 'human', title: 'Talk to a person' },
  ],
});

const menu = (text: string): Out => ({
  type: 'buttons',
  text,
  buttons: [
    { id: 'day:today', title: "Tonight's parties" },
    { id: 'tours', title: 'Tours & transfers' },
    { id: 'human', title: 'Talk to a person' },
  ],
});

function nightsList(today: string): Out {
  return {
    type: 'list',
    text: 'Which night? Here are the next 7.',
    button: 'Choose a night',
    rows: Array.from({ length: 7 }, (_, i) => {
      const date = addDays(today, i);
      const d = lineupFor(date);
      const n = d.parties.length + d.events.length;
      return { id: `day:${date}`, title: clip(dayLabel(date, today), 24), description: d.dry ? `${d.dry}: dry day` : n ? `${n} ${n === 1 ? 'party' : 'parties'}` : 'Quiet night' };
    }),
  };
}

function pickList(date: string, today: string): Out | null {
  const d = lineupFor(date);
  if (d.dry) return null;
  const rows = [
    ...d.events.map((e) => ({ id: `pick:e.${e.id}:${date}`, title: clip(e.name, 24), description: clip(`${e.venue}, ${e.place}`, 72) })),
    ...d.parties.map((p) => ({ id: `pick:p.${p.id}:${date}`, title: clip(p.venue, 24), description: clip(`${p.name} · ${areaName(p.area)} · ${timeLabel(p)}`, 72) })),
  ].slice(0, 10);
  if (rows.length === 0) return null;
  return { type: 'list', text: `Which party, ${dayLabel(date, today).toLowerCase()}?`, button: 'Choose a party', rows };
}

// ── Understanding free text ──

/** The night a guest is asking about: today unless they name a day, "tomorrow" or "weekend". */
export function dateFromText(text: string, today: string): string {
  const t = text.toLowerCase();
  if (/\btomorrow|tmrw|tmr\b/.test(t)) return addDays(today, 1);
  if (/\bweekend\b/.test(t)) {
    const toSat = (6 - weekdayOf(today) + 7) % 7;
    return addDays(today, toSat);
  }
  const idx = DAYS.findIndex((d) => t.includes(d) || new RegExp(`\\b${d.slice(0, 3)}\\b`).test(t));
  if (idx >= 0) return addDays(today, (idx - weekdayOf(today) + 7) % 7);
  return today;
}

const PARTY = /(part(y|ies)|\bdj\b|club|rave|techno|house music|what.?s on|whats on|going on|night ?life|tonight|events?\b|dance)/;
const BOOK = /\b(book|booking|reserve|reservation|ticket|tickets)\b/;
const GREETING = /^(hi+|hello|hey|hola|good (morning|afternoon|evening)|ayubowan|vanakkam|start|menu)\b/;
const TOURS = /(tour|transfer|airport|taxi|driver|car\b|van\b|pick ?up from|trip|itinerary|safari|sigiriya|ella|kandy|yala|quote|price|cost)/;

// ── The conversation ──

export function decide(input: Incoming, state: BotState, now: Date = new Date()): Decision {
  const today = colomboToday(now).date;
  const nowMs = now.getTime();
  const text = (input.text ?? '').trim();
  const lower = text.toLowerCase();

  // A person is handling the chat: stay quiet unless the guest asks for the menu again.
  if (state.mutedUntil && state.mutedUntil > nowMs && !input.replyId && !/^(menu|bot|start)$/.test(lower)) {
    return { replies: [], state };
  }
  const base: BotState = { lastFallback: state.lastFallback };

  // ── Button and list taps ──
  if (input.replyId) {
    const [cmd, a, b, c, d] = input.replyId.split(':');

    if (cmd === 'day') {
      const date = a === 'today' ? today : a;
      return { replies: [{ type: 'text', text: scheduleText(date, today) }, afterSchedule(date)], state: base };
    }
    if (cmd === 'days') return { replies: [nightsList(today)], state: base };
    if (cmd === 'book') {
      const list = pickList(a, today);
      return list
        ? { replies: [list], state: base }
        : { replies: [{ type: 'text', text: 'There’s nothing to book that night.' }, nightsList(today)], state: base };
    }
    if (cmd === 'pick') {
      return {
        replies: [{ type: 'buttons', text: `${itemLabel(a)}, ${shortDate(b)}. How many of you?`, buttons: [
          { id: `grp:${a}:${b}:1-2`, title: '1–2 people' },
          { id: `grp:${a}:${b}:3-4`, title: '3–4 people' },
          { id: `grp:${a}:${b}:5+`, title: '5 or more' },
        ] }],
        state: base,
      };
    }
    if (cmd === 'grp') {
      return {
        replies: [{ type: 'buttons', text: 'Do you need a ride back to your hotel too?', buttons: [
          { id: `ret:${a}:${b}:${c}:y`, title: 'Yes, both ways' },
          { id: `ret:${a}:${b}:${c}:n`, title: 'Just there' },
        ] }],
        state: base,
      };
    }
    if (cmd === 'ret') {
      return {
        replies: [{ type: 'text', text: 'Last thing: where should we pick you up? Send your hotel or area, for example “Weligama town” or the name of your guesthouse.' }],
        state: { ...base, step: 'pickup', draft: { item: a, date: b, group: c, returnRide: d === 'y' } },
      };
    }
    if (cmd === 'human') {
      const handoff = process.env.WHATSAPP_HANDOFF_NUMBER?.replace(/\D/g, '');
      return {
        replies: [{ type: 'text', text: handoff
          ? `Sure! Message our team directly here: https://wa.me/${handoff}`
          : 'Sure! Someone from our team will reply here soon. (Send “menu” any time to see the party options again.)' }],
        state: { ...base, mutedUntil: nowMs + MUTE_MS },
        notify: `${input.name ?? 'A guest'} (+${input.from}) asked to talk to a person on WhatsApp.`,
      };
    }
    if (cmd === 'tours') return toursReply(input, base);
  }

  // ── Free text ──
  if (state.step === 'pickup' && state.draft && text && !GREETING.test(lower)) {
    const dft = state.draft;
    const booking: Booking = {
      name: input.name,
      phone: input.from,
      item: itemLabel(dft.item),
      date: dft.date,
      group: dft.group ?? 'not given',
      returnRide: !!dft.returnRide,
      pickup: text.slice(0, 200),
    };
    return {
      replies: [{ type: 'text', text: [
        '✅ *Got it!* Your request:',
        `• ${booking.item}`,
        `• ${dayLabel(booking.date, today)}`,
        `• ${booking.group} people · pickup: ${booking.pickup}`,
        `• Ride ${booking.returnRide ? 'there and back' : 'there only'}`,
        '',
        "We'll confirm here that the party is on, the entry details and your ride price. Nothing to pay until you agree.",
      ].join('\n') }],
      state: { lastFallback: state.lastFallback },
      booking,
    };
  }

  if (BOOK.test(lower) && !TOURS.test(lower.replace(/ticket/g, ''))) {
    const date = dateFromText(lower, today);
    const list = pickList(date, today);
    return { replies: list ? [list] : [{ type: 'text', text: scheduleText(date, today) }, nightsList(today)], state: base };
  }
  if (PARTY.test(lower)) {
    const date = dateFromText(lower, today);
    return { replies: [{ type: 'text', text: scheduleText(date, today) }, afterSchedule(date)], state: base };
  }
  if (TOURS.test(lower)) return toursReply(input, base, text);
  if (GREETING.test(lower) || !text) {
    return { replies: [menu('Hi, welcome to Travilo Sri Lanka 🌴 Private tours, airport transfers and beach party nights with a safe ride home. What can we help with?')], state: base };
  }

  // Anything else: a person answers. Say so once in a while, not on every message.
  const sayIt = !state.lastFallback || nowMs - state.lastFallback > FALLBACK_GAP_MS;
  return {
    replies: sayIt ? [menu('Thanks for your message! Someone from our team will reply soon. Meanwhile:')] : [],
    state: { ...base, lastFallback: sayIt ? nowMs : state.lastFallback },
    notify: `WhatsApp from ${input.name ?? 'a guest'} (+${input.from}): ${text.slice(0, 500)}`,
  };
}

function toursReply(input: Incoming, base: BotState, text?: string): Decision {
  return {
    replies: [{ type: 'text', text: [
      'We plan private tours with your own car and English-speaking driver, Colombo airport pickups at any hour, and day trips.',
      '',
      `Tell us your dates, how many people and what you'd like to see, and we'll send a free quote. Or use the form: ${SITE}/#contact`,
      '',
      'Someone from our team will reply here soon.',
    ].join('\n') }],
    state: base,
    notify: `${input.name ?? 'A guest'} (+${input.from}) asked about tours or transfers on WhatsApp${text ? `: ${text.slice(0, 500)}` : '.'}`,
  };
}

/**
 * You replied to this guest yourself from the WhatsApp Business app (same number, "coexistence"):
 * the assistant stays out of that chat for 12 hours so it never talks over you.
 */
export function staffReplied(state: BotState, now: Date = new Date()): BotState {
  return { lastFallback: state.lastFallback, mutedUntil: now.getTime() + MUTE_MS };
}

/** Email body for a booking made in WhatsApp. */
export function bookingEmail(b: Booking): { subject: string; text: string } {
  return {
    subject: `WhatsApp party booking from ${b.name ?? `+${b.phone}`}`,
    text: [
      'Party booking from the WhatsApp assistant',
      '',
      `Guest: ${b.name ?? 'not given'}`,
      `WhatsApp: +${b.phone}  (chat: https://wa.me/${b.phone})`,
      `Party: ${b.item}`,
      `Night: ${shortDate(b.date)} ${b.date.slice(0, 4)}`,
      `Group: ${b.group}`,
      `Ride: ${b.returnRide ? 'there and back' : 'there only'}`,
      `Pickup: ${b.pickup}`,
      '',
      'Reply to the guest on WhatsApp to confirm the party, entry and ride price.',
    ].join('\n'),
  };
}
