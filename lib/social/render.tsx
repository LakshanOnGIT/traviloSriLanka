// Instagram graphics drawn with next/og (Satori): only flexbox layout, and every element with
// more than one child needs display: flex. Brand colours match tailwind.config.ts.
import { BUSINESS } from '@/lib/site';
import { timeLabel } from '@/lib/parties/schedule';
import { areaName, weekRange, type DayLineup } from './week';

const C = {
  night: '#041F26',
  lagoon: '#062E37',
  card: 'rgba(255,255,255,0.07)',
  line: 'rgba(255,255,255,0.14)',
  saffron: '#F4A340',
  coral: '#EE8466',
  white: '#FFFFFF',
  soft: 'rgba(221,240,242,0.78)',
};

/** The routes fetch the logo once per request and hand it in (edge runtime: no file system). */
export type Logo = ArrayBuffer;

const PHONE = BUSINESS.phone.replace(/^\+94(\d{2})(\d{3})(\d{4})$/, '+94 $1 $2 $3');

const shortDay = (date: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`)).toUpperCase();

function Frame({ children, height, page, logo }: { children: React.ReactNode; height: number; page?: string; logo: Logo }) {
  return (
    <div
      style={{
        width: 1080,
        height,
        display: 'flex',
        flexDirection: 'column',
        padding: 72,
        color: C.white,
        backgroundColor: C.night,
        backgroundImage: `radial-gradient(circle at 12% 8%, rgba(232,103,74,0.42), transparent 42%), radial-gradient(circle at 92% 92%, rgba(244,163,64,0.32), transparent 45%), linear-gradient(160deg, ${C.lagoon}, ${C.night})`,
        fontSize: 32,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo as unknown as string} width={88} height={88} style={{ borderRadius: 22, objectFit: 'cover' }} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 40, letterSpacing: 1 }}>Travilo</span>
            <span style={{ fontSize: 20, letterSpacing: 6, color: C.saffron }}>SRI LANKA</span>
          </div>
        </div>
        <span style={{ fontSize: 22, letterSpacing: 5, color: C.saffron }}>BEACH PARTIES</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, marginTop: 56 }}>{children}</div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `2px solid ${C.line}`, paddingTop: 30, fontSize: 26, color: C.soft }}>
        <span>travilosrilanka.com/beach-parties</span>
        <span style={{ display: 'flex', color: C.white }}>{page ?? `WhatsApp ${PHONE}`}</span>
      </div>
    </div>
  );
}

/** Slide 1: the cover of the weekly carousel. */
export function CoverSlide({ monday, days, logo }: { monday: string; days: DayLineup[]; logo: Logo }) {
  const count = days.reduce((n, d) => n + (d.dry ? 0 : d.parties.length + d.events.length), 0);
  return (
    <Frame height={1350} page="Swipe »" logo={logo}>
      <span style={{ fontSize: 30, letterSpacing: 8, color: C.saffron }}>THIS WEEK ON THE</span>
      <span style={{ fontSize: 118, lineHeight: 1.02, marginTop: 18 }}>South coast</span>
      <span style={{ fontSize: 118, lineHeight: 1.02, color: C.saffron }}>party guide</span>
      <span style={{ fontSize: 46, marginTop: 36, color: C.white }}>{weekRange(monday)}</span>
      <span style={{ fontSize: 32, marginTop: 20, color: C.soft }}>
        {count} party nights · Mirissa · Weligama · Madiha · Hikkaduwa · Hiriketiya
      </span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 'auto', marginBottom: 48 }}>
        {days.map((d) => (
          <div
            key={d.date}
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: 296,
              padding: '18px 22px',
              borderRadius: 24,
              backgroundColor: d.dry ? 'rgba(255,255,255,0.04)' : C.card,
              border: `2px solid ${C.line}`,
            }}
          >
            <span style={{ fontSize: 24, color: C.saffron }}>{d.dayName.toUpperCase()}</span>
            <span style={{ fontSize: 26, marginTop: 6, color: d.dry ? C.soft : C.white }}>
              {d.dry ? 'Dry day' : `${d.parties.length + d.events.length} ${d.parties.length + d.events.length === 1 ? 'party' : 'parties'}`}
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function LineupList({ day, max }: { day: DayLineup; max: number }) {
  if (day.dry) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', padding: 44, borderRadius: 36, backgroundColor: 'rgba(244,163,64,0.14)', border: `2px solid rgba(244,163,64,0.4)` }}>
        <span style={{ fontSize: 52 }}>{day.dry}</span>
        <span style={{ fontSize: 34, marginTop: 18, color: C.soft, lineHeight: 1.35 }}>
          A dry day: no alcohol is sold, so most parties are off. Back to normal tomorrow.
        </span>
      </div>
    );
  }
  const items = [
    ...day.events.map((e) => ({ key: e.id, title: e.name, sub: `${e.venue} · ${e.place}`, meta: e.price ?? 'Special event', special: true })),
    ...day.parties.map((p) => ({
      key: p.id,
      title: p.venue,
      sub: `${p.name} · ${areaName(p.area)}`,
      // First sentence of the entry note only: graphics need short lines.
      meta: [timeLabel(p), p.entry?.split('. ')[0]].filter(Boolean).join(' · '),
      special: false,
    })),
  ];
  if (items.length === 0) {
    return <span style={{ fontSize: 40, color: C.soft }}>A quiet night. Message us for pop-up parties nearby.</span>;
  }
  const shown = items.slice(0, max);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {shown.map((it) => (
        <div
          key={it.key}
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '22px 32px',
            borderRadius: 30,
            backgroundColor: it.special ? 'rgba(238,132,102,0.18)' : C.card,
            border: `2px solid ${it.special ? 'rgba(238,132,102,0.55)' : C.line}`,
          }}
        >
          <span style={{ fontSize: 40 }}>{it.title}</span>
          <span style={{ fontSize: 28, marginTop: 6, color: C.soft }}>{it.sub}</span>
          <span style={{ fontSize: 26, marginTop: 10, color: C.saffron }}>{it.meta.charAt(0).toUpperCase() + it.meta.slice(1)}</span>
        </div>
      ))}
      {items.length > max && <span style={{ fontSize: 28, color: C.soft, marginBottom: 24 }}>+{items.length - max} more on our website</span>}
    </div>
  );
}

/** Slides 2–8: one day each. */
export function DaySlide({ day, page, logo }: { day: DayLineup; page: string; logo: Logo }) {
  return (
    <Frame height={1350} page={page} logo={logo}>
      <span style={{ fontSize: 30, letterSpacing: 8, color: C.saffron }}>{day.dayName.toUpperCase()}</span>
      <span style={{ fontSize: 96, lineHeight: 1, marginTop: 10, marginBottom: 44 }}>{shortDay(day.date)}</span>
      <LineupList day={day} max={3} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', marginBottom: 32, padding: '26px 34px', borderRadius: 28, backgroundColor: C.saffron, color: C.night }}>
        <span style={{ fontSize: 30 }}>Entry + a safe ride home</span>
        <span style={{ fontSize: 34 }}>WhatsApp {PHONE}</span>
      </div>
    </Frame>
  );
}

/** Last slide: how to book. */
export function CtaSlide({ page, logo }: { page: string; logo: Logo }) {
  return (
    <Frame height={1350} page={page} logo={logo}>
      <span style={{ fontSize: 30, letterSpacing: 8, color: C.saffron }}>PARTY SMART</span>
      <span style={{ fontSize: 96, lineHeight: 1.05, marginTop: 18 }}>Entry sorted.</span>
      <span style={{ fontSize: 96, lineHeight: 1.05, color: C.saffron }}>Safe ride home.</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 60 }}>
        {['Pick a party and a night', 'Tell us how many and where to pick you up', 'We confirm on WhatsApp before you pay', 'Your driver takes you there and back'].map((t, i) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
            <span style={{ display: 'flex', width: 64, height: 64, borderRadius: 32, backgroundColor: C.saffron, color: C.night, alignItems: 'center', justifyContent: 'center', fontSize: 32 }}>
              {String(i + 1)}
            </span>
            <span style={{ fontSize: 36 }}>{t}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto', marginBottom: 48, padding: 40, borderRadius: 36, backgroundColor: C.saffron, color: C.night }}>
        <span style={{ fontSize: 30 }}>WhatsApp us</span>
        <span style={{ fontSize: 64, marginTop: 6 }}>{PHONE}</span>
      </div>
    </Frame>
  );
}

/** 9:16 "Tonight" story. */
export function TonightStory({ day, logo }: { day: DayLineup; logo: Logo }) {
  return (
    <Frame height={1920} logo={logo}>
      <span style={{ fontSize: 34, letterSpacing: 10, color: C.saffron }}>TONIGHT</span>
      <span style={{ fontSize: 100, lineHeight: 1, marginTop: 12 }}>{day.dayName}</span>
      <span style={{ fontSize: 50, color: C.soft, marginTop: 8, marginBottom: 48 }}>{shortDay(day.date)} · South coast</span>
      <LineupList day={day} max={4} />
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto', marginBottom: 40, padding: 36, borderRadius: 36, backgroundColor: C.saffron, color: C.night }}>
        <span style={{ fontSize: 30 }}>Entry + a safe ride home</span>
        <span style={{ fontSize: 56, marginTop: 6 }}>Tap the link · WhatsApp us</span>
      </div>
    </Frame>
  );
}
