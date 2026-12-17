'use client';
import { BadgeCheck, Car, Clock, ExternalLink, MessageCircle, Quote, ShieldCheck, Star } from 'lucide-react';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import { GOOGLE_REVIEW_URL, TRIPADVISOR_REVIEW_URL, reviews as realReviews, type Review } from '@/lib/reviews';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import SectionHeading from './SectionHeading';

// Design preview only (its text stays English, it is never on the live site): shown when the site runs with `npm run dev`, never in the production
// build (Next replaces NODE_ENV at build time and the branch below is removed).
const PREVIEW = process.env.NODE_ENV === 'development' && realReviews.length === 0;
const exampleReviews: Review[] = PREVIEW
  ? [
      { name: 'Example A.', country: 'United Kingdom', travelled: '2026-02', rating: 5, source: 'google', url: '#', text: 'Example review text. A real guest’s words go here, copied from Google with a link back to the original.' },
      { name: 'Example B.', country: 'Germany', travelled: '2026-03', rating: 5, source: 'tripadvisor', url: '#', text: 'Example review text. Longer reviews wrap onto several lines, and the cards in a row stay the same height so the section looks tidy however long each review is.' },
      { name: 'Example C.', country: 'Australia', travelled: '2026-01', rating: 4, source: 'facebook', url: '#', text: 'Example review text from a Facebook recommendation, quoted word for word with a link to the original post.' },
    ]
  : [];

const trustPoints = [
  { icon: Car, title: m('Your own car and driver'), body: m('Private, air-conditioned, English-speaking.') },
  { icon: Clock, title: m('Fast replies'), body: m('On WhatsApp, within 3 hours.') },
  { icon: ShieldCheck, title: m('Free quote'), body: m('Nothing to pay until you agree the plan and price.') },
  { icon: BadgeCheck, title: m('Fair prices'), body: m('We publish what things should cost, free for everyone.') },
];

// label: what the source icon means; site: the "Read on …" name (brand names stay as they are).
const SOURCE: Record<Review['source'], { label: string; site: string; mark: React.ReactNode }> = {
  google: { label: m('Google review'), site: 'Google', mark: <GoogleMark /> },
  tripadvisor: { label: m('Tripadvisor review'), site: 'Tripadvisor', mark: <span className="grid h-5 w-5 place-items-center rounded-full bg-[#34E0A1] text-[10px] font-black text-black">T</span> },
  facebook: { label: m('Facebook review'), site: 'Facebook', mark: <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1877F2] text-[11px] font-black text-white">f</span> },
  direct: { label: m('Sent to us'), site: m('Sent to us'), mark: <MessageCircle size={16} className="text-[#25D366]" /> },
};

// Soft, brand-friendly avatar colours, picked from the name so a guest always gets the same one.
const AVATAR = ['bg-lagoon-600', 'bg-coral-500', 'bg-saffron-500', 'bg-lagoon-800', 'bg-coral-600'];
const avatarColour = (name: string) => AVATAR[name.split('').reduce((n, c) => n + c.charCodeAt(0), 0) % AVATAR.length];

const monthLabel = (ym: string, intl: string) => {
  const [y, mo] = ym.split('-').map(Number);
  return new Intl.DateTimeFormat(intl, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, mo - 1, 1)));
};

export default function ReviewsSection() {
  const { t, plural } = useI18n();
  const list = realReviews.length > 0 ? realReviews : exampleReviews;
  const average = list.length ? list.reduce((s, r) => s + r.rating, 0) / list.length : 0;
  // English on purpose: the visitor sends this message to our team.
  const shareText = encodeURIComponent('Hi Travilo, here is my review of our trip: ');

  return (
    <section id="reviews" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={t('Reviews')}
            title={t('What travellers say')}
            intro={
              realReviews.length > 0
                ? t('Real words from guests who travelled with us.')
                : t('We are a young local company collecting our first reviews. Travelled with us? Your review helps the next traveller decide.')
            }
          />
          {list.length > 0 && (
            <div className="flex items-center gap-4 rounded-2xl bg-sand-50 px-5 py-4 ring-1 ring-sand-200">
              <span className="font-display text-4xl font-extrabold text-ink">{average.toFixed(1)}</span>
              <span>
                <Stars rating={Math.round(average)} size={18} />
                <span className="mt-1 block text-sm text-ink-soft">
                  {plural(list.length, 'from {n} review', 'from {n} reviews')}
                </span>
              </span>
            </div>
          )}
        </div>

        {PREVIEW && (
          <p className="rounded-2xl bg-coral-50 px-4 py-3 text-sm font-semibold text-coral-700 ring-1 ring-coral-100">
            Design preview: these example reviews show only on your computer (npm run dev). The live site shows real reviews from
            lib/reviews.ts, or the first-reviewer message while there are none.
          </p>
        )}

        {list.length > 0 && (
          // Swipeable row on phones, three-column grid from tablets up.
          <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {list.map((r) => (
              <ReviewCard key={`${r.name}-${r.travelled}`} review={r} example={PREVIEW} />
            ))}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <ul className="grid gap-4 sm:grid-cols-2">
            {trustPoints.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-3 rounded-2xl bg-sand-50 p-4 ring-1 ring-sand-200">
                <Icon size={22} className="mt-0.5 shrink-0 text-lagoon-600" />
                <span>
                  <span className="block font-semibold text-ink">{t(title)}</span>
                  <span className="text-sm text-ink-soft">{t(body)}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="grid content-center gap-3 rounded-3xl bg-lagoon-900 p-6 text-white">
            <p className="font-display text-xl font-extrabold">{t('Travelled with us?')}</p>
            <p className="text-sm text-lagoon-100/80">{t('A few lines about your trip helps a small local company more than you might think.')}</p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {GOOGLE_REVIEW_URL && (
                <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink hover:bg-saffron-100">
                  <GoogleMark /> {t('Review us on Google')}
                </a>
              )}
              {TRIPADVISOR_REVIEW_URL && (
                <a href={TRIPADVISOR_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-lagoon-800 hover:bg-saffron-100">
                  Tripadvisor
                </a>
              )}
              <a
                href={`https://wa.me/${TRAVILO_WHATSAPP}?text=${shareText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold hover:bg-white/10"
              >
                <MessageCircle size={16} /> {t('Send us your review')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review: r, example }: { review: Review; example: boolean }) {
  const { t, intl } = useI18n();
  const source = SOURCE[r.source];
  return (
    <figure className="relative flex w-[85%] shrink-0 snap-start flex-col gap-5 overflow-hidden rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200 transition-shadow hover:shadow-lift sm:w-auto sm:p-7">
      <Quote size={56} aria-hidden className="absolute -right-1 -top-1 rotate-180 text-saffron-100" fill="currentColor" strokeWidth={0} />
      <div className="relative flex items-center justify-between gap-3">
        <Stars rating={r.rating} size={20} />
        {example && <span className="rounded-full bg-coral-500 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">Example</span>}
      </div>

      <blockquote className="relative flex-1 text-[1.05rem] leading-relaxed text-ink">&ldquo;{r.text}&rdquo;</blockquote>

      <figcaption className="flex items-center gap-3 border-t border-sand-200 pt-5">
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-lg font-extrabold text-white ${avatarColour(r.name)}`}>
          {r.name.trim().charAt(0).toUpperCase()}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-ink">{r.name}</span>
          <span className="block truncate text-sm text-ink-faint">
            {r.country} · {monthLabel(r.travelled, intl)}
          </span>
        </span>
        {r.url ? (
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            title={t('Read on {site}', { site: t(source.site) })}
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-sand-50 px-2.5 py-1.5 text-xs font-semibold text-ink-soft ring-1 ring-sand-200 hover:text-lagoon-700"
          >
            {source.mark}
            <ExternalLink size={12} />
          </a>
        ) : (
          <span title={t(source.label)} className="flex shrink-0 items-center rounded-full bg-sand-50 p-1.5 ring-1 ring-sand-200">
            {source.mark}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

function Stars({ rating, size }: { rating: number; size: number }) {
  const { t } = useI18n();
  return (
    <span className="flex gap-0.5 text-saffron-500" aria-label={t('{rating} out of 5 stars', { rating })} role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} fill={i < rating ? 'currentColor' : 'none'} strokeWidth={i < rating ? 0 : 1.5} />
      ))}
    </span>
  );
}

/** Google's four-colour "G", drawn inline so no external image is loaded. */
function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
