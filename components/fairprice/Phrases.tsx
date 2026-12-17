'use client';
import { useState } from 'react';
import type { Phrase } from '@/lib/fairprice/types';
import { useI18n } from '@/lib/i18n/client';
import type { ShownPhrase } from './ShowToDriver';

// The Sinhala and Tamil phrases and their pronunciation stay as written; only the meaning
// (Phrase.english, marked in lib/fairprice/content.ts) is shown in the visitor's language.
export default function Phrases({ phrases, onShow }: { phrases: Phrase[]; onShow: (p: ShownPhrase) => void }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState<number | null>(null);

  const copy = async (p: Phrase) => {
    try {
      await navigator.clipboard.writeText(p.sinhala);
      setCopied(p.id);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      /* clipboard blocked: the text is still selectable on screen */
    }
  };

  return (
    <div className="grid gap-5">
      <p className="text-gray-600 max-w-2xl">
        {t('Show these to a driver or shopkeeper. Sinhala is spoken across most of the island. Tamil is common in the north, the east and the hill country.')}
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {phrases.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl border border-sand-200 p-5 grid gap-3">
            <h3 className="font-bold text-lagoon-700">{t(p.english)}</h3>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-0.5 items-baseline">
              <dt className="text-[11px] font-semibold tracking-wider text-gray-400">SI</dt>
              <dd className="font-sinhala text-lg text-ink">{p.sinhala}</dd>
              {p.sinhala_latin && <dd className="col-start-2 text-sm italic text-gray-500">{p.sinhala_latin}</dd>}
              <dt className="text-[11px] font-semibold tracking-wider text-gray-400 mt-2">TA</dt>
              <dd className="font-tamil text-lg text-ink mt-2">{p.tamil}</dd>
              {p.tamil_latin && <dd className="col-start-2 text-sm italic text-gray-500">{p.tamil_latin}</dd>}
            </dl>
            <div className="flex flex-wrap gap-2">
              <button
                className="px-4 py-2 rounded-lg bg-lagoon-700 text-white text-sm font-semibold hover:bg-lagoon-600"
                onClick={() => onShow({ sinhala: p.sinhala, tamil: p.tamil, english: t(p.english) })}
              >
                {t('Show to driver')}
              </button>
              <button
                className="px-4 py-2 rounded-lg border border-sand-200 text-lagoon-700 text-sm font-semibold hover:border-saffron-400"
                onClick={() => copy(p)}
              >
                {copied === p.id ? t('Copied') : t('Copy Sinhala')}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
