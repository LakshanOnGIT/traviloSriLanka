'use client';

import { OPEN_COOKIE_SETTINGS } from '@/lib/consent';
import { useI18n } from '@/lib/i18n/client';

export default function CookieSettingsLink({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
      className={className ?? 'font-semibold text-lagoon-700 underline decoration-saffron-400 underline-offset-2 hover:text-lagoon-600'}
    >
      {t('cookie settings')}
    </button>
  );
}
