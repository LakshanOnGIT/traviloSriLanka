'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import LanguageSwitcher from '@/components/site/LanguageSwitcher';

// Home sections use "/#id" so the links also work from other pages.
export const navItems: { id: string; label: string; href: string; hot?: boolean }[] = [
  { id: 'tours', label: m('Tours'), href: '/#tours' },
  { id: 'parties', label: m('Beach Parties'), href: '/beach-parties', hot: true },
  { id: 'taxi', label: m('Transfers'), href: '/transfers' },
  { id: 'destinations', label: m('Destinations'), href: '/destinations' },
  { id: 'gems', label: m('Gems & Spices'), href: '/gems-and-spices' },
  { id: 'guide', label: m('Travel Guide'), href: '/sri-lanka-travel-guide' },
  { id: 'contact', label: m('Contact'), href: '/#contact' },
];

export function Wordmark({ light = true }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="relative h-10 w-10 overflow-hidden rounded-xl ring-1 ring-white/15 shadow-sm">
        <Image src="/images/travilo-logo.png" alt="Travilo Sri Lanka logo" fill sizes="40px" className="object-cover scale-[1.35]" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-lagoon-800'}`}>
          Travilo
        </span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-saffron-400">Sri Lanka</span>
      </span>
    </span>
  );
}

export default function SiteHeader({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);
  const { t, href } = useI18n();

  // Keep the page behind the open drawer from scrolling.
  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = before;
    };
  }, [open]);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-lagoon-900/95 backdrop-blur" aria-label={t('Main navigation')}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={href('/')}
          className="shrink-0"
          aria-label={t('Travilo Sri Lanka - Home')}
          onClick={() => trackEvent('click', { event_category: 'nav', event_label: 'logo' })}
        >
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => {
            const on = active === item.id;
            return (
              <Link
                key={item.href}
                href={href(item.href)}
                aria-current={on ? 'page' : undefined}
                className={`relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm 2xl:px-3.5 font-medium transition-colors ${
                  on ? 'text-white' : 'text-lagoon-100/80 hover:text-white'
                }`}
                onClick={() => trackEvent('click', { event_category: 'nav', event_label: item.id })}
              >
                {item.hot && <HotDot />}
                {t(item.label)}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-saffron-400 transition-opacity ${on ? 'opacity-100' : 'opacity-0'}`}
                />
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          <LanguageSwitcher />
          <Link
            href={href('/#contact')}
            className="inline-flex items-center whitespace-nowrap rounded-full bg-saffron-400 px-5 py-2.5 text-sm font-bold text-ink shadow-sm transition-colors hover:bg-saffron-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-300"
            onClick={() => trackEvent('click', { event_category: 'cta', event_label: 'get_quote_nav' })}
          >
            {t('Plan my trip')}
          </Link>
        </div>

        <button
          onClick={() => {
            setOpen(!open);
            trackEvent('click', { event_category: 'nav', event_label: open ? 'close_menu' : 'open_menu' });
          }}
          className="rounded-lg p-2 text-white hover:bg-white/10 xl:hidden"
          aria-expanded={open}
          aria-label={t('Open menu')}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* The drawer is rendered into <body>: the nav's backdrop-blur makes it the
          containing block for fixed children, which would clip the drawer to the
          72px header and leave the links floating over the page. */}
      {open && createPortal(
        <>
          <div className="fixed inset-0 z-40 bg-lagoon-950/60 xl:hidden" onClick={() => setOpen(false)} />
          <div className="fixed right-0 top-0 z-50 flex h-full w-4/5 max-w-xs flex-col bg-lagoon-950 xl:hidden">
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <Wordmark />
              <button onClick={() => setOpen(false)} className="rounded-lg p-1.5 text-white hover:bg-white/10" aria-label={t('Close menu')}>
                <X size={22} />
              </button>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={href(item.href)}
                    className={`flex items-center gap-2 rounded-lg px-4 py-3 font-medium transition-colors ${
                      active === item.id ? 'bg-white/10 text-saffron-300' : 'text-lagoon-50 hover:bg-white/5'
                    }`}
                    onClick={() => {
                      setOpen(false);
                      trackEvent('click', { event_category: 'nav_mobile', event_label: item.id });
                    }}
                  >
                    {item.hot && <HotDot />}
                    {t(item.label)}
                  </Link>
                ))}
              </div>
              <div className="mt-auto space-y-4 border-t border-white/10 pt-4">
                <LanguageSwitcher mobile />
                <Link
                  href={href('/#contact')}
                  className="block w-full rounded-full bg-saffron-400 py-3 text-center font-bold text-ink"
                  onClick={() => {
                    setOpen(false);
                    trackEvent('click', { event_category: 'cta', event_label: 'get_quote_mobile' });
                  }}
                >
                  {t('Plan my trip')}
                </Link>
              </div>
            </div>
          </div>
        </>,
        document.body,
      )}
    </nav>
  );
}

/** Small pulsing dot that marks a featured menu item. */
function HotDot() {
  return (
    <span className="relative flex h-2 w-2" aria-hidden>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral-400 opacity-75 motion-reduce:hidden" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-coral-500" />
    </span>
  );
}
