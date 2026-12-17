import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import CustomerPromise from '@/components/site/CustomerPromise';
import { GuideHero, SectionTitle } from '@/components/guides/GuideParts';
import { emergencyNumbers } from '@/lib/parties/data';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import { pageAlternates } from '@/lib/i18n/config';
import { m } from '@/lib/i18n/mark';
import { getI18n, setLocale } from '@/lib/i18n/server';
import { BUSINESS, breadcrumbLd, ldGraph } from '@/lib/site';

type Props = { params: { locale: string } };

// Title goes through the layout's "%s | Travilo" template; Open Graph comes from the layout.
export function generateMetadata({ params }: Props): Metadata {
  const locale = setLocale(params.locale);
  const { t } = getI18n();
  return {
    title: t('About us: a local travel company from Matara'),
    description: t(
      'A small travel company from Matara on Sri Lanka’s south coast, running airport transfers, private tours and party nights with family-run, vetted local drivers.',
    ),
    alternates: pageAlternates(locale, '/about'),
  };
}

const driverStandard = [
  m('Valid driving licence and revenue licence; insurance that covers paid passengers'),
  m('Clean, air-conditioned vehicle with working seat belts; no smoking, no alcohol'),
  m('On time, and replies to every job within 30 minutes'),
  m('No extra charges and no shop stops the guest didn’t ask for'),
  m('Two complaints in three months and we stop working together'),
];

export default function AboutPage({ params }: Props) {
  setLocale(params.locale);
  const { t, href } = getI18n();
  const phone = BUSINESS.phone.replace(/^\+94(\d{2})(\d{3})(\d{4})$/, '+94 $1 $2 $3');
  const ld = ldGraph(breadcrumbLd([{ name: t('About'), path: href('/about') }], { home: t('Home'), homePath: href('/') }));
  return (
    <div className="min-h-screen bg-sand-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <SiteHeader />
      <GuideHero
        crumbs={[{ name: t('About') }]}
        eyebrow={t('About Travilo')}
        title={t('Local. Honest. On your side.')}
        intro={t(
          'We are a small travel company from Matara on Sri Lanka’s south coast. We drive you from the airport, around the island and home from the party, and we tell you what things should really cost.',
        )}
        image="/images/hero-beach.jpeg"
        imageAlt={t("Beach on Sri Lanka's south coast")}
      />

      <main className="mx-auto grid max-w-5xl gap-12 px-4 py-12 sm:px-6 lg:px-8">
        <section className="grid gap-4 text-lg leading-relaxed text-ink-soft">
          <SectionTitle>{t('Who we are')}</SectionTitle>
          <p>
            {t(
              'Travilo is based in Matara and works along the south coast, from Galle to Hiriketiya, and around the island. Trips run in our own and family-run cars first, and in the cars of a small group of local drivers we know personally and check ourselves.',
            )}
          </p>
          <p>
            {t(
              'We also publish free guides: where to go each month, what’s on tonight, and what a tuk-tuk, an entry ticket or a meal should cost. We do that because a traveller who knows the fair price has a better trip, whether or not they book with us.',
            )}
          </p>
        </section>

        <section className="grid gap-5">
          <SectionTitle>{t('Our promise')}</SectionTitle>
          <CustomerPromise />
        </section>

        <section className="grid gap-5">
          <SectionTitle>{t('How we choose drivers')}</SectionTitle>
          <ul className="grid gap-3">
            {driverStandard.map((d) => (
              <li key={d} className="flex gap-3 text-ink-soft">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-lagoon-600" />
                <span className="leading-relaxed">{t(d)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <div className="grid content-start gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-sand-200">
            <h2 className="font-display text-xl font-extrabold text-ink">{t('Contact us')}</h2>
            <a href={`https://wa.me/${TRAVILO_WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-ink hover:text-lagoon-700">
              <MessageCircle size={20} className="text-[#25D366]" /> WhatsApp {phone}
            </a>
            <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-3 text-ink hover:text-lagoon-700">
              <Phone size={20} className="text-lagoon-600" /> {phone}
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-3 text-ink hover:text-lagoon-700">
              <Mail size={20} className="text-lagoon-600" /> {BUSINESS.email}
            </a>
            <p className="flex items-start gap-3 text-ink">
              <MapPin size={20} className="mt-0.5 shrink-0 text-lagoon-600" /> {BUSINESS.address || BUSINESS.base}
            </p>
            <p className="text-sm text-ink-soft">{t('We reply {hours}.', { hours: t(BUSINESS.replyHours) })}</p>
            {BUSINESS.sltdaNumber && (
              <p className="text-sm font-semibold text-ink">{t('SLTDA registration: {number}', { number: BUSINESS.sltdaNumber })}</p>
            )}
          </div>

          <div className="grid content-start gap-3 rounded-3xl bg-lagoon-900 p-6 text-white shadow-card">
            <h2 className="font-display text-xl font-extrabold">{t('In an emergency')}</h2>
            <p className="text-sm text-lagoon-100/80">
              {t('During a trip, call your driver or us first. For police, medical help or tourist assistance:')}
            </p>
            <ul className="grid gap-2">
              {emergencyNumbers.map((n) => (
                <li key={n.number} className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-2.5">
                  <span className="text-lagoon-100/85">{t(n.label)}</span>
                  <a href={`tel:${n.number.replace(/\s/g, '')}`} className="font-display text-lg font-extrabold">
                    {n.number}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link href={href('/transfers')} className="inline-flex items-center gap-2 rounded-full bg-saffron-400 px-6 py-3 font-bold text-ink hover:bg-saffron-300">
            {t('See transfer prices')} <ArrowRight size={17} />
          </Link>
          <Link href={href('/#contact')} className="inline-flex items-center gap-2 rounded-full border-2 border-lagoon-700 px-6 py-3 font-semibold text-lagoon-700 hover:bg-white">
            {t('Plan a trip with us')}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
