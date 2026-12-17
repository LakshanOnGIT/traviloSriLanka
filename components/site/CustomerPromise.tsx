import { BadgeCheck, Clock, HeartHandshake, UserCheck } from 'lucide-react';
import { m } from '@/lib/i18n/mark';
import { getI18n } from '@/lib/i18n/server';

// The customer promise from the business plan; shown on /about and kept word for word in quotes.
export const PROMISE = [
  { icon: BadgeCheck, title: m('You see the price before you book'), text: m('In US dollars, with what is included. No surprises on the road.') },
  { icon: UserCheck, title: m('You know your driver'), text: m('Name, photo, car and number plate the day before.') },
  { icon: Clock, title: m('We reply within 3 hours'), text: m('7 am to 9 pm Sri Lanka time, on WhatsApp or email.') },
  { icon: HeartHandshake, title: m('If we let you down, we make it right'), text: m('A replacement driver, a refund or a free extra.') },
];

export default function CustomerPromise() {
  const { t } = getI18n();
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {PROMISE.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-3 rounded-2xl bg-white p-5 shadow-card ring-1 ring-sand-200">
          <Icon size={22} className="mt-0.5 shrink-0 text-lagoon-600" />
          <span>
            <span className="block font-semibold text-ink">{t(title)}</span>
            <span className="text-sm text-ink-soft">{t(text)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
