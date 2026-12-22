import { describe, expect, it } from 'vitest';
import { enquiryText, validateEnquiry, whatsappLink } from './enquiry';

const good = { source: 'home' as const, name: 'Anna Berg', email: 'anna@example.com', whatsapp: '+46 70 123 4567', travelDates: 'Jan 10–20' };

describe('validateEnquiry', () => {
  it('accepts a complete enquiry and trims it', () => {
    const { value, errors } = validateEnquiry({ ...good, name: '  Anna Berg ' });
    expect(errors).toEqual({});
    expect(value?.name).toBe('Anna Berg');
  });

  it('reports each bad field', () => {
    const { value, errors } = validateEnquiry({ name: 'A', email: 'nope', whatsapp: 'call me' });
    expect(value).toBeUndefined();
    expect(Object.keys(errors).sort()).toEqual(['email', 'name', 'whatsapp']);
  });

  it('keeps at most 10 interests and drops blanks', () => {
    const interests = ['', ...Array.from({ length: 12 }, (_, i) => `Tour ${i}`)];
    expect(validateEnquiry({ ...good, interests }).value?.interests).toHaveLength(10);
  });

  it('ignores interests that are not a list', () => {
    expect(validateEnquiry({ ...good, interests: 'Yala' }).value?.interests).toEqual([]);
  });
});

describe('messages', () => {
  it('leaves out empty fields', () => {
    const text = enquiryText({ ...good, travelDates: '', message: '', interests: [] });
    expect(text).not.toContain('Travel dates');
    expect(text).toContain('WhatsApp: +46 70 123 4567');
  });

  it('builds a wa.me link without a plus sign', () => {
    const link = whatsappLink({ name: 'Anna', interests: ['Safari Jeep'] });
    expect(link.startsWith('https://wa.me/94729889017?text=')).toBe(true);
    expect(decodeURIComponent(link)).toContain('Interested in: Safari Jeep');
  });
});

describe('party bookings', () => {
  it('keeps the parties source and labels the message', () => {
    const { value } = validateEnquiry({ ...good, source: 'parties' });
    expect(value?.source).toBe('parties');
    expect(enquiryText(value!)).toMatch(/^Beach party booking request/);
    expect(decodeURIComponent(whatsappLink(value!))).toContain('book a beach party night');
  });

  it('treats anything else as a home page enquiry', () => {
    expect(validateEnquiry({ ...good, source: 'admin' }).value?.source).toBe('home');
  });
});

describe('site language', () => {
  it('keeps a known language', () => {
    expect(validateEnquiry({ ...good, language: 'de' }).value?.language).toBe('de');
  });

  it('falls back to English when missing or unknown', () => {
    expect(validateEnquiry(good).value?.language).toBe('en');
    expect(validateEnquiry({ ...good, language: 'es' }).value?.language).toBe('en');
    expect(validateEnquiry({ ...good, language: 42 }).value?.language).toBe('en');
  });

  it('tells the team which language to reply in, in English', () => {
    const { value } = validateEnquiry({ ...good, language: 'de' });
    expect(enquiryText(value!)).toContain('Site language: Deutsch (reply in German if you can)');
  });

  it('adds no language line for English', () => {
    expect(enquiryText(validateEnquiry({ ...good, language: 'en' }).value!)).not.toContain('Site language');
    expect(enquiryText({ ...good, message: '', interests: [] })).not.toContain('Site language');
  });

  it('keeps the field errors in English for the form to translate', () => {
    const { errors } = validateEnquiry({ ...good, name: '', language: 'fr' });
    expect(errors.name).toBe('Enter your name.');
  });
});

describe('transfer bookings', () => {
  it('keeps the transfers source and labels the message', () => {
    const { value } = validateEnquiry({ ...good, source: 'transfers' });
    expect(value?.source).toBe('transfers');
    expect(enquiryText(value!)).toMatch(/^Transfer booking request/);
    expect(decodeURIComponent(whatsappLink(value!))).toContain('book a transfer');
  });
});

describe('how they found us', () => {
  it('tells the team the answer, the first page and the referring site', () => {
    const { value } = validateEnquiry({ ...good, foundVia: 'friend', landingPage: '/transfers', referrer: 'google.com' });
    const text = enquiryText(value!);
    expect(text).toContain('Found us through: Friend or family');
    expect(text).toContain('First page visited: /transfers');
    expect(text).toContain('Came from: google.com');
  });

  it('never refuses an enquiry over odd tracking values, it drops them', () => {
    const { value, errors } = validateEnquiry({ ...good, foundVia: 'hacker', landingPage: '/a\nEmail: x@y.zz', referrer: 'a b <script>' });
    expect(errors).toEqual({});
    expect(value).toMatchObject({ foundVia: '', landingPage: '', referrer: '' });
  });

  it('adds no lines when nothing is known', () => {
    expect(enquiryText(validateEnquiry(good).value!)).not.toMatch(/Found us|First page|Came from/);
  });
});
