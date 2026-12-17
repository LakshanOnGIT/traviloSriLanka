'use client';
import { useEffect, useRef } from 'react';
import { useI18n } from '@/lib/i18n/client';

/**
 * sinhala and tamil are for the driver and stay as written; english is the meaning for the
 * visitor and arrives already translated into their language.
 */
export type ShownPhrase = { sinhala: string; tamil: string; english: string };

/** Full-screen phrase in large type, for showing a phone to a driver or shopkeeper. */
export default function ShowToDriver({ phrase, onClose }: { phrase: ShownPhrase | null; onClose: () => void }) {
  const { t } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!phrase) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [phrase, onClose]);

  if (!phrase) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('Phrase to show the driver')}
      className="fixed inset-0 z-[60] bg-sand-100 flex items-center justify-center p-6 text-center"
    >
      <div className="grid gap-6 max-w-2xl">
        <p className="font-sinhala text-4xl sm:text-6xl leading-snug text-lagoon-900">{phrase.sinhala}</p>
        <p className="font-tamil text-3xl sm:text-5xl leading-snug text-lagoon-700">{phrase.tamil}</p>
        <p className="text-gray-500">{phrase.english}</p>
        <div>
          <button
            ref={closeRef}
            onClick={onClose}
            className="px-6 py-3 rounded-lg bg-lagoon-700 text-white font-semibold hover:bg-lagoon-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron-400"
          >
            {t('Close')}
          </button>
        </div>
      </div>
    </div>
  );
}
