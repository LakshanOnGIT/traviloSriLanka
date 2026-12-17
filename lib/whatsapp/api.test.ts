import { createHmac } from 'node:crypto';
import { afterEach, describe, expect, it } from 'vitest';
import { toPayload, validSignature } from './api';

afterEach(() => {
  delete process.env.WHATSAPP_APP_SECRET;
});

describe('webhook signature', () => {
  it('accepts calls signed with the app secret and rejects anything else', () => {
    process.env.WHATSAPP_APP_SECRET = 'test-secret';
    const body = '{"entry":[]}';
    const sig = `sha256=${createHmac('sha256', 'test-secret').update(body).digest('hex')}`;
    expect(validSignature(body, sig)).toBe(true);
    expect(validSignature(body + ' ', sig)).toBe(false);
    expect(validSignature(body, 'sha256=00')).toBe(false);
    expect(validSignature(body, null)).toBe(false);
  });

  it('rejects everything when no secret is set', () => {
    expect(validSignature('{}', 'sha256=abc')).toBe(false);
  });
});

describe('message payloads', () => {
  it('keeps buttons and list rows within WhatsApp limits', () => {
    const b = toPayload('94771234567', { type: 'buttons', text: 'Pick', buttons: [1, 2, 3, 4].map((i) => ({ id: `id${i}`, title: 'A very long button title here' })) }) as any;
    expect(b.interactive.action.buttons).toHaveLength(3);
    expect(b.interactive.action.buttons[0].reply.title.length).toBeLessThanOrEqual(20);

    const rows = Array.from({ length: 12 }, (_, i) => ({ id: `r${i}`, title: 'x'.repeat(40), description: 'y'.repeat(100) }));
    const l = toPayload('94771234567', { type: 'list', text: 'Choose', button: 'Choose a night', rows }) as any;
    expect(l.interactive.action.sections[0].rows).toHaveLength(10);
    expect(l.interactive.action.sections[0].rows[0].title.length).toBeLessThanOrEqual(24);
    expect(l.interactive.action.sections[0].rows[0].description.length).toBeLessThanOrEqual(72);
  });
});
