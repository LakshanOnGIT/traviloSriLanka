'use client';
import { AlertTriangle, Moon, Phone, ShieldCheck } from 'lucide-react';
import { useI18n } from '@/lib/i18n/client';
import { dryDays, emergencyNumbers, lastReviewed, safetyTips } from '@/lib/parties/data';
import { shortDate } from '@/lib/parties/schedule';
import SectionHeading from '@/components/home/SectionHeading';

const monthYear = (d: string, intl: string) =>
  new Intl.DateTimeFormat(intl, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`));

/** Poya days, safety and emergency numbers, plus how fresh the listings are. */
export default function GoodToKnow({ today }: { today: string }) {
  const { t, intl } = useI18n();
  // Madin Poya 2027 is listed on two days while calendars disagree; show it once.
  const coming = dryDays
    .filter((d) => d.date >= today)
    .filter((d, i, all) => i === 0 || all[i - 1].name !== d.name)
    .slice(0, 6);

  return (
    <section id="good-to-know" className="scroll-mt-32 bg-sand-100 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10">
        <SectionHeading eyebrow={t('Good to know')} title={t('Party smart in Sri Lanka')} intro={t('A few local rules and tips that keep a great night great.')} />

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="grid content-start gap-4 rounded-3xl bg-lagoon-900 p-6 text-white shadow-lift">
            <p className="flex items-center gap-2 font-display text-xl font-extrabold">
              <Moon size={22} className="text-saffron-300" /> {t('Dry days: no alcohol')}
            </p>
            <p className="text-lagoon-100/85">
              {t(
                'Every full moon is a Buddhist holiday (Poya), and Christmas Day is a dry day too. Bars and shops may not sell alcohol, so most parties skip the night. Plan your big night around these dates:',
              )}
            </p>
            {coming.length > 0 ? (
              <ul className="grid gap-2">
                {coming.map((d) => (
                  <li key={d.date} className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-3 py-2 text-sm">
                    <span className="font-semibold">
                      {shortDate(d.date, intl)} {d.date.slice(0, 4)}
                    </span>
                    <span className="text-lagoon-100/75">{t(d.name)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-lagoon-100/70">{t('Ask us for the next Poya dates.')}</p>
            )}
          </div>

          <div className="grid content-start gap-4 rounded-3xl bg-white p-6 shadow-lift lg:col-span-2">
            <p className="flex items-center gap-2 font-display text-xl font-extrabold text-ink">
              <ShieldCheck size={22} className="text-lagoon-600" /> {t('Stay safe')}
            </p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {safetyTips.map((tip) => (
                <li key={tip.title} className="grid gap-1">
                  <span className="font-semibold text-ink">{t(tip.title)}</span>
                  <span className="text-sm leading-relaxed text-ink-soft">{t(tip.body)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
          <div className="grid content-start gap-3 rounded-3xl bg-white p-6 shadow-lift">
            <p className="flex items-center gap-2 font-display text-xl font-extrabold text-ink">
              <Phone size={22} className="text-coral-600" /> {t('If you need help')}
            </p>
            <ul className="grid gap-2">
              {emergencyNumbers.map((n) => (
                <li key={n.number} className="flex items-center justify-between gap-3 rounded-xl bg-sand-100 px-4 py-2.5">
                  <span className="text-ink-soft">{t(n.label)}</span>
                  <a href={`tel:${n.number}`} className="font-display text-lg font-extrabold text-lagoon-700">
                    {n.number}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4 rounded-3xl bg-saffron-50 p-6 ring-1 ring-saffron-200">
            <AlertTriangle size={24} className="mt-0.5 shrink-0 text-saffron-600" />
            <div className="grid gap-2 text-sm leading-relaxed text-ink-soft">
              <p className="font-semibold text-ink">{t('Party nights change often')}</p>
              <p>
                {t(
                  'We check every listing by hand (last full check: {date}), but venues can move a night, cancel for weather or close for the low season. Each card shows when it was last confirmed. Message us before you go and we’ll tell you what’s really on.',
                  { date: monthYear(lastReviewed, intl) },
                )}
              </p>
              <p>
                {t(
                  'Travilo is not the organiser of these parties. Venue and event names belong to their owners, and tickets for ticketed events are sold by the organiser.',
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
