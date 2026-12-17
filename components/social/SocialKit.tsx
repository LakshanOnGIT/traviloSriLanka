'use client';
import { useEffect, useState } from 'react';
import { Check, Copy, Download, Instagram } from 'lucide-react';
import { addDays, colomboToday, shortDate } from '@/lib/parties/schedule';
import { mondayOf, tonightCaption, weekCaption, weekLineup, weekRange } from '@/lib/social/week';

const SLIDES = ['Cover', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'How to book'];

/** Weekly Instagram kit: carousel slides, daily "Tonight" stories and ready captions. */
export default function SocialKit() {
  const [today, setToday] = useState<string | null>(null);
  const [monday, setMonday] = useState<string | null>(null);

  useEffect(() => {
    const t = colomboToday().date;
    setToday(t);
    setMonday(mondayOf(t));
  }, []);

  if (!monday || !today) return <p className="p-8 text-ink-soft">Loading…</p>;

  const days = weekLineup(monday);
  const weekUrl = (slide: number) => `/api/social/week?monday=${monday}&slide=${slide}`;
  const storyUrl = (date: string) => `/api/social/tonight?date=${date}`;

  return (
    <div className="min-h-screen bg-sand-100">
      <header className="bg-lagoon-900 px-4 py-10 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-saffron-300">
            <Instagram size={16} /> Team tool · not public
          </p>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Instagram kit: {weekRange(monday)}</h1>
          <p className="max-w-2xl text-lagoon-100/85">
            Made from the same party listings as the website, so posts always match. Update lib/parties/data.ts and redeploy, and the
            graphics update too. Unconfirmed nights are left out of posts.
          </p>
          <div className="flex flex-wrap gap-2">
            {[-1, 0, 1, 2].map((w) => {
              const m = addDays(mondayOf(today), w * 7);
              return (
                <button
                  key={w}
                  onClick={() => setMonday(m)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${m === monday ? 'bg-saffron-400 text-ink' : 'bg-white/10 hover:bg-white/20'}`}
                >
                  {w === 0 ? 'This week' : w === 1 ? 'Next week' : w === -1 ? 'Last week' : weekRange(m)}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-12 px-4 py-10 sm:px-6 lg:px-8">
        <section className="grid gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-ink">1. Monday carousel post (9 slides, 4:5)</h2>
            <p className="text-ink-soft">Download all 9, then in Instagram tap + → Post → select them in order.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {SLIDES.map((label, i) => (
              <figure key={label} className="grid gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={weekUrl(i)} alt={`${label} slide`} loading="lazy" className="aspect-[4/5] w-full rounded-xl bg-lagoon-900 object-cover shadow-card" />
                <figcaption className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-ink">
                    {i + 1}. {label}
                  </span>
                  <a href={weekUrl(i)} download={`travilo-week-${monday}-${i + 1}.png`} className="inline-flex items-center gap-1 font-semibold text-lagoon-700">
                    <Download size={14} /> PNG
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
          <Caption text={weekCaption(monday)} />
        </section>

        <section className="grid gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-ink">2. Daily &ldquo;Tonight&rdquo; story (9:16)</h2>
            <p className="text-ink-soft">
              Post each evening. In the story, add a Link sticker to travilosrilanka.com/beach-parties and mention the venues&rsquo; accounts.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {days.map((d) => (
              <figure key={d.date} className="grid gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={storyUrl(d.date)} alt={`Tonight story for ${d.dayName}`} loading="lazy" className="aspect-[9/16] w-full rounded-xl bg-lagoon-900 object-cover shadow-card" />
                <figcaption className="grid gap-1 text-sm">
                  <span className="font-semibold text-ink">
                    {shortDate(d.date)}
                    {d.date === today && <span className="ml-1.5 rounded-full bg-saffron-400 px-1.5 text-xs">Today</span>}
                  </span>
                  <span className="flex gap-3">
                    <a href={storyUrl(d.date)} download={`travilo-tonight-${d.date}.png`} className="inline-flex items-center gap-1 font-semibold text-lagoon-700">
                      <Download size={14} /> PNG
                    </a>
                    <CopyButton text={tonightCaption(d.date)} label="Text" />
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="grid gap-2 rounded-3xl bg-white p-6 text-sm text-ink-soft shadow-card ring-1 ring-sand-200">
          <h2 className="font-display text-lg font-extrabold text-ink">Before you post</h2>
          <ul className="grid list-disc gap-1 pl-5">
            <li>Check any night you&rsquo;re unsure of with the venue; nights change during the season.</li>
            <li>Tag the venues (handles are in the caption) and only use their flyers or videos with permission.</li>
            <li>Use music from Instagram&rsquo;s own library in Reels.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

function Caption({ text }: { text: string }) {
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-ink">Caption</span>
        <CopyButton text={text} label="Copy caption" />
      </div>
      <pre className="max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl bg-white p-4 font-sans text-sm text-ink shadow-card ring-1 ring-sand-200">{text}</pre>
    </div>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {
          // Clipboard blocked: the caption is still visible to select by hand.
        }
      }}
      className="inline-flex items-center gap-1 font-semibold text-lagoon-700"
    >
      {done ? <Check size={14} /> : <Copy size={14} />} {done ? 'Copied' : label}
    </button>
  );
}
