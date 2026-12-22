import { describe, expect, it } from 'vitest';
import { describeVisit } from './visit';

const SITE = 'https://www.travilosrilanka.com';

describe('describeVisit', () => {
  it('records the first page and the site that sent the visitor', () => {
    expect(describeVisit(`${SITE}/transfers`, 'https://www.google.com/')).toEqual({ landingPage: '/transfers', referrer: 'google.com' });
  });

  it('keeps campaign tags and drops everything else in the address', () => {
    const v = describeVisit(`${SITE}/transfers?pickup=Hotel+Rose&utm_source=google&utm_campaign=gbp&fbclid=abc`, '');
    expect(v).toEqual({ landingPage: '/transfers?utm_source=google&utm_campaign=gbp', referrer: '' });
  });

  it('records nothing when the page was opened from our own site', () => {
    expect(describeVisit(`${SITE}/transfers`, 'https://travilosrilanka.com/')).toEqual({ landingPage: '', referrer: '' });
  });
});
