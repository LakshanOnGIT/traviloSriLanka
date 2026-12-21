// Booking links: /transfers?route=cmb-mirissa&date=2027-01-04&time=08:20&people=2#book
// opens the transfer form already filled in, so an AI assistant (or a hotel, or a guide page)
// can hand a traveller a ready booking that they check and send themselves.
// Nothing is ever sent from a link, and the traveller's name, email and phone are NOT read
// from it: a link ends up in browser history, analytics and server logs.
import { SITE_URL } from '@/lib/site';
import { routeById, type VehicleKind } from './routes';

export type TransferPrefill = {
  route?: string;
  vehicle?: VehicleKind;
  returnTrip?: boolean;
  date?: string;
  time?: string;
  returnDate?: string;
  flight?: string;
  people?: string;
  bags?: string;
  pickup?: string;
  dropoff?: string;
  notes?: string;
};

/** The query parameters a booking link may carry, in the order they are documented. */
export const PREFILL_PARAMS = ['route', 'vehicle', 'date', 'time', 'return', 'flight', 'people', 'bags', 'pickup', 'dropoff', 'notes'] as const;

const TEXT_LIMIT = { flight: 12, pickup: 120, dropoff: 120, notes: 300 } as const;

/** A real calendar date "YYYY-MM-DD", or undefined. */
function calendarDate(value: string | null): string | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const [y, m, d] = value.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? value : undefined;
}

function clockTime(value: string | null): string | undefined {
  if (!value) return undefined;
  const m = /^(\d{1,2})[:.]?(\d{2})$/.exec(value.trim());
  if (!m) return undefined;
  const h = Number(m[1]);
  const min = Number(m[2]);
  return h < 24 && min < 60 ? `${String(h).padStart(2, '0')}:${m[2]}` : undefined;
}

function count(value: string | null, min: number, max: number): string | undefined {
  if (!value || !/^\d{1,2}$/.test(value.trim())) return undefined;
  const n = Number(value);
  return n >= min && n <= max ? String(n) : undefined;
}

/** Plain one-line text: control characters out, spaces collapsed, cut to the field's limit. */
function text(value: string | null, limit: number): string | undefined {
  if (!value) return undefined;
  const clean = value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, limit).trim();
  return clean || undefined;
}

/**
 * Reads a booking link's query string. Anything unreadable is left out rather than guessed:
 * an unknown route, a date that does not exist or is before `today` (Colombo date, "YYYY-MM-DD"),
 * a time that is not a clock time, a count outside the form's own limits.
 */
export function readPrefill(query: string | URLSearchParams, today?: string): TransferPrefill {
  const q = typeof query === 'string' ? new URLSearchParams(query) : query;
  const out: TransferPrefill = {};

  const route = q.get('route');
  if (route && (routeById(route) || route === 'other')) out.route = route;
  const vehicle = q.get('vehicle');
  if (vehicle === 'car' || vehicle === 'van' || vehicle === 'suv') out.vehicle = vehicle;

  const notPast = (d: string | undefined) => (d && (!today || d >= today) ? d : undefined);
  const date = notPast(calendarDate(q.get('date')));
  if (date) out.date = date;
  const time = clockTime(q.get('time'));
  if (time) out.time = time;

  // ?return=2027-01-14 is a return trip on that date; ?return=yes a return trip with the date left open.
  const ret = q.get('return');
  const returnDate = notPast(calendarDate(ret));
  if (returnDate && (!date || returnDate >= date)) {
    out.returnTrip = true;
    out.returnDate = returnDate;
  } else if (ret && /^(yes|true|1)$/i.test(ret)) {
    out.returnTrip = true;
  }

  const people = count(q.get('people'), 1, 14);
  if (people) out.people = people;
  const bags = count(q.get('bags'), 0, 14);
  if (bags) out.bags = bags;

  for (const key of ['flight', 'pickup', 'dropoff', 'notes'] as const) {
    const v = text(q.get(key), TEXT_LIMIT[key]);
    if (v) out[key] = key === 'flight' ? v.toUpperCase() : v;
  }
  return out;
}

/** True when a link carried anything beyond the route and vehicle the guide pages already send. */
export function hasTripDetails(p: TransferPrefill): boolean {
  return Boolean(p.date || p.time || p.returnTrip || p.flight || p.people || p.bags || p.pickup || p.dropoff || p.notes);
}

/** Builds a booking link (used in llms.txt examples and anywhere the site links to a filled-in form). */
export function bookingLink(p: { route: string; vehicle?: VehicleKind; date?: string; time?: string; return?: string; flight?: string; people?: number; bags?: number; pickup?: string; dropoff?: string }): string {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(p)) if (v !== undefined && v !== '') q.set(k, String(v));
  return `${SITE_URL}/transfers?${q.toString()}#book`;
}
