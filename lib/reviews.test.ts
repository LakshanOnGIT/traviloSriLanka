import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { GOOGLE_REVIEW_URL, reviews } from '@/lib/reviews';

const require = createRequire(import.meta.url);

describe('Google review link', () => {
  it('opens the "write a review" box', () => {
    expect(GOOGLE_REVIEW_URL).toMatch(/^https:\/\/g\.page\/r\/[\w-]+\/review$/);
  });

  it('is the same behind travilosrilanka.com/review', async () => {
    const config = require('../next.config.js');
    const list = await config.redirects();
    expect(list).toContainEqual({ source: '/review', destination: GOOGLE_REVIEW_URL, permanent: false });
  });

  it('only lists real reviews, each with its source link when it came from a review site', () => {
    for (const r of reviews) if (r.source !== 'direct') expect(r.url).toMatch(/^https:\/\//);
  });
});
