import { describe, expect, it } from 'vitest';
import { bookingEmail, dateFromText, decide, scheduleText, type BotState, type Out } from './bot';

// Saturday 28 Nov 2026, 8 pm in Colombo.
const SAT = new Date('2026-11-28T14:30:00Z');
const guest = { from: '447700900123', name: 'Anna' };
const texts = (outs: Out[]) => outs.map((o) => o.text).join('\n---\n');
const ids = (o: Out) => (o.type === 'buttons' ? o.buttons.map((b) => b.id) : o.type === 'list' ? o.rows.map((r) => r.id) : []);

describe('understanding the night asked about', () => {
  it('reads tonight, tomorrow, weekdays and the weekend', () => {
    expect(dateFromText('what parties are on tonight', '2026-11-28')).toBe('2026-11-28');
    expect(dateFromText('any party tomorrow?', '2026-11-28')).toBe('2026-11-29');
    expect(dateFromText("what's on friday", '2026-11-28')).toBe('2026-12-04');
    expect(dateFromText('party this weekend', '2026-11-25')).toBe('2026-11-28');
  });
});

describe('party questions', () => {
  it('answers "what beach parties are on tonight" with the schedule, then offers booking', () => {
    const d = decide({ ...guest, text: 'What beach parties are on tonight?' }, {}, SAT);
    expect(d.replies).toHaveLength(2);
    expect(d.replies[0].text).toContain('Tonight, Sat 28 Nov');
    expect(d.replies[0].text).toContain('Rumble In The Jungle');
    expect(d.replies[0].text).toContain('Weligama');
    expect(d.replies[0].text).toContain('/beach-parties');
    expect(ids(d.replies[1])).toEqual(['book:2026-11-28', 'days', 'human']);
  });

  it('leaves unconfirmed nights out and warns on dry days', () => {
    expect(scheduleText('2026-12-05', '2026-11-28')).not.toContain('Kingfisher');
    expect(scheduleText('2026-12-23', '2026-11-28')).toMatch(/Unduvap Poya.*dry day/);
  });

  it('lists the next 7 nights', () => {
    const d = decide({ ...guest, replyId: 'days' }, {}, SAT);
    expect(d.replies[0].type).toBe('list');
    expect(ids(d.replies[0])).toHaveLength(7);
  });
});

describe('booking flow', () => {
  it('walks through party, group size, return ride and pickup, then hands over a booking', () => {
    let state: BotState = {};
    const step = (input: { text?: string; replyId?: string }) => {
      const d = decide({ ...guest, ...input }, state, SAT);
      state = d.state;
      return d;
    };

    const pick = step({ replyId: 'book:2026-11-28' });
    expect(ids(pick.replies[0])).toContain('pick:p.secret-pearl-saturday:2026-11-28');

    const group = step({ replyId: 'pick:p.secret-pearl-saturday:2026-11-28' });
    expect(group.replies[0].text).toContain('Rumble In The Jungle at The Secret Pearl');

    step({ replyId: 'grp:p.secret-pearl-saturday:2026-11-28:3-4' });
    const ask = step({ replyId: 'ret:p.secret-pearl-saturday:2026-11-28:3-4:y' });
    expect(ask.replies[0].text).toMatch(/where should we pick you up/i);
    expect(state.step).toBe('pickup');

    const done = step({ text: 'Mirissa Hills guesthouse' });
    expect(done.booking).toMatchObject({ group: '3-4', returnRide: true, pickup: 'Mirissa Hills guesthouse', date: '2026-11-28' });
    expect(done.replies[0].text).toContain('Nothing to pay until you agree');
    expect(state.step).toBeUndefined();

    const mail = bookingEmail(done.booking!);
    expect(mail.subject).toBe('WhatsApp party booking from Anna');
    expect(mail.text).toContain('https://wa.me/447700900123');
  });

  it('says so when a dry day has nothing to book', () => {
    const d = decide({ ...guest, replyId: 'book:2026-12-23' }, {}, SAT);
    expect(texts(d.replies)).toContain('nothing to book');
  });
});

describe('handing over to a person', () => {
  it('goes quiet for the chat after "Talk to a person", until the guest sends "menu"', () => {
    const h = decide({ ...guest, replyId: 'human' }, {}, SAT);
    expect(h.notify).toContain('+447700900123');
    const quiet = decide({ ...guest, text: 'hello?' }, h.state, SAT);
    expect(quiet.replies).toHaveLength(0);
    const back = decide({ ...guest, text: 'menu' }, h.state, SAT);
    expect(back.replies.length).toBeGreaterThan(0);
  });

  it('forwards questions it cannot answer, and does not repeat the holding message every time', () => {
    const first = decide({ ...guest, text: 'Can you recommend a dentist?' }, {}, SAT);
    expect(first.notify).toContain('dentist');
    expect(first.replies).toHaveLength(1);
    const second = decide({ ...guest, text: 'Also a pharmacy' }, first.state, SAT);
    expect(second.replies).toHaveLength(0);
    expect(second.notify).toContain('pharmacy');
  });

  it('greets with a menu and answers tour questions with the quote link', () => {
    expect(ids(decide({ ...guest, text: 'Hi' }, {}, SAT).replies[0])).toEqual(['day:today', 'tours', 'human']);
    const t = decide({ ...guest, text: 'How much is an airport transfer to Ella?' }, {}, SAT);
    expect(t.replies[0].text).toContain('/#contact');
    expect(t.notify).toBeTruthy();
  });
});

describe('when you reply from your phone', () => {
  it('keeps the assistant out of that chat', async () => {
    const { staffReplied } = await import('./bot');
    const state = staffReplied({}, SAT);
    expect(decide({ ...guest, text: 'what parties are on tonight?' }, state, SAT).replies).toHaveLength(0);
    // Twelve hours later it answers again.
    const later = new Date(SAT.getTime() + 13 * 60 * 60 * 1000);
    expect(decide({ ...guest, text: 'what parties are on tonight?' }, state, later).replies.length).toBeGreaterThan(0);
  });
});
