'use client';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import ErrorScreen from '@/components/site/ErrorScreen';
import { useI18n } from '@/lib/i18n/client';

export default function NotFoundPage() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-sand-100">
      <SiteHeader />
      <ErrorScreen
        eyebrow={t('Page not found')}
        title={t("This road doesn't go anywhere")}
        body={t(
          "The page you're looking for has moved or never existed. Try one of these instead, or message us and we'll point you the right way.",
        )}
      />
      <SiteFooter />
    </div>
  );
}
