import type { Metadata } from 'next';
import SocialKit from '@/components/social/SocialKit';
import { englishOnly } from '@/lib/i18n/server';

// Private tool for the Travilo team: not linked from the site, not in the sitemap, not indexed.
export const metadata: Metadata = {
  title: 'Instagram kit',
  robots: { index: false, follow: false },
};

export default function SocialPage({ params }: { params: { locale: string } }) {
  englishOnly(params.locale);
  return <SocialKit />;
}
