'use client';
import { useState } from 'react';
import { MessageCircle, Phone, Mail, X, CheckCircle2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { trackFormError } from '@/components/site/AnalyticsEvents';
import FoundViaSelect from '@/components/site/FoundViaSelect';
import { whatsappLink, type EnquiryErrors, type FoundVia } from '@/lib/enquiry';
import { currentVisit } from '@/lib/visit';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'error'; message: string; whatsapp: boolean };

const empty = { name: '', email: '', whatsapp: '', travelDates: '', message: '', foundVia: '' as FoundVia | '' };

const fieldClass = (bad?: string) =>
  `w-full px-4 py-2.5 border-2 rounded-xl focus:ring-2 focus:ring-saffron-400 focus:border-saffron-400 focus:outline-none transition-colors ${
    bad ? 'border-red-400' : 'border-sand-200'
  }`;

export default function EnquiryForm({
  interests,
  onRemoveInterest,
  onSent,
}: {
  interests: string[];
  onRemoveInterest: (item: string) => void;
  onSent: () => void;
}) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const { t, locale } = useI18n();
  // Interests stay English (they are sent to the team); show them translated.
  // 'Cultural Triangle & Coast (7 days)' is translated as a name and its part in brackets.
  const showInterest = (item: string) => {
    const parts = /^(.*) \((.*)\)$/.exec(item);
    return parts ? `${t(parts[1])} (${t(parts[2])})` : t(item);
  };

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof EnquiryErrors]) setErrors({ ...errors, [e.target.name]: undefined });
  };

  const waLink = whatsappLink({ ...form, interests });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const honeypot = (e.currentTarget.elements.namedItem('website') as HTMLInputElement | null)?.value;
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, ...currentVisit(), interests, website: honeypot, language: locale }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        trackEvent('generate_lead', { event_category: 'engagement', event_label: 'inquiry_form', interests: interests.length });
        setStatus({ kind: 'sent' });
        return;
      }
      if (json.fields) setErrors(json.fields);
      trackFormError('enquiry', json.fields ? 'fields' : `status_${res.status}`);
      setStatus({
        kind: 'error',
        // Messages stay English here (the API's are marked with m() too) and are shown as t(message).
        message: json.error || m('We could not send your enquiry. Please try again.'),
        whatsapp: json.fallback === 'whatsapp' || res.status >= 500 || res.status === 429,
      });
    } catch {
      trackFormError('enquiry', 'offline');
      setStatus({ kind: 'error', message: m('You seem to be offline. Check your connection, or send the enquiry on WhatsApp.'), whatsapp: true });
    }
  }

  if (status.kind === 'sent') {
    return (
      <div className="bg-white rounded-3xl shadow-lift p-6 sm:p-8 grid gap-4" role="status">
        <CheckCircle2 size={40} className="text-lagoon-600" />
        <h2 className="font-display text-2xl font-extrabold text-ink">{t('Thank you, {name}', { name: form.name.split(' ')[0] })}</h2>
        <p className="text-ink">
          {t('We have your enquiry and will reply on WhatsApp or email within 3 hours. For anything urgent, message us on WhatsApp.')}
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-lagoon-600 text-white font-semibold hover:bg-lagoon-700"
            onClick={() => trackEvent('click', { event_category: 'contact_form', event_label: 'whatsapp_after_send' })}
          >
            <MessageCircle size={18} /> {t('Message us on WhatsApp')}
          </a>
          <button
            className="px-4 py-2.5 rounded-md border-2 border-sand-200 text-lagoon-700 font-semibold hover:border-saffron-400"
            onClick={() => {
              setForm(empty);
              onSent();
              setStatus({ kind: 'idle' });
            }}
          >
            {t('Send another enquiry')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-lift p-6 sm:p-8">
      <h2 className="font-display text-2xl font-extrabold text-ink mb-2">{t('Get a free quote')}</h2>
             <p className="text-sm text-gray-600 mb-4">{t('Tell us about your trip. We reply on WhatsApp or email within 3 hours.')}</p>

      <form data-form="enquiry" onSubmit={submit} className="space-y-4" noValidate>
        {interests.length > 0 && (
          <div>
            <p className="text-sm font-medium text-ink mb-1.5">{t('You are interested in')}</p>
            <ul className="flex flex-wrap gap-2">
              {interests.map((item) => (
                <li key={item} className="inline-flex items-center gap-1 rounded-full bg-saffron-50 text-saffron-800 text-sm font-medium pl-3 pr-1 py-1">
                  {showInterest(item)}
                  <button
                    type="button"
                    onClick={() => onRemoveInterest(item)}
                    className="p-0.5 rounded-full hover:bg-saffron-200"
                    aria-label={t('Remove {item}', { item: showInterest(item) })}
                  >
                    <X size={14} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Field id="enq-name" label={t('Name')} error={errors.name}>
          <input id="enq-name" type="text" name="name" autoComplete="name" required maxLength={100}
                 value={form.name} onChange={set} className={fieldClass(errors.name)} aria-invalid={!!errors.name} />
        </Field>
        <Field id="enq-email" label={t('Email')} error={errors.email}>
          <input id="enq-email" type="email" name="email" autoComplete="email" required maxLength={200}
                 value={form.email} onChange={set} className={fieldClass(errors.email)} aria-invalid={!!errors.email} />
        </Field>
        <Field id="enq-whatsapp" label={t('WhatsApp number')} hint={t('With country code')} error={errors.whatsapp}>
          <input id="enq-whatsapp" type="tel" name="whatsapp" autoComplete="tel" required maxLength={30} placeholder="+44 7700 900123"
                 value={form.whatsapp} onChange={set} className={fieldClass(errors.whatsapp)} aria-invalid={!!errors.whatsapp} />
        </Field>
        <Field id="enq-dates" label={t('Travel dates')} hint={t('Optional')}>
          <input id="enq-dates" type="text" name="travelDates" maxLength={100} placeholder={t('e.g. 10–20 January, 2 adults')}
                 value={form.travelDates} onChange={set} className={fieldClass()} />
        </Field>
        <Field id="enq-message" label={t('Anything else?')} hint={t('Optional')}>
          <textarea id="enq-message" name="message" rows={3} maxLength={2000}
                    placeholder={t('Places you want to see, budget, airport pickup, help with your ETA visa…')}
                    value={form.message} onChange={set} className={fieldClass()} />
        </Field>
        <FoundViaSelect value={form.foundVia} onChange={(foundVia) => setForm({ ...form, foundVia })}
                        className={fieldClass()} labelClassName="text-sm font-medium text-ink" />
        {/* Hidden from people; bots fill it in. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        {status.kind === 'error' && (
          <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800 grid gap-2" role="alert">
            <p>{t(status.message)}</p>
            {status.whatsapp && (
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-md bg-lagoon-600 text-white font-semibold hover:bg-lagoon-700"
                onClick={() => trackEvent('click', { event_category: 'contact_form', event_label: 'whatsapp_fallback' })}
              >
                <MessageCircle size={16} /> {t('Send on WhatsApp')}
              </a>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={status.kind === 'sending'}
          className="w-full bg-saffron-400 text-ink py-3.5 rounded-full hover:bg-saffron-300 font-bold transition-colors flex items-center justify-center gap-2 shadow-md disabled:opacity-60"
        >
          <MessageCircle size={20} />
          {status.kind === 'sending' ? t('Sending…') : t('Send enquiry')}
        </button>
      </form>

      <div className="mt-6 pt-6 border-t border-sand-200">
        <div className="grid grid-cols-2 gap-4">
          <a
            href="tel:+94729889017"
            className="flex items-center justify-center gap-2 bg-lagoon-500 text-white py-3 rounded-md hover:bg-lagoon-700 transition-colors shadow"
            onClick={() => trackEvent('click', { event_category: 'contact_form', event_label: 'call_bottom' })}
          >
            <Phone size={18} />
            <span className="text-sm font-semibold">{t('Call')}</span>
          </a>
          <a
            href="mailto:info@travilosrilanka.com"
            className="flex items-center justify-center gap-2 bg-saffron-400 text-ink py-3 rounded-md hover:bg-saffron-300 transition-colors shadow"
            onClick={() => trackEvent('click', { event_category: 'contact_form', event_label: 'email_bottom' })}
          >
            <Mail size={18} />
            <span className="text-sm font-semibold">{t('Email')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: React.ReactNode }) {
  const { t } = useI18n();
  // label and hint arrive translated; error is an English message from lib/enquiry (marked with m()).
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink mb-1">
        {label} {hint && <span className="font-normal text-gray-500">({hint})</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-700">{t(error)}</p>}
    </div>
  );
}
