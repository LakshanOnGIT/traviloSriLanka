'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Instagram, MessageCircle, Moon, PartyPopper, Send } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import { areas, dryDays, lastReviewed, partyEvents, poyaDays, weeklyParties } from '@/lib/parties/data';
import { colomboToday, timeLabel, partiesOn, shortDate, upcomingEvents, weekdayName } from '@/lib/parties/schedule';
import type { AreaId, Weekday } from '@/lib/parties/types';
import WeekPlanner from './WeekPlanner';
import { AreaGrid, EventsList } from './EventsAndAreas';
import PartyBookingForm, { type PartyChoice } from './PartyBookingForm';
import GoodToKnow from './GoodToKnow';
import NyeOffer from './NyeOffer';
import SectionHeading from '@/components/home/SectionHeading';

// The WhatsApp message comes to our team, so it stays English.
const askTonight = `https://wa.me/${TRAVILO_WHATSAPP}?text=${encodeURIComponent("Hi Travilo, what beach parties are on tonight?")}`;

const sections = [
  { id: 'week', label: m('This week') },
  { id: 'events', label: m('Events') },
  { id: 'areas', label: m('Areas') },
  { id: 'book', label: m('Book') },
  { id: 'good-to-know', label: m('Good to know') },
];

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export default function PartiesApp() {
  const i18n = useI18n();
  const { t, rich, intl } = i18n;
  // Sri Lanka's date is only known in the browser; the page renders without it first.
  const [today, setToday] = useState<{ date: string; weekday: Weekday } | null>(null);
  const [day, setDay] = useState<Weekday>(5);
  const [area, setArea] = useState<AreaId | 'all'>('all');
  const [choice, setChoice] = useState<PartyChoice>({ option: '', date: '' });

  useEffect(() => {
    const now = colomboToday();
    setToday(now);
    setDay(now.weekday);
    const q = new URLSearchParams(window.location.search);
    const id = q.get('party');
    if (id && weeklyParties.some((p) => p.id === id)) {
      const date = q.get('date') ?? '';
      setChoice({ option: `p:${id}`, date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '' });
      setTimeout(() => scrollTo('book'), 100);
    }
  }, []);

  const todayDry = today ? dryDays.find((d) => d.date === today.date)?.name : undefined;
  const events = upcomingEvents(partyEvents, today?.date ?? lastReviewed);
  const tonight = today ? partiesOn(today.weekday, weeklyParties) : [];

  const book = (option: string, date = '') => {
    setChoice({ option, date });
    scrollTo('book');
  };

  const steps = [
    [t('Pick a party and a night'), t('Choose from the list, or tell us the vibe and we suggest one.')],
    [t('Tell us who and where'), t('How many of you, and where to pick you up.')],
    [t('We confirm on WhatsApp'), t("That it's on, the entry or ticket details, and your ride price. Nothing to pay until you agree.")],
    [t('Party, then a safe ride home'), t('Your driver takes you there and brings you back, whatever time you finish.')],
  ];

  return (
    <>
      {/* Hero with tonight's line-up */}
      <header className="relative overflow-hidden bg-lagoon-950 text-white">
        <Image src="/images/Blue Beach Island.jpeg" alt={t("Beach on Sri Lanka's south coast")} fill priority sizes="100vw" className="object-cover opacity-25" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-lagoon-950 via-lagoon-950/85 to-lagoon-950/40" />
        <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-coral-500/25 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute right-10 top-10 h-72 w-72 rounded-full bg-saffron-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8 lg:py-20">
          <div className="grid gap-6">
            <span className="w-fit rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-lagoon-100">
              Mirissa · Weligama · Hikkaduwa · Unawatuna
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {rich('Mirissa beach parties, <hl>tonight and all week</hl>', { hl: (c) => <span className="text-saffron-400">{c}</span> })}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-lagoon-100/85">
              {t(
                'Weekly party nights, sunset DJ sessions and the big events of the season, checked by locals. Pick a night and we’ll sort your entry and a safe ride there and back.',
              )}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  trackEvent('click', { event_category: 'parties', event_label: 'hero_book' });
                  scrollTo('book');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-saffron-400 px-7 py-3.5 font-bold text-ink shadow-lg shadow-saffron-500/20 transition-colors hover:bg-saffron-300"
              >
                {t('Book a party night')} <ArrowRight size={18} />
              </button>
              <a
                href={askTonight}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click', { event_category: 'parties', event_label: 'hero_ask_tonight' })}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold transition-colors hover:bg-white/10"
              >
                <MessageCircle size={18} /> {t('What’s on tonight?')}
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-white/[0.07] p-6 ring-1 ring-white/15 backdrop-blur">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-saffron-300">
              <PartyPopper size={16} /> {today ? t('Tonight · {date}', { date: shortDate(today.date, intl) }) : t('Tonight')}
            </p>
            {todayDry ? (
              <p className="mt-4 flex gap-3 text-lagoon-50">
                <Moon size={20} className="mt-0.5 shrink-0 text-saffron-300" />
                {t('{name} is a dry day: no alcohol is sold, so most parties are off. Tomorrow is back to normal.', { name: t(todayDry) })}
              </p>
            ) : tonight.length > 0 ? (
              <ul className="mt-4 grid gap-3">
                {tonight.slice(0, 4).map((p) => (
                  <li key={p.id}>
                    <button
                      onClick={() => book(`p:${p.id}`, today?.date)}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3 text-left transition-colors hover:bg-white/10"
                    >
                      <span>
                        <span className="block font-semibold">{t(p.name)}</span>
                        <span className="text-sm text-lagoon-100/75">
                          {p.venue}, {areas.find((a) => a.id === p.area)?.name} · {timeLabel(p, i18n)}
                        </span>
                      </span>
                      <ArrowRight size={16} className="shrink-0 text-saffron-300" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-lagoon-100/85">
                {today
                  ? t('No regular party is listed for {day}s. Message us and we’ll tell you what’s on nearby.', { day: weekdayName(today.weekday, intl) })
                  : t('Message us and we’ll tell you what’s on nearby.')}
              </p>
            )}
            <button onClick={() => scrollTo('week')} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-saffron-300 hover:text-saffron-200">
              {t('See the whole week')} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* Section shortcuts */}
      <nav aria-label={t('On this page')} className="sticky top-[72px] z-40 border-b border-white/10 bg-lagoon-950/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold text-lagoon-100/80 hover:bg-white/10 hover:text-white">
              {t(s.label)}
            </a>
          ))}
        </div>
      </nav>

      <NyeOffer onBook={(option) => book(option)} />

      <section id="week" className="scroll-mt-32 bg-lagoon-950 px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8">
          <SectionHeading
            dark
            eyebrow={t('Weekly party nights')}
            title={t('Parties in Mirissa and the south coast, night by night')}
            intro={t(
              'The regular parties along the coast in the season (November to April). Times are when things usually get going; most places fill up after 11 pm.',
            )}
          />
          <WeekPlanner
            parties={weeklyParties}
            areas={areas}
            today={today}
            todayDry={todayDry}
            day={day}
            onDay={setDay}
            area={area}
            onArea={setArea}
            poyaDays={poyaDays}
            onBook={book}
          />
        </div>
      </section>

      <section id="events" className="scroll-mt-32 bg-sand-100 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-8">
          <SectionHeading
            eyebrow={t('Events & festivals')}
            title={t('Big nights coming up')}
            intro={t(
              "EDM and beach festivals, DJ shows and New Year's Eve. Dates are from the organisers; we list a festival without a date until it is announced.",
            )}
          />
          <EventsList events={events} onAsk={(option) => book(option)} />
        </div>
      </section>

      <section id="areas" className="scroll-mt-32 bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8">
          <SectionHeading
            eyebrow={t('Where to party')}
            title={t('Pick your beach')}
            intro={t('Each beach town has its own nights. Mirissa is the centre; the others are an easy drive with us.')}
          />
          <AreaGrid
            areas={areas}
            parties={weeklyParties}
            onPick={(id) => {
              setArea(id);
              scrollTo('week');
            }}
          />
        </div>
      </section>

      <section id="book" className="scroll-mt-32 bg-lagoon-900 px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid content-start gap-8">
            <SectionHeading dark eyebrow={t('Book a party night')} title={t('Your night out, sorted')} />
            <ol className="grid gap-5">
              {steps.map(([title, body], i) => (
                <li key={title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-saffron-400 font-display font-extrabold text-ink">{i + 1}</span>
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="text-lagoon-100/80">{body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="grid gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-300">{t('Just want information?')}</p>
              <a href={askTonight} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 hover:bg-white/10">
                <MessageCircle size={20} className="text-[#25D366]" /> {t('Ask “what’s on tonight?” on WhatsApp')}
              </a>
              <button
                onClick={() => setChoice({ option: '', date: '' })}
                className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 text-left ring-1 ring-white/10 hover:bg-white/10"
              >
                <Send size={20} className="text-saffron-300" /> {t('Use the form and tick “Just information”')}
              </button>
              <a
                href="https://www.instagram.com/travilosrilanka"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 hover:bg-white/10"
              >
                <Instagram size={20} className="text-coral-400" /> {t('Follow @travilosrilanka for weekly picks')}
              </a>
            </div>
          </div>

          <PartyBookingForm
            parties={weeklyParties}
            events={events}
            poyaDays={poyaDays}
            today={today?.date ?? null}
            choice={choice}
            onChoice={setChoice}
          />
        </div>
      </section>

      <GoodToKnow today={today?.date ?? lastReviewed} />
    </>
  );
}
