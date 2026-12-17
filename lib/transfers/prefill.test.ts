import { describe, expect, it } from 'vitest';
import { bookingLink, hasTripDetails, readPrefill } from './prefill';

const TODAY = '2026-12-08';

describe('readPrefill', () => {
  it('reads a full booking link', () => {
    const p = readPrefill('route=cmb-mirissa&vehicle=van&date=2027-01-04&time=8:20&return=2027-01-14&flight=ek650&people=4&bags=3&pickup=Arrivals&dropoff=Hotel%20Mirissa&notes=Child%20seat', TODAY);
    expect(p).toEqual({
      route: 'cmb-mirissa',
      vehicle: 'van',
      date: '2027-01-04',
      time: '08:20',
      returnTrip: true,
      returnDate: '2027-01-14',
      flight: 'EK650',
      people: '4',
      bags: '3',
      pickup: 'Arrivals',
      dropoff: 'Hotel Mirissa',
      notes: 'Child seat',
    });
    expect(hasTripDetails(p)).toBe(true);
  });

  it('keeps the old guide links (route and vehicle only) as they were', () => {
    const p = readPrefill('route=cmb-galle&vehicle=car', TODAY);
    expect(p).toEqual({ route: 'cmb-galle', vehicle: 'car' });
    expect(hasTripDetails(p)).toBe(false);
  });

  it('leaves out what it cannot read instead of guessing', () => {
    const p = readPrefill('route=nowhere&vehicle=bus&date=2027-02-30&time=25:00&people=40&bags=-1&return=maybe', TODAY);
    expect(p).toEqual({});
  });

  it('drops a date before today and a return before the pickup', () => {
    expect(readPrefill('route=cmb-matara&date=2026-12-01', TODAY).date).toBeUndefined();
    const p = readPrefill('route=cmb-matara&date=2027-01-10&return=2027-01-05', TODAY);
    expect(p.date).toBe('2027-01-10');
    expect(p.returnTrip).toBeUndefined();
    expect(p.returnDate).toBeUndefined();
  });

  it('takes return=yes as a return trip with the date left open', () => {
    expect(readPrefill('route=cmb-ella&return=yes', TODAY)).toEqual({ route: 'cmb-ella', returnTrip: true });
  });

  it('never reads the traveller’s name, email or phone from a link', () => {
    const p = readPrefill('route=cmb-mirissa&name=Jan&email=jan%40example.com&whatsapp=%2B491234', TODAY);
    expect(p).toEqual({ route: 'cmb-mirissa' });
  });

  it('cleans and limits free text', () => {
    const p = readPrefill(`route=other&notes=${encodeURIComponent('line one\nline\ttwo   ' + 'x'.repeat(400))}&flight=${'A'.repeat(30)}`, TODAY);
    expect(p.notes!.startsWith('line one line two x')).toBe(true);
    expect(p.notes!.length).toBeLessThanOrEqual(300);
    expect(p.flight).toHaveLength(12);
  });
});

describe('bookingLink', () => {
  it('builds a link the form reads back', () => {
    const link = bookingLink({ route: 'cmb-mirissa', vehicle: 'car', date: '2027-01-04', time: '08:20', people: 2, dropoff: 'Hotel name, Mirissa' });
    expect(link).toMatch(/^https:\/\/www\.travilosrilanka\.com\/transfers\?route=cmb-mirissa&.*#book$/);
    const query = link.split('?')[1].split('#')[0];
    expect(readPrefill(query, TODAY)).toEqual({ route: 'cmb-mirissa', vehicle: 'car', date: '2027-01-04', time: '08:20', people: '2', dropoff: 'Hotel name, Mirissa' });
  });
});
