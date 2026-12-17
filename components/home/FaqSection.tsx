'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import FaqList from '@/components/site/FaqList';
import { useI18n } from '@/lib/i18n/client';
import SectionHeading from './SectionHeading';
import { translatedFaqs } from './faqs';

export default function FaqSection() {
  const { t, href } = useI18n();
  return (
    <section id="faq" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:px-8">
        <div className="grid content-start gap-6">
          <SectionHeading eyebrow={t('Questions')} title={t('Planning a trip to Sri Lanka?')} intro={t('Straight answers to what travellers ask us most.')} />
          <div className="grid gap-2 text-sm">
            <Link href={href('/sri-lanka-travel-guide')} className="inline-flex items-center gap-1.5 font-bold text-lagoon-700 hover:text-lagoon-600">
              {t('Sri Lanka travel guide')} <ArrowRight size={15} />
            </Link>
            <Link href={href('/best-time-to-visit-sri-lanka')} className="inline-flex items-center gap-1.5 font-bold text-lagoon-700 hover:text-lagoon-600">
              {t('Best time to visit, month by month')} <ArrowRight size={15} />
            </Link>
            <Link href={href('/destinations')} className="inline-flex items-center gap-1.5 font-bold text-lagoon-700 hover:text-lagoon-600">
              {t('Destination guides')} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
        <FaqList faqs={translatedFaqs(t)} />
      </div>
    </section>
  );
}
