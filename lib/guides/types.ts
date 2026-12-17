// Travel guide content: destination pages, the month-by-month planner and the travel FAQ.
// Written for travellers first; every fact should be one a local guide would stand behind.

export type Faq = { q: string; a: string };

export type DestinationSlug =
  | 'sigiriya'
  | 'kandy'
  | 'ella'
  | 'nuwara-eliya'
  | 'yala'
  | 'mirissa'
  | 'galle'
  | 'colombo'
  | 'anuradhapura'
  | 'polonnaruwa'
  | 'trincomalee'
  | 'arugam-bay'
  | 'udawalawe'
  | 'bentota';

export type Destination = {
  slug: DestinationSlug;
  name: string;
  /** Short label for cards, e.g. "Cultural Triangle". */
  region: string;
  /** Search-style title for the page, under 60 characters, e.g. "Sigiriya Travel Guide: Lion Rock, Tickets & Tips". */
  seoTitle: string;
  /** Meta description, 140–160 characters, plain and specific. */
  seoDescription: string;
  /** One sentence shown on cards. */
  tagline: string;
  /** Two or three short paragraphs: what it is and why go. */
  intro: string[];
  /** 5–8 things to do, each with a one or two sentence description. */
  thingsToDo: { name: string; detail: string }[];
  /** Best months and why, in one or two sentences. */
  bestTime: string;
  /** e.g. "2 nights" or "1 to 2 days". */
  howLong: string;
  /** Approximate road times, always worded "about ...". */
  gettingThere: { from: string; time: string; note?: string }[];
  /** Practical tips, 3–5. */
  tips: string[];
  /** 4–6 questions travellers actually search for, with direct answers in 1–3 sentences. */
  faqs: Faq[];
  nearby: DestinationSlug[];
  /** Image already in /public/images. */
  image: string;
  imageAlt: string;
};

export type MonthGuide = {
  /** 1–12 */
  month: number;
  /** "january" — used in the URL. */
  slug: string;
  name: string;
  /** Search title, starting with what people type ("Sri Lanka Weather in May"), at most 55 characters. Facts only from `weather`. */
  seoTitle: string;
  /** One-line verdict, e.g. "Peak season on the south and west coasts". */
  verdict: string;
  /** Short weather notes per region. */
  weather: { region: 'West & south coast' | 'Hill country' | 'East coast' | 'North & Cultural Triangle'; rating: 'great' | 'good' | 'mixed' | 'poor'; note: string }[];
  /** Where to go this month (destination slugs), best first. */
  goTo: DestinationSlug[];
  /** Festivals and seasonal events that recur in this month. Only well-established ones. */
  happenings: { name: string; detail: string }[];
  /** Two or three short paragraphs. */
  summary: string[];
  tips: string[];
  faqs: Faq[];
};
