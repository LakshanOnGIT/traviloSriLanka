'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Gem, PartyPopper } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';

const PROMISES = [m('Fixed prices before you book'), m('Your driver named the day before'), m('Replies within 3 hours')];

export default function Hero() {
  const { t, rich, href } = useI18n();
  return (
    <section className="relative overflow-hidden bg-lagoon-900">
      {/* Soft light behind the photos */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-lagoon-500/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 left-1/3 h-[420px] w-[420px] rounded-full bg-saffron-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid gap-7">
          <span className="w-fit rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-lagoon-100">
            {t('Private tours · Airport transfers · Beach parties')}
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {rich('See the real Sri Lanka, with a <hl>local</hl> by your side', {
              hl: (c) => <span className="text-saffron-400">{c}</span>,
            })}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-lagoon-100/85">
            {t('Ancient rock fortresses, misty tea hills, leopards and quiet beaches. We plan the route, drive you there and stay on WhatsApp the whole way.')}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-saffron-400 px-7 py-3.5 font-bold text-ink shadow-lg shadow-saffron-500/20 transition-colors hover:bg-saffron-300"
              onClick={() => trackEvent('click', { event_category: 'hero', event_label: 'plan_my_trip' })}
            >
              {t('Plan my trip')} <ArrowRight size={18} />
            </Link>
            <Link
              href="#tours"
              className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
              onClick={() => trackEvent('click', { event_category: 'hero', event_label: 'explore_tours' })}
            >
              {t('Browse tours')}
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-lagoon-100/85">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <BadgeCheck size={16} className="text-saffron-400" /> {t(p)}
              </li>
            ))}
          </ul>
        </div>

        {/* Photo collage */}
        <div className="relative">
          <div className="grid grid-cols-[1.25fr_1fr] gap-4">
            <div className="relative row-span-2 aspect-[4/5] overflow-hidden rounded-3xl shadow-lift sm:aspect-auto sm:min-h-[460px]">
              <Image src="/images/hero-sigiriya.jpeg" alt={t('Elephants grazing below Sigiriya Rock')} fill priority sizes="(min-width: 1024px) 30vw, 55vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-lift">
              <Image src="/images/hero-beach.jpeg" alt={t('Beach on the south coast')} fill sizes="(min-width: 1024px) 22vw, 40vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-lift">
              <Image src="/images/hero-tea.jpeg" alt={t('Tea plantation in the hill country')} fill sizes="(min-width: 1024px) 22vw, 40vw" className="object-cover object-center" />
            </div>
          </div>

          <Link
            href={href('/beach-parties')}
            className="absolute -top-5 right-4 flex items-center gap-3 rounded-2xl bg-lagoon-950/90 p-3 pr-5 text-white shadow-lift ring-1 ring-white/15 backdrop-blur transition-transform hover:-translate-y-0.5 sm:right-[-1rem]"
            onClick={() => trackEvent('click', { event_category: 'hero', event_label: 'parties_card' })}
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-coral-500 text-white">
              <PartyPopper size={22} />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold">{t('Beach party tonight?')}</span>
              <span className="block text-xs text-lagoon-100/80">{t('Mirissa & south coast line-up')}</span>
            </span>
          </Link>

          <Link
            href={href('/gems-and-spices')}
            className="absolute -bottom-6 left-4 flex max-w-[16rem] items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 shadow-lift transition-transform hover:-translate-y-0.5 sm:left-[-1.5rem]"
            onClick={() => trackEvent('click', { event_category: 'hero', event_label: 'gems_card' })}
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-saffron-100 text-saffron-700">
              <Gem size={22} />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold text-ink">{t('Gems & spices')}</span>
              <span className="block text-xs text-ink-soft">{t('Mines, cinnamon, no commission')}</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
