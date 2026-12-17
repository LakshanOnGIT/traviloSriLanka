'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Moon } from 'lucide-react';
import { useI18n } from '@/lib/i18n/client';
import { dryDays, poyaDays } from '@/lib/parties/data';
import { colomboToday, nextDates, shortDate } from '@/lib/parties/schedule';
import type { Weekday } from '@/lib/parties/types';

/** The next nights a party runs, worked out in Sri Lanka time in the visitor's browser. */
export default function NextNights({ partyId, days }: { partyId: string; days: Weekday[] }) {
  const { t, href, intl } = useI18n();
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(colomboToday().date), []);

  if (!today) return <p className="text-sm text-ink-faint">{t('Working out the next dates…')}</p>;

  const dates = nextDates({ days }, today, poyaDays, 6);
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {dates.map((d) => {
        const dry = dryDays.find((x) => x.date === d.date);
        return (
          <li key={d.date}>
            {dry ? (
              <span className="flex items-center justify-between gap-3 rounded-xl bg-sand-100 px-4 py-2.5 text-sm text-ink-faint">
                <span className="font-semibold line-through">{shortDate(d.date, intl)}</span>
                <span className="flex items-center gap-1.5">
                  <Moon size={14} /> {t('{name}: usually off', { name: t(dry.name) })}
                </span>
              </span>
            ) : (
              <Link
                href={href(`/beach-parties?party=${partyId}&date=${d.date}#book`)}
                className="flex items-center justify-between gap-3 rounded-xl bg-lagoon-50 px-4 py-2.5 text-sm transition-colors hover:bg-lagoon-100"
              >
                <span className="font-semibold text-ink">
                  {shortDate(d.date, intl)}
                  {d.date === today && <span className="ml-2 rounded-full bg-saffron-400 px-2 py-0.5 text-xs font-bold text-ink">{t('Tonight')}</span>}
                </span>
                <span className="font-semibold text-lagoon-700">{t('Book →')}</span>
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
