import { describe, expect, it } from 'vitest';
import { pixelAllowed, pixelEventFor } from '@/lib/meta-pixel';

const ID = '123456789012345';

describe('pixelAllowed', () => {
  it('loads only with a real ID and the visitor’s yes', () => {
    expect(pixelAllowed(ID, 'www.travilosrilanka.com', 'granted')).toBe(true);
    expect(pixelAllowed(ID, 'www.travilosrilanka.com', 'denied')).toBe(false);
    expect(pixelAllowed(ID, 'www.travilosrilanka.com', null)).toBe(false);
    expect(pixelAllowed('', 'www.travilosrilanka.com', 'granted')).toBe(false);
    expect(pixelAllowed('abc', 'www.travilosrilanka.com', 'granted')).toBe(false);
  });

  it('never loads on a developer’s own machine', () => {
    for (const host of ['localhost', '127.0.0.1', '[::1]']) expect(pixelAllowed(ID, host, 'granted')).toBe(false);
  });
});

describe('pixelEventFor', () => {
  it('turns enquiries and bookings into Lead, with the price when there is one', () => {
    expect(pixelEventFor('generate_lead', { value: 128 })).toEqual({ name: 'Lead', data: { value: 128, currency: 'USD' } });
    expect(pixelEventFor('generate_lead', { interests: 2 })).toEqual({ name: 'Lead', data: undefined });
  });

  it('turns WhatsApp, phone and email taps into Contact', () => {
    expect(pixelEventFor('contact_whatsapp')).toEqual({ name: 'Contact', data: { method: 'whatsapp' } });
    expect(pixelEventFor('contact_phone')?.name).toBe('Contact');
    expect(pixelEventFor('contact_email')?.name).toBe('Contact');
  });

  it('sends nothing else to Meta', () => {
    for (const a of ['ui_click', 'scroll_depth', 'faq_open', 'form_start', 'form_error', 'click', 'fairprice_check']) {
      expect(pixelEventFor(a, { click_text: 'x' })).toBeNull();
    }
  });
});
