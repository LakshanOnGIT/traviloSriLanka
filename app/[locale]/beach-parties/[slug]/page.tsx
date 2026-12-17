import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CalendarCheck, Car, Clock, ExternalLink, Info, MapPin, MessageCircle, Music, Ticket } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import FaqList from '@/components/site/FaqList';
import NextNights from '@/components/parties/NextNights';
import { BookWithUs, GuideHero, SectionTitle } from '@/components/guides/GuideParts';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import { weeklyParties } from '@/lib/parties/data';
import { KIND_LABEL, TRUST_LABEL, areaOf, dayList, partyBySlug, partyFaqs, partyPage, partyDescription, partyPath, partyTitle, PARTY_PAGES } from '@/lib/parties/pages';
import { partiesOn, timeLabel } from '@/lib/parties/schedule';
import { breadcrumbLd, faqLd, ldGraph } from '@/lib/site';
import { englishOnly } from '@/lib/i18n/server';

type Props = { params: { locale: string; slug: string } };

export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { locale: string } }) =>
  params.locale !== 'en' ? [] : weeklyParties.map((p) => ({ slug: PARTY_PAGES[p.id].slug }));

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function generateMetadata({ params }: Props): Metadata {
  const p = partyBySlug(params.slug);
  if (!p) return {};
  const page = partyPage(p);
  const title = partyTitle(p);
  const description = partyDescription(p);
  return {
    title: { absolute: `${title} | Travilo` },
    description,
    alternates: { canonical: partyPath(p) },
    openGraph: { title: page.headline, description },
  };
}

export default function PartyPage({ params }: Props) {
  englishOnly(params.locale);
  const p = partyBySlug(params.slug);
  if (!p) notFound();
  const page = partyPage(p);
  const area = areaOf(p);
  const faqs = partyFaqs(p);
  const trust = TRUST_LABEL[p.confidence];
  const sameNight = p.days
    .flatMap((d) => partiesOn(d, weeklyParties))
    .filter((o, i, all) => o.id !== p.id && all.findIndex((x) => x.id === o.id) === i);
  const sameArea = weeklyParties.filter((o) => o.area === p.area && o.id !== p.id && !sameNight.includes(o));
  const askText = encodeURIComponent(`Hi Travilo, is ${p.name} at ${p.venue} on this week? I'd like a ride there and back.`);

  const ld = ldGraph(
    breadcrumbLd([
      { name: 'Beach parties', path: '/beach-parties' },
      { name: page.headline, path: partyPath(p) },
    ]),
    faqLd(faqs),
  );

  return (
    <div className="min-h-screen bg-sand-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <SiteHeader active="parties" />
      <GuideHero
        crumbs={[{ name: 'Beach parties', href: '/beach-parties' }, { name: p.name }]}
        eyebrow={`${KIND_LABEL[p.kind]} · ${area.name}`}
        title={page.headline}
        intro={`${cap(dayList(p))}, ${timeLabel(p)}, at ${p.venue}. ${p.location}.`}
        image="/images/Blue Beach Island.jpeg"
        imageAlt="Beach on Sri Lanka's south coast at dusk"
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
        <main className="grid content-start gap-10">
          {page.searchNote && (
            <p className="flex gap-3 rounded-2xl bg-saffron-50 p-4 text-ink ring-1 ring-saffron-200">
              <Info size={20} className="mt-0.5 shrink-0 text-saffron-600" />
              {page.searchNote}
            </p>
          )}

          <section className="grid gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-lagoon-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-saffron-300">{KIND_LABEL[p.kind]}</span>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${trust.className}`}>{trust.label}</span>
            </div>
            <ul className="grid gap-3 text-ink-soft">
              <Fact icon={<CalendarCheck size={19} />} label="When" value={`${cap(dayList(p))}, November to April`} />
              <Fact icon={<Clock size={19} />} label="Time" value={cap(timeLabel(p))} />
              <Fact icon={<MapPin size={19} />} label="Where" value={`${p.venue}: ${p.location}`} />
              {p.music.length > 0 && <Fact icon={<Music size={19} />} label="Music" value={p.music.join(', ')} />}
              <Fact icon={<Ticket size={19} />} label="Entry" value={`${p.entry ? `${p.entry}. ` : ''}${p.howToGetIn}`} />
              {area.fromMirissa && <Fact icon={<Car size={19} />} label="From Mirissa" value={cap(area.fromMirissa)} />}
            </ul>
            {p.note && <p className="rounded-xl bg-sand-100 px-4 py-3 text-sm">{p.note}</p>}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sand-200 pt-4 text-sm">
              <span className="text-ink-faint">Last checked {p.lastChecked.replace(/^(\d{4})-(\d{2})$/, (_, y, m) => `${new Date(Date.UTC(+y, +m - 1)).toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' })} ${y}`)}</span>
              <span className="flex flex-wrap gap-4">
                {p.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 font-semibold text-lagoon-700">
                    {l.label} <ExternalLink size={13} />
                  </a>
                ))}
              </span>
            </div>
          </section>

          <section className="grid gap-4">
            <SectionTitle>Next nights</SectionTitle>
            <NextNights partyId={p.id} days={p.days} />
          </section>

          <BookWithUs title="More than a night out" />

          <section className="grid gap-4">
            <SectionTitle>{p.name}: questions</SectionTitle>
            <FaqList faqs={faqs} />
          </section>
        </main>

        <aside className="grid content-start gap-5 lg:sticky lg:top-24">
          <div className="grid gap-3 rounded-3xl bg-lagoon-900 p-6 text-white shadow-card">
            <h2 className="font-display text-xl font-extrabold">Go with a safe ride home</h2>
            <p className="text-sm text-lagoon-100/80">
              We check it&rsquo;s on, help with entry or tickets, and a driver takes you there and back. Nothing to pay until you agree.
            </p>
            <Link
              href={`/beach-parties?party=${p.id}#book`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron-400 px-5 py-3 font-bold text-ink hover:bg-saffron-300"
            >
              Book ride &amp; entry <ArrowRight size={17} />
            </Link>
            <a
              href={`https://wa.me/${TRAVILO_WHATSAPP}?text=${askText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 font-semibold hover:bg-white/10"
            >
              <MessageCircle size={17} /> Is it on tonight?
            </a>
          </div>

          {[
            { title: 'Same night', list: sameNight },
            { title: `More in ${area.name}`, list: sameArea },
          ]
            .filter((g) => g.list.length > 0)
            .map((g) => (
              <div key={g.title} className="grid gap-2 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
                <h2 className="font-display text-lg font-extrabold text-ink">{g.title}</h2>
                {g.list.slice(0, 6).map((o) => (
                  <Link key={o.id} href={partyPath(o)} className="group flex items-center justify-between gap-3 py-1.5">
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-lagoon-700">{o.name}</span>
                      <span className="text-xs text-ink-faint">
                        {o.venue} · {areaOf(o).name}
                      </span>
                    </span>
                    <ArrowRight size={15} className="shrink-0 text-lagoon-600" />
                  </Link>
                ))}
              </div>
            ))}

          <Link href="/beach-parties" className="inline-flex items-center gap-1.5 font-bold text-lagoon-700">
            All parties this week <ArrowRight size={15} />
          </Link>
        </aside>
      </div>
      <SiteFooter />
    </div>
  );
}

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 text-saffron-600">{icon}</span>
      <span>
        <span className="block text-xs font-bold uppercase tracking-wider text-ink-faint">{label}</span>
        <span className="text-ink">{value}</span>
      </span>
    </li>
  );
}
