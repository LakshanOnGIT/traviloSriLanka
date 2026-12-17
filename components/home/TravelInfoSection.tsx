'use client';
import Link from 'next/link';
import { ArrowRight, Compass, HeartHandshake, Sun } from 'lucide-react';
import { useI18n } from '@/lib/i18n/client';
import SectionHeading from './SectionHeading';
import { travelInfo } from './data';

const ICONS = [HeartHandshake, Sun, Compass];

export default function TravelInfoSection() {
  const { t, href } = useI18n();
  return (
    <section className="bg-sand-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t('Before you go')} title={t('Good to know')} intro={t('The essentials for your first trip to Sri Lanka.')} />
        <div className="grid gap-6 md:grid-cols-3">
          {travelInfo.map((info, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article key={info.name} className="flex flex-col gap-5 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-saffron-100 text-saffron-700">
                    <Icon size={22} />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-saffron-600">{t(info.category)}</p>
                    <h3 className="font-display text-xl font-bold text-ink">{t(info.name)}</h3>
                  </div>
                </div>
                <p className="leading-relaxed text-ink-soft">{t(info.description)}</p>
                <dl className="mt-auto grid grid-cols-2 gap-x-4 gap-y-3 border-t border-sand-200 pt-5 text-sm">
                  {info.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs text-ink-faint">{t(k)}</dt>
                      <dd className="font-semibold text-ink">{t(v)}</dd>
                    </div>
                  ))}
                </dl>
                {info.link && (
                  <Link href={href(info.link.href)} className="inline-flex items-center gap-1 font-semibold text-lagoon-600 hover:text-lagoon-800">
                    {t(info.link.label)} <ArrowRight size={16} />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
