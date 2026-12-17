'use client';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import { useI18n } from '@/lib/i18n/client';

// Shared body for the 404 and error pages: a short message and the ways back.
// eyebrow, title and body arrive translated.
export default function ErrorScreen({
  eyebrow,
  title,
  body,
  action,
}: {
  eyebrow: string;
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  const { t, href } = useI18n();
  return (
    <main className="relative overflow-hidden bg-lagoon-900 text-white">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-lagoon-500/25 blur-3xl" />
      <div className="relative mx-auto grid min-h-[60vh] max-w-3xl content-center gap-5 px-4 py-20 sm:px-6">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-saffron-400">{eyebrow}</span>
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        <p className="max-w-xl text-lg text-lagoon-100/85">{body}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          {action}
          <Link
            href={href('/')}
            className="rounded-full bg-saffron-400 px-6 py-3 font-bold text-ink transition-colors hover:bg-saffron-300"
          >
            {t('Back to the home page')}
          </Link>
          <a
            href={`https://wa.me/${TRAVILO_WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold transition-colors hover:border-saffron-400 hover:text-saffron-300"
          >
            <MessageCircle size={18} /> {t('Ask us on WhatsApp')}
          </a>
        </div>
        <nav aria-label={t('Popular pages')} className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-lagoon-100/75">
          <Link href={href('/#tours')} className="hover:text-saffron-300">{t('Tours')}</Link>
          <Link href={href('/transfers')} className="hover:text-saffron-300">{t('Airport transfers')}</Link>
          <Link href={href('/destinations')} className="hover:text-saffron-300">{t('Destinations')}</Link>
          <Link href={href('/fair-prices')} className="hover:text-saffron-300">{t('Fair prices')}</Link>
        </nav>
      </div>
    </main>
  );
}
