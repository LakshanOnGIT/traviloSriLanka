'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import { partyEvents } from '@/lib/parties/data';
import { colomboToday } from '@/lib/parties/schedule';

export const NYE_DATE = '2026-12-31';
export const nyeEvents = partyEvents.filter((e) => e.start === NYE_DATE);

/** New Year's Eve rides: shown on the parties page until the night itself, then it disappears. */
export default function NyeOffer({ onBook }: { onBook: (option: string) => void }) {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  useEffect(() => setShow(colomboToday().date <= NYE_DATE), []);
  if (!show || nyeEvents.length === 0) return null;

  return (
    <section id="nye" className="scroll-mt-32 bg-gradient-to-br from-coral-600 to-saffron-500 px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.6fr] lg:items-center">
        <div className="grid gap-3">
          <span className="flex w-fit items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">
            <Sparkles size={14} /> {t('New Year’s Eve 2026')}
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{t('A safe ride there and back on the biggest night')}</h2>
          <p className="text-white/90">
            {t(
              'Tuk-tuks and taxis are scarce and expensive after midnight on 31 December. Book your driver now: pickup at your hotel, waiting or a set return time, and home safely. We confirm the price on WhatsApp within 3 hours.',
            )}
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {nyeEvents.map((e) => (
            <li key={e.id}>
              <button
                onClick={() => {
                  trackEvent('click', { event_category: 'parties', event_label: `nye_${e.id}` });
                  onBook(`e:${e.id}`);
                }}
                className="flex w-full items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-left text-ink shadow-lift transition-transform hover:-translate-y-0.5"
              >
                <span>
                  <span className="block font-semibold">{t(e.name)}</span>
                  <span className="text-sm text-ink-soft">
                    {t(e.venue)}, {t(e.place)}
                    {e.price && e.price !== 'Not announced yet' ? ` · ${t(e.price)}` : ''}
                  </span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-coral-600" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
