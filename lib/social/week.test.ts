import { describe, expect, it } from 'vitest';
import { instagramHandle, mondayOf, tonightCaption, weekCaption, weekLineup, weekRange } from './week';
import { weeklyParties } from '@/lib/parties/data';

describe('weekly line-up', () => {
  it('finds the Monday of any date', () => {
    expect(mondayOf('2026-11-27')).toBe('2026-11-23'); // Friday
    expect(mondayOf('2026-11-29')).toBe('2026-11-23'); // Sunday
    expect(mondayOf('2026-11-23')).toBe('2026-11-23'); // Monday
  });

  it('lists seven days and marks dry days', () => {
    const week = weekLineup('2026-12-21');
    expect(week.map((d) => d.dayName)).toEqual(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);
    expect(week[2].dry).toBe('Unduvap Poya'); // 23 Dec
    expect(week[4].dry).toBe('Christmas Day'); // 25 Dec
  });

  it('leaves unconfirmed nights out of posts and adds dated events', () => {
    const week = weekLineup('2026-12-28');
    week.forEach((d) => d.parties.forEach((p) => expect(p.confidence).not.toBe('low')));
    expect(week[3].events.map((e) => e.name)).toContain('NYE In The Jungle'); // Thu 31 Dec
  });

  it('formats the date range and venue handles', () => {
    expect(weekRange('2026-11-30')).toBe('30 Nov – 6 Dec');
    expect(instagramHandle(weeklyParties.find((p) => p.id === 'beach-break-monday')!)).toBe('@beachbreaksurfhostel');
  });

  it('writes captions with the booking line', () => {
    expect(weekCaption('2026-11-30')).toContain('WhatsApp +94 72 988 9017');
    expect(tonightCaption('2026-12-23')).toMatch(/dry day/);
  });
});
