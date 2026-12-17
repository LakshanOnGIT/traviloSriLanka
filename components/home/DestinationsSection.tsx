'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Landmark, Leaf, Mountain, Train, Waves } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import SectionHeading from './SectionHeading';
import { destinations, type DestinationIcon } from './data';

// Crawlable links from the home page to the full destination guides.
const GUIDE_LINKS: [string, string][] = [
  ['sigiriya', m('Sigiriya')],
  ['kandy', m('Kandy')],
  ['ella', m('Ella')],
  ['nuwara-eliya', m('Nuwara Eliya')],
  ['yala', m('Yala')],
  ['mirissa', m('Mirissa')],
  ['galle', m('Galle')],
];

const ICONS: Record<DestinationIcon, typeof Landmark> = {
  landmark: Landmark,
  mountain: Mountain,
  waves: Waves,
  leaf: Leaf,
  train: Train,
};

export default function DestinationsSection({ onPlan }: { onPlan: (interest: string) => void }) {
  const { t, plural, href } = useI18n();
  return (
    <section id="destinations" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('Where to go')}
          title={t('One island, five very different trips')}
          intro={t('Culture in the north, tea in the hills, wildlife in the south east and beaches all round. Most travellers mix three or four.')}
        />
        <div className="grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((d, i) => {
            const Icon = ICONS[d.icon];
            return (
              <button
                key={d.id}
                className={`group relative overflow-hidden rounded-3xl text-left shadow-card focus-visible:outline focus-visible:outline-4 focus-visible:outline-saffron-400 ${
                  i === 0 ? 'sm:col-span-2 lg:row-span-2' : ''
                }`}
                onClick={() => {
                  trackEvent('click', { event_category: 'destination', event_label: 'plan_trip', dest_id: d.id, dest_name: d.name });
                  // English on purpose: the interest is sent to our team.
                  onPlan(d.name);
                }}
              >
                <Image
                  src={d.image}
                  alt={t(d.name)}
                  fill
                  sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-lagoon-950/90 via-lagoon-950/30 to-transparent" />
                <div className="absolute left-4 top-4 flex gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink">
                    <Icon size={13} className="text-lagoon-600" /> {t(d.category)}
                  </span>
                  {d.popular && <span className="rounded-full bg-saffron-400 px-2.5 py-1 text-xs font-bold text-ink">{t('Popular')}</span>}
                </div>
                <div className="absolute inset-x-0 bottom-0 grid gap-1.5 p-5">
                  <h3 className={`font-display font-bold text-white ${i === 0 ? 'text-2xl sm:text-3xl' : 'text-lg'}`}>{t(d.name)}</h3>
                  {i === 0 && <p className="max-w-md text-sm text-lagoon-50/85">{t(d.description)}</p>}
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-saffron-300">
                    {plural(Number(d.avgStay), 'Plan a trip · {n} night', 'Plan a trip · {n} nights')} <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        <nav aria-label={t('Destination guides')} className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span className="font-semibold text-ink">{t('Destination guides:')}</span>
          {GUIDE_LINKS.map(([slug, name]) => (
            <Link key={slug} href={href(`/destinations/${slug}`)} className="font-semibold text-lagoon-700 underline decoration-saffron-400 underline-offset-2 hover:text-lagoon-600">
              {t(name)}
            </Link>
          ))}
          <Link href={href('/destinations')} className="inline-flex items-center gap-1 font-bold text-lagoon-700 hover:text-lagoon-600">
            {t('All destinations')} <ArrowRight size={15} />
          </Link>
        </nav>
      </div>
    </section>
  );
}
