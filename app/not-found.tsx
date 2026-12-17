import type { Metadata } from 'next';
import Document from '@/components/site/Document';
import NotFoundPage from '@/components/site/NotFoundPage';

// For addresses outside every language tree (app/[locale]/not-found.tsx handles the rest).
export const metadata: Metadata = {
  title: 'Page not found | Travilo',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Document locale="en">
      <NotFoundPage />
    </Document>
  );
}
