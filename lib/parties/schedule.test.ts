import { describe, expect, it } from 'vitest';
import { addDays, clock, timeLabel, colomboToday, nextDates, nextPoya, partiesOn, shortDate, upcomingEvents, weekdayOf } from './schedule';
import type { PartyEvent, WeeklyParty } from './types';

const party = (id: string, days: WeeklyParty['days'], start: string): WeeklyParty => ({
  id, name: id, venue: id, area: 'mirissa', location: '', days, start, kind: 'beach', music: [],
  howToGetIn: '', links: [], confidence: 'high', lastChecked: '2026-11', sources: [],
});

describe('colomboToday', () => {
  it('uses Sri Lanka time, not the visitor’s', () => {
    // 20:00 UTC on Friday is 01:30 on Saturday in Colombo (UTC+5:30).
    expect(colomboToday(new Date('2026-11-20T20:00:00Z'))).toEqual({ date: '2026-11-21', weekday: 6 });
    expect(colomboToday(new Date('2026-11-20T18:00:00Z'))).toEqual({ date: '2026-11-20', weekday: 5 });
  });
});

describe('dates', () => {
  it('finds weekdays and adds days across months', () => {
    expect(weekdayOf('2026-11-21')).toBe(6);
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
  });

  it('formats dates and times for people', () => {
    expect(shortDate('2026-12-31')).toBe('Thu 31 Dec');
    expect(clock('22:00')).toBe('10 pm');
    expect(clock('23:30')).toBe('11:30 pm');
    expect(clock('02:00')).toBe('2 am');
    expect(clock('12:00')).toBe('12 pm');
    expect(clock('00:00')).toBe('midnight');
    expect(timeLabel({ start: '00:00' })).toBe('from midnight');
    expect(timeLabel({ start: '19:00', end: '00:00' })).toBe('7 pm to about midnight');
    expect(timeLabel({ start: '18:00' })).toBe('from 6 pm');
    expect(timeLabel({})).toBe('times vary');
  });
});

describe('partiesOn', () => {
  it('lists a day’s parties by start time, after-midnight ones last', () => {
    const untimed = { ...party('untimed', [5], ''), start: undefined };
    const list = [party('late', [5], '01:00'), party('sunset', [5], '17:00'), party('night', [5], '22:00'), untimed, party('sat', [6], '21:00')];
    expect(partiesOn(5, list).map((p) => p.id)).toEqual(['sunset', 'untimed', 'night', 'late']);
  });
});

describe('nextDates', () => {
  it('returns the next dates a party runs and flags Poya days', () => {
    const dates = nextDates({ days: [5, 6] }, '2026-11-21', ['2026-11-28'], 3);
    expect(dates).toEqual([
      { date: '2026-11-21', poya: false },
      { date: '2026-11-27', poya: false },
      { date: '2026-11-28', poya: true },
    ]);
  });
});

describe('events', () => {
  const ev = (id: string, start?: string, end?: string): PartyEvent => ({
    id, name: id, start, end, status: start ? 'confirmed' : 'recurring', venue: '', place: '', links: [], sources: [],
  });

  it('keeps events that have not ended, in date order, then undated ones', () => {
    const list = [ev('undated'), ev('jan', '2027-01-10'), ev('past', '2026-10-01'), ev('running', '2026-11-20', '2026-11-22'), ev('dec', '2026-12-31')];
    expect(upcomingEvents(list, '2026-11-21').map((e) => e.id)).toEqual(['running', 'dec', 'jan', 'undated']);
  });

  it('finds the next Poya day', () => {
    expect(nextPoya(['2027-01-02', '2026-12-03', '2026-11-04'], '2026-11-21')).toBe('2026-12-03');
  });
});
