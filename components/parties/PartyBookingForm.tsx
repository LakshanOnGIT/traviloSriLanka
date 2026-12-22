'use client';
import { useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { trackFormError } from '@/components/site/AnalyticsEvents';
import FoundViaSelect from '@/components/site/FoundViaSelect';
import { whatsappLink, type EnquiryErrors, type FoundVia } from '@/lib/enquiry';
import { currentVisit } from '@/lib/visit';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import { nextDates, shortDate, weekdayName } from '@/lib/parties/schedule';
import type { PartyEvent, WeeklyParty } from '@/lib/parties/types';

export type PartyChoice = { option: string; date: string };

/** message is English (ours, or the API's m()-marked text); it is shown through t(). */
type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'error'; message: string; whatsapp: boolean };

/** Labels are sent to our team in English; the form shows t(label). */
export const NEEDS = [
  { id: 'ride', label: m('Ride there and back'), hint: m('Driver waits or comes back for you') },
  { id: 'entry', label: m('Entry or table help'), hint: m('We check the list, entry fee or a table') },
  { id: 'tickets', label: m('Tickets'), hint: m('For ticketed events and festivals') },
  { id: 'info', label: m('Just information for now'), hint: m("What's on, where and when") },
] as const;

const empty = { name: '', email: '', whatsapp: '', group: '2', pickup: '', message: '', foundVia: '' as FoundVia | '' };

const field = (bad?: string) =>
  `w-full rounded-xl border-2 px-4 py-2.5 transition-colors focus:border-saffron-400 focus:outline-none focus:ring-2 focus:ring-saffron-400 ${
    bad ? 'border-red-400' : 'border-sand-200'
  }`;

/** Booking request for a party night: goes to the same enquiry inbox as the quote form, marked as a party booking. */
export default function PartyBookingForm({
  parties,
  events,
  poyaDays,
  today,
  choice,
  onChoice,
}: {
  parties: WeeklyParty[];
  events: PartyEvent[];
  poyaDays: string[];
  /** Sri Lanka date; null until the page has loaded in the browser. */
  today: string | null;
  choice: PartyChoice;
  onChoice: (c: PartyChoice) => void;
}) {
  const { t, intl, locale } = useI18n();
  const [form, setForm] = useState(empty);
  const [needs, setNeeds] = useState<string[]>(['ride']);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const party = choice.option.startsWith('p:') ? parties.find((p) => `p:${p.id}` === choice.option) : undefined;
  const event = choice.option.startsWith('e:') ? events.find((e) => `e:${e.id}` === choice.option) : undefined;
  const dates = party && today ? nextDates(party, today, poyaDays, 6) : [];

  // What we send stays English: the request goes to our team.
  const whatLabel = party ? `${party.name} (${party.venue})` : event ? event.name : 'Not sure yet, please suggest one';
  const whenLabel = event?.start ? shortDate(event.start) : choice.date ? shortDate(choice.date) : 'Not decided';
  const needLabels = NEEDS.filter((n) => needs.includes(n.id)).map((n) => n.label);

  const payload = {
    source: 'parties' as const,
    name: form.name,
    email: form.email,
    whatsapp: form.whatsapp,
    travelDates: whenLabel,
    interests: [`Party: ${whatLabel}`, ...needLabels],
    message: [`Group size: ${form.group || 'not given'}`, form.pickup && `Pickup: ${form.pickup}`, form.message].filter(Boolean).join('\n'),
    language: locale,
    foundVia: form.foundVia,
  };
  const waLink = whatsappLink(payload);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof EnquiryErrors]) setErrors({ ...errors, [e.target.name]: undefined });
  };
  const toggleNeed = (id: string) => setNeeds((n) => (n.includes(id) ? n.filter((x) => x !== id) : [...n, id]));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const honeypot = (e.currentTarget.elements.namedItem('website') as HTMLInputElement | null)?.value;
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, ...currentVisit(), website: honeypot }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        trackEvent('generate_lead', { event_category: 'parties', event_label: choice.option || 'any' });
        setStatus({ kind: 'sent' });
        return;
      }
      if (json.fields) setErrors(json.fields);
      trackFormError('party', json.fields ? 'fields' : `status_${res.status}`);
      setStatus({
        kind: 'error',
        message: json.error || m('We could not send your request. Please try again.'),
        whatsapp: json.fallback === 'whatsapp' || res.status >= 500 || res.status === 429,
      });
    } catch {
      trackFormError('party', 'offline');
      setStatus({ kind: 'error', message: m('You seem to be offline. Check your connection, or send it on WhatsApp.'), whatsapp: true });
    }
  }

  if (status.kind === 'sent') {
    return (
      <div className="grid gap-4 rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-8" role="status">
        <CheckCircle2 size={40} className="text-lagoon-600" />
        <h3 className="font-display text-2xl font-extrabold">{t('Got it, {name}!', { name: form.name.split(' ')[0] })}</h3>
        <p>
          {t(
            'We’ll confirm on WhatsApp: whether the party is on that night, the entry details and the price of your ride. Nothing is booked or paid until you say yes.',
          )}
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-semibold text-white">
            <MessageCircle size={18} /> {t('Chat with us now')}
          </a>
          <button
            type="button"
            className="rounded-full border-2 border-sand-200 px-5 py-2.5 font-semibold text-lagoon-700 hover:border-saffron-400"
            onClick={() => {
              setForm(empty);
              setStatus({ kind: 'idle' });
            }}
          >
            {t('Book another night')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form data-form="party" onSubmit={submit} noValidate className="grid gap-5 rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 sm:col-span-2">
          <span className="text-sm font-semibold">{t('Which party?')}</span>
          <select
            className={field()}
            value={choice.option}
            onChange={(e) => onChoice({ option: e.target.value, date: '' })}
          >
            <option value="">{t('Not sure yet, suggest one for us')}</option>
            <optgroup label={t('Weekly party nights')}>
              {parties.map((p) => (
                <option key={p.id} value={`p:${p.id}`}>
                  {p.venue}: {t(p.name)} ({p.days.map((d) => weekdayName(d, intl, 'short')).join(' & ')})
                </option>
              ))}
            </optgroup>
            {events.length > 0 && (
              <optgroup label={t('Events and festivals')}>
                {events.map((e) => (
                  <option key={e.id} value={`e:${e.id}`}>
                    {t(e.name)}
                    {e.start
                      ? `, ${shortDate(e.start, intl)}`
                      : e.usually
                        ? `, ${locale === 'en' ? e.usually.toLowerCase() : t(e.usually)}`
                        : ''}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </label>

        {party ? (
          <label className="grid gap-1.5">
            <span className="text-sm font-semibold">{t('Which night?')}</span>
            <select className={field()} value={choice.date} onChange={(e) => onChoice({ ...choice, date: e.target.value })}>
              <option value="">{t('Choose a date')}</option>
              {dates.map((d) => (
                <option key={d.date} value={d.date} disabled={d.poya}>
                  {shortDate(d.date, intl)}
                  {d.poya ? ` ${t('(dry day: no alcohol, usually off)')}` : ''}
                </option>
              ))}
            </select>
          </label>
        ) : event ? (
          <div className="grid gap-1.5">
            <span className="text-sm font-semibold">{t('Date')}</span>
            <p className="rounded-xl bg-sand-100 px-4 py-2.5">
              {event.start ? shortDate(event.start, intl) : event.usually ? t(event.usually) : t('To be announced')}
            </p>
          </div>
        ) : (
          <label className="grid gap-1.5">
            <span className="text-sm font-semibold">{t('Which night?')}</span>
            <input type="date" className={field()} value={choice.date} min={today ?? undefined} onChange={(e) => onChoice({ ...choice, date: e.target.value })} />
          </label>
        )}

        <label className="grid gap-1.5">
          <span className="text-sm font-semibold">{t('How many people?')}</span>
          <input name="group" type="number" min={1} max={40} inputMode="numeric" className={field()} value={form.group} onChange={set} />
        </label>

        <label className="grid gap-1.5 sm:col-span-2">
          <span className="text-sm font-semibold">
            {t('Pick you up from')} <span className="font-normal text-ink-faint">{t('(hotel or area)')}</span>
          </span>
          <input name="pickup" className={field()} placeholder={t('e.g. a guesthouse in Weligama')} value={form.pickup} onChange={set} />
        </label>
      </div>

      <fieldset className="grid gap-2">
        <legend className="mb-2 text-sm font-semibold">{t('What do you need?')}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {NEEDS.map((n) => (
            <label
              key={n.id}
              className={`flex cursor-pointer gap-3 rounded-2xl border-2 p-3 transition-colors ${
                needs.includes(n.id) ? 'border-saffron-400 bg-saffron-50' : 'border-sand-200 hover:border-sand-300'
              }`}
            >
              <input type="checkbox" className="mt-1 accent-saffron-500" checked={needs.includes(n.id)} onChange={() => toggleNeed(n.id)} />
              <span className="leading-tight">
                <span className="block font-semibold">{t(n.label)}</span>
                <span className="text-sm text-ink-soft">{t(n.hint)}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('Your name')} name="name" value={form.name} onChange={set} error={errors.name} autoComplete="name" />
        <Field label={t('Email')} name="email" type="email" value={form.email} onChange={set} error={errors.email} autoComplete="email" />
        <Field
          label={t('WhatsApp number')}
          name="whatsapp"
          type="tel"
          value={form.whatsapp}
          onChange={set}
          error={errors.whatsapp}
          autoComplete="tel"
          placeholder="+44 7700 900123"
        />
        <label className="grid gap-1.5">
          <span className="text-sm font-semibold">
            {t('Anything else?')} <span className="font-normal text-ink-faint">{t('(optional)')}</span>
          </span>
          <input name="message" className={field()} placeholder={t('Birthday, table for 6, vegetarian food…')} value={form.message} onChange={set} />
        </label>
        <FoundViaSelect value={form.foundVia} onChange={(foundVia) => setForm({ ...form, foundVia })} className={field()} labelClassName="text-sm font-semibold" />
      </div>

      {/* Hidden from people; bots fill it in. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <button
        type="submit"
        disabled={status.kind === 'sending'}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-saffron-400 py-3.5 font-bold text-ink shadow-md transition-colors hover:bg-saffron-300 disabled:opacity-60"
      >
        <Send size={18} /> {status.kind === 'sending' ? t('Sending…') : t('Send booking request')}
      </button>
      <p className="-mt-2 text-center text-sm text-ink-soft">{t('Free to ask. We confirm everything on WhatsApp before you pay anything.')}</p>

      {status.kind === 'error' && (
        <div className="grid gap-3 rounded-2xl bg-coral-50 p-4" role="alert">
          <p className="font-semibold text-coral-700">{t(status.message)}</p>
          {status.whatsapp && (
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-semibold text-white">
              <MessageCircle size={18} /> {t('Send it on WhatsApp')}
            </a>
          )}
        </div>
      )}
    </form>
  );
}

/** label arrives translated; error is the API's English message, shown through t(). */
function Field({
  label,
  error,
  ...input
}: { label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const { t } = useI18n();
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-semibold">{label}</span>
      <input className={field(error)} aria-invalid={!!error} {...input} />
      {error && <span className="text-sm text-red-600">{t(error)}</span>}
    </label>
  );
}
