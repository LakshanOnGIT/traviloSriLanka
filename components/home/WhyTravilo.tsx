'use client';
import { Car, HeartHandshake, MessageCircle, Wallet } from 'lucide-react';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';

const points = [
  { icon: Car, title: m('Your own car and driver'), text: m('Our own and family-run cars plus vetted local drivers. Stop where you like, and no shop stops you didn’t ask for.') },
  { icon: HeartHandshake, title: m('Local experts'), text: m('A Sri Lankan team that knows the back roads, the quiet beaches and the best curry.') },
  { icon: MessageCircle, title: m('Real replies on WhatsApp'), text: m('A real person replies within 3 hours, 7 am to 9 pm, before and during your trip.') },
  { icon: Wallet, title: m('Upfront quotes'), text: m('You see the full price before you book, so there are no surprises on the road.') },
];

export default function WhyTravilo() {
  const { t } = useI18n();
  return (
    <section id="about" className="scroll-mt-20 border-b border-sand-300/60 bg-sand-50">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-14 pt-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {points.map(({ icon: Icon, title, text }) => (
          <div key={title} className="grid content-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lagoon-50 text-lagoon-600 ring-1 ring-lagoon-100">
              <Icon size={22} />
            </span>
            <div>
              <h3 className="font-display font-bold text-ink">{t(title)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t(text)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
