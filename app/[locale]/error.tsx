'use client';

import { useEffect } from 'react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import ErrorScreen from '@/components/site/ErrorScreen';
import { useI18n } from '@/lib/i18n/client';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useI18n();
  useEffect(() => {
    // The digest matches the server log entry; the message itself stays out of the page.
    console.error('Page error', error.digest ?? '');
  }, [error]);

  return (
    <div className="min-h-screen bg-sand-100">
      <SiteHeader />
      <ErrorScreen
        eyebrow={t('Something went wrong')}
        title={t("Sorry, this page didn't load")}
        body={t("It's a problem on our side, not yours. Try again, and if it keeps happening, send us a message on WhatsApp.")}
        action={
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-white/20 px-6 py-3 font-semibold transition-colors hover:border-saffron-400 hover:text-saffron-300"
          >
            {t('Try again')}
          </button>
        }
      />
      <SiteFooter />
    </div>
  );
}
