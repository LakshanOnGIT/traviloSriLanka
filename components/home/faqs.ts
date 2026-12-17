// Home page questions. Shown in FaqSection and sent to search engines as FAQPage data,
// so every answer must stay true to how Travilo actually works.
// Marked with m() for translation; show them through translatedFaqs(t).
import { BUSINESS } from '@/lib/site';
import { m } from '@/lib/i18n/mark';
import type { I18n } from '@/lib/i18n/translate';

export const homeFaqs = [
  {
    q: m('How does a private tour of Sri Lanka with Travilo work?'),
    a: m('You get your own air-conditioned car and an English-speaking driver for the whole trip. We plan the route with you before you arrive, book the stops you want, and you can change plans along the way.'),
  },
  {
    q: m('Can you pick me up from Colombo airport?'),
    a: m('Yes. We meet you at Colombo airport (Bandaranaike International, BIA) at any hour and drive you to your first stop, whether that is Negombo, Colombo, Kandy, Sigiriya, Ella or the south coast.'),
  },
  {
    q: m('How much does a 7-day private tour of Sri Lanka cost?'),
    a: m('Your own van and driver costs USD 120 a day, so a 7-day tour starts from USD 840 for up to 6 people. Hotels and entry tickets are extra and depend on your choices. Send us your plan and we reply with a free written quote within 3 hours, before you book anything.'),
  },
  {
    q: m('Can I change the itinerary?'),
    a: m('Yes. Every tour is private, so you can add a beach day, swap a hotel, skip a stop or slow the pace. Tell us what you like and we build the route around it.'),
  },
  {
    q: m('Which vehicle do I need?'),
    a: m('A city car suits 2 people, a sedan 3, a compact SUV 4 with extra luggage, a family van up to 6, and a mini coach 10 to 12. For Yala and Udawalawe safaris we arrange a safari jeep for 3 to 5 people.'),
  },
  {
    q: m('Do you arrange beach party nights on the south coast?'),
    a: m('Yes. Pick a party night in Mirissa, Weligama, Madiha or nearby on our beach parties page, and we arrange your entry or tickets where possible and a driver there and back.'),
  },
  {
    q: m('How do I contact Travilo?'),
    a: m('Message us on WhatsApp at {phone}, email {email}, or send the quote form. We reply within 3 hours.'),
  },
];

/** The home FAQs in the page's language, with the phone number and email filled in. */
export const translatedFaqs = (t: I18n['t']) =>
  homeFaqs.map((f) => ({ q: t(f.q), a: t(f.a, { phone: BUSINESS.phone, email: BUSINESS.email }) }));
