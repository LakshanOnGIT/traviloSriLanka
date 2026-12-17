// Guest reviews for the home page "What travellers say" section.
//
// Only real reviews go in `reviews`: copied word for word from Google or TripAdvisor (with the
// link), or sent to us by the guest with their permission to show it. Never invent, edit the
// meaning of, or pay for a review: fake reviews are illegal in the UK, EU and US and can get the
// Google Business Profile suspended. Until there are real ones, the section shows trust points
// and a "be one of our first reviewers" call instead.

export type Review = {
  name: string; // first name and initial, e.g. "Anna B."
  country: string;
  /** "YYYY-MM" of the trip. */
  travelled: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  source: 'google' | 'tripadvisor' | 'facebook' | 'direct';
  /** Link to the original review on Google, TripAdvisor or Facebook, if it is there. */
  url?: string;
};

export const reviews: Review[] = [];

/** Paste the "Ask for reviews" short link from Google Business Profile here (e.g. https://g.page/r/…/review). */
// Also behind the short address travilosrilanka.com/review (next.config.js): keep the two the same.
export const GOOGLE_REVIEW_URL = 'https://g.page/r/CZEu3axFbM4HECE/review';
/** TripAdvisor "write a review" link, once the listing exists. */
export const TRIPADVISOR_REVIEW_URL = '';
