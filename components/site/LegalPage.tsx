import { getI18n } from '@/lib/i18n/server';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

// Shared frame for the Privacy and Terms pages: a short header and readable prose.
// title, updated and intro arrive from the page (the legal pages are English only).
export default function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: string;
  children: React.ReactNode;
}) {
  const { t } = getI18n();
  return (
    <div className="min-h-screen bg-sand-100">
      <SiteHeader />
      <header className="bg-lagoon-900 text-white">
        <div className="mx-auto grid max-w-3xl gap-3 px-4 py-12 sm:px-6 sm:py-16">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-saffron-400">{t('Last updated {date}', { date: updated })}</span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
          <p className="max-w-2xl text-lg text-lagoon-100/85">{intro}</p>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <article className="legal grid gap-4 rounded-3xl bg-white p-6 text-ink-soft shadow-lift sm:p-10">{children}</article>
      </main>
      <SiteFooter />
    </div>
  );
}
