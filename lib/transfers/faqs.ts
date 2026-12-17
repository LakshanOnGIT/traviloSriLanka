// Transfer questions for /transfers (shown on the page and sent as FAQPage data).
// Keep them in line with the terms (/terms) and the customer promise.
// Marked with m(); the page translates them with t() before showing them or adding them to FAQPage data.
import { m } from '@/lib/i18n/mark';

export const transferFaqs = [
  {
    q: m('Is the price per person or per vehicle?'),
    a: m('Per vehicle, one way, and all-inclusive: fuel, highway tolls, parking and the driver. A car takes up to 3 people with 2 large bags; a van up to 6 people with 6 large bags.'),
  },
  {
    q: m('How do I find my driver at Colombo airport?'),
    a: m("The day before, we send you the driver's name, photo, car and number plate on WhatsApp. On arrival the driver waits in the arrivals hall with a sign showing your name."),
  },
  {
    q: m('What happens if my flight is delayed?'),
    a: m('We track your flight and the driver waits. The first 60 minutes after landing are free; if a long delay needs more waiting, we tell you the charge before it applies.'),
  },
  {
    q: m('Can we stop on the way?'),
    a: m("Yes: a meal, a beach or a quick photo stop is fine. We never stop at gem, spice or souvenir shops you didn't ask for."),
  },
  {
    q: m('How do I pay?'),
    a: m('Pay the driver at the end of the trip, in Sri Lankan rupees or US dollars. You pay the price on this page; there are no extra charges on the road.'),
  },
  {
    q: m('Can I cancel?'),
    a: m('Yes, free of charge up to 48 hours before pickup. Please let us know as early as you can; if we ever have to cancel, we find you a replacement or tell you straight away.'),
  },
  {
    q: m('Is it more expensive at night?'),
    a: m('No. Airport pickups cost the same at any hour, including early-morning and late-night flights.'),
  },
];
