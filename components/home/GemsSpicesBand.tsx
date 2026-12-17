'use client';
import Link from 'next/link';
import { ArrowRight, Gem, HeartHandshake, Leaf, Microscope } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';

// Home band for the gems & spices guide (/gems-and-spices, English only; href() keeps it so).
const TRIPS = [
  { id: 'gem-mine', icon: Gem, title: m('Ratnapura gem mine day'), note: m('A working pit, washing and cutting') },
  { id: 'cinnamon', icon: Leaf, title: m('Cinnamon peeling near Mirissa'), note: m('1 to 2 hours on the south coast') },
  { id: 'gem-testing', icon: Microscope, title: m('Gem testing before you fly'), note: m('At the government NGJA lab, Colombo') },
];

export default function GemsSpicesBand() {
  const { t, href } = useI18n();
  return (
    <section className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-lagoon-700 to-lagoon-900 p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr]">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-saffron-400/20 blur-3xl" />
        <div className="relative grid gap-4">
          <span className="w-fit rounded-full bg-saffron-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">{t('New · gems & spices')}</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t('Gem mines, cinnamon and spice gardens, without the hard sell')}
          </h2>
          <p className="max-w-xl text-lg text-lagoon-100/85">
            {t('Watch sapphires come out of a Ratnapura mine and cinnamon peeled by hand on the south coast. We take no commission from any shop, so you buy only what you want.')}
          </p>
          <Link
            href={href('/gems-and-spices')}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-lagoon-800 transition-colors hover:bg-saffron-100"
            onClick={() => trackEvent('click', { event_category: 'gems_band', event_label: 'open_guide' })}
          >
            {t('Gems & spices guide')} <ArrowRight size={18} />
          </Link>
        </div>

        <div className="relative grid gap-3 rounded-3xl bg-white p-6 shadow-lift">
          {TRIPS.map(({ id, icon: Icon, title, note }) => (
            <Link
              key={id}
              href={`${href('/gems-and-spices')}#${id}`}
              className="group flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-sand-100"
              onClick={() => trackEvent('click', { event_category: 'gems_band', event_label: id })}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lagoon-50 text-lagoon-700">
                <Icon size={21} />
              </span>
              <span className="leading-tight">
                <span className="block font-bold text-ink group-hover:text-lagoon-700">{t(title)}</span>
                <span className="text-sm text-ink-soft">{t(note)}</span>
              </span>
            </Link>
          ))}
          <p className="mt-1 flex items-center gap-2 rounded-2xl bg-saffron-50 px-4 py-3 text-sm font-semibold text-saffron-800">
            <HeartHandshake size={18} className="shrink-0" /> {t('No commission from any dealer, jeweller or spice garden')}
          </p>
        </div>
      </div>
    </section>
  );
}
