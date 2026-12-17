'use client';
import Link from 'next/link';
import { Facebook, Instagram, Mail, MessageCircle, Phone, Star } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import { Wordmark } from './SiteHeader';
import CookieSettingsLink from './CookieSettingsLink';
import { BUSINESS } from '@/lib/site';
import { GOOGLE_REVIEW_URL } from '@/lib/reviews';

// Labels stay English as values (also the analytics label); the footer shows t(label).
const explore = [
  { label: m('Tours'), href: '/#tours' },
  { label: m('Mirissa beach parties'), href: '/beach-parties' },
  { label: m('Airport transfer prices'), href: '/transfers' },
  { label: m('Drivers and vehicles'), href: '/#taxi' },
  { label: m('Destinations'), href: '/destinations' },
  { label: m('About us'), href: '/about' },
];
const travelSmart = [
  { label: m('Sri Lanka travel guide'), href: '/sri-lanka-travel-guide' },
  { label: m('Best time to visit'), href: '/best-time-to-visit-sri-lanka' },
  { label: m('Gems & spices guide'), href: '/gems-and-spices' },
  { label: m('Tuk-tuk fare checker'), href: '/fair-prices#fares' },
  { label: m('Everyday prices'), href: '/fair-prices#prices' },
  { label: m('Scam alerts'), href: '/fair-prices#scams' },
  { label: m('Phrases for drivers'), href: '/fair-prices#phrases' },
];

export default function SiteFooter() {
  const { t, href } = useI18n();
  const link = 'text-lagoon-100/75 transition-colors hover:text-saffron-300';
  const year = new Date().getFullYear();
  return (
    <footer className="bg-lagoon-950 text-lagoon-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div className="grid content-start gap-4">
          <Wordmark />
          <p className="max-w-xs text-sm leading-relaxed text-lagoon-100/75">
            {t('Private tours, airport transfers and tailor-made trips across Sri Lanka, run by locals who know the island.')}
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-lagoon-50 transition-colors hover:border-saffron-400 hover:text-saffron-300"
              onClick={() => trackEvent('click', { event_category: 'social', event_label: 'instagram' })}
            >
              <Instagram size={16} /> @travilosrilanka
            </a>
            <a
              href={BUSINESS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-lagoon-50 transition-colors hover:border-saffron-400 hover:text-saffron-300"
              onClick={() => trackEvent('click', { event_category: 'social', event_label: 'facebook' })}
            >
              <Facebook size={16} /> Facebook
            </a>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-lagoon-50 transition-colors hover:border-saffron-400 hover:text-saffron-300"
              onClick={() => trackEvent('click', { event_category: 'social', event_label: 'google_review' })}
            >
              <Star size={16} className="fill-saffron-400 text-saffron-400" /> {t('Review us on Google')}
            </a>
          </div>
        </div>

        <FooterList title={t('Explore')} items={explore} linkClass={link} />
        <FooterList title={t('Travel smart')} items={travelSmart} linkClass={link} />

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-saffron-400">{t('Talk to us')}</h3>
          <ul className="grid gap-3 text-sm">
            <li>
              <a href={`https://wa.me/${TRAVILO_WHATSAPP}`} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2.5 ${link}`}>
                <MessageCircle size={16} className="text-saffron-400" /> {t('WhatsApp, 7 am to 9 pm')}
              </a>
            </li>
            <li>
              <a href="tel:+94729889017" className={`inline-flex items-center gap-2.5 ${link}`}>
                <Phone size={16} className="text-saffron-400" /> +94 72 988 9017
              </a>
            </li>
            <li>
              <a href="mailto:info@travilosrilanka.com" className={`inline-flex items-center gap-2.5 ${link}`}>
                <Mail size={16} className="text-saffron-400" /> info@travilosrilanka.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-lagoon-100/60 sm:flex-row sm:px-6 lg:px-8">
          <p>
            {BUSINESS.sltdaNumber
              ? t('© {year} Travilo Sri Lanka · SLTDA registration {number}. All rights reserved.', { year, number: BUSINESS.sltdaNumber })
              : t('© {year} Travilo Sri Lanka. All rights reserved.', { year })}
          </p>
          <nav aria-label={t('Legal')} className="flex gap-5">
            <Link href={href('/privacy')} className="hover:text-saffron-300">{t('Privacy')}</Link>
            <Link href={href('/terms')} className="hover:text-saffron-300">{t('Terms')}</Link>
            <CookieSettingsLink className="hover:text-saffron-300 first-letter:uppercase" />
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items, linkClass }: { title: string; items: { label: string; href: string }[]; linkClass: string }) {
  const { t, href } = useI18n();
  return (
    <div>
      <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-saffron-400">{title}</h3>
      <ul className="grid gap-2.5 text-sm">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={href(i.href)}
              className={linkClass}
              onClick={() => trackEvent('click', { event_category: 'footer', event_label: i.label })}
            >
              {t(i.label)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
