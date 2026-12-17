import { ChevronDown } from 'lucide-react';

/**
 * Questions and answers as native <details> elements: readable without JavaScript, so search
 * engines and AI crawlers see every answer in the page HTML.
 */
export default function FaqList({ faqs, dark = false }: { faqs: { q: string; a: string }[]; dark?: boolean }) {
  return (
    <div className="grid gap-3">
      {faqs.map((f, i) => (
        <details
          key={f.q}
          open={i === 0}
          className={`group rounded-2xl p-5 ${dark ? 'bg-white/5 ring-1 ring-white/10' : 'bg-white shadow-card ring-1 ring-sand-200'}`}
        >
          <summary className={`flex cursor-pointer list-none items-start justify-between gap-4 font-semibold ${dark ? 'text-white' : 'text-ink'}`}>
            <h3 className="text-base leading-snug">{f.q}</h3>
            <ChevronDown size={20} className="mt-0.5 shrink-0 text-saffron-500 transition-transform group-open:rotate-180" />
          </summary>
          <p className={`mt-3 leading-relaxed ${dark ? 'text-lagoon-100/80' : 'text-ink-soft'}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
