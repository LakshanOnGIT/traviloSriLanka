'use client';
import Image from 'next/image';
import { Check, Mail, MessageCircle, Phone, Plus } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import EnquiryForm from '@/components/site/EnquiryForm';
import { useI18n } from '@/lib/i18n/client';
import SectionHeading from './SectionHeading';
import { customPackages } from './data';

export default function ContactSection({
  interests,
  onToggle,
  onRemove,
  onSent,
}: {
  interests: string[];
  onToggle: (item: string) => void;
  onRemove: (item: string) => void;
  onSent: () => void;
}) {
  const { t } = useI18n();
  return (
    <section id="contact" className="scroll-mt-20 bg-lagoon-900 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:px-8">
        <div className="grid content-start gap-8">
          <SectionHeading
            dark
            eyebrow={t('Plan your trip')}
            title={t('Tell us what you would love to see')}
            intro={t('Pick a few ideas below or just write to us. A local expert replies with a route and a price within 3 hours.')}
          />

          <div className="grid gap-3">
            {customPackages.map((pkg) => {
              // pkg.title is the English value sent to our team; only the display is translated.
              const added = interests.includes(pkg.title);
              return (
                <div key={pkg.title} className="flex items-center gap-4 rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                    <Image src={pkg.image} alt={t(pkg.title)} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-white">{t(pkg.title)}</h3>
                    <p className="text-xs font-semibold text-saffron-300">{t(pkg.subtitle)}</p>
                    <p className="mt-0.5 hidden text-sm text-lagoon-100/75 sm:block">{t(pkg.description)}</p>
                  </div>
                  <button
                    aria-pressed={added}
                    aria-label={added ? t('Remove {item} from your enquiry', { item: t(pkg.title) }) : t('Add {item} to your enquiry', { item: t(pkg.title) })}
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors ${
                      added ? 'bg-saffron-400 text-ink' : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                    onClick={() => {
                      trackEvent('click', { event_category: 'package', event_label: added ? 'remove_from_custom' : 'add_to_custom', package: pkg.title });
                      onToggle(pkg.title);
                    }}
                  >
                    {added ? <Check size={18} /> : <Plus size={18} />}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <QuickLink href={`https://wa.me/${TRAVILO_WHATSAPP}`} external icon={<MessageCircle size={18} />} label="WhatsApp" sub={t('Fastest reply')} track="whatsapp_main" />
            <QuickLink href="tel:+94729889017" icon={<Phone size={18} />} label={t('Call')} sub="+94 72 988 9017" track="call_main" />
            <QuickLink href="mailto:info@travilosrilanka.com" icon={<Mail size={18} />} label={t('Email')} sub="info@travilosrilanka.com" track="email_main" />
          </div>
        </div>

        <div id="enquiry" className="scroll-mt-24">
          <EnquiryForm interests={interests} onRemoveInterest={onRemove} onSent={onSent} />
        </div>
      </div>
    </section>
  );
}

function QuickLink({ href, icon, label, sub, track, external }: {
  href: string; icon: React.ReactNode; label: string; sub: string; track: string; external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="flex items-center gap-3 rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/10 transition-colors hover:bg-white/10"
      onClick={() => trackEvent('click', { event_category: 'shortcut', event_label: track })}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-saffron-400 text-ink">{icon}</span>
      <span className="min-w-0 leading-tight">
        <span className="block font-semibold text-white">{label}</span>
        <span className="block truncate text-xs text-lagoon-100/70">{sub}</span>
      </span>
    </a>
  );
}
