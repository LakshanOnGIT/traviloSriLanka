'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, CheckCircle2, Clock, MessageCircle, Send } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { trackFormError } from '@/components/site/AnalyticsEvents';
import FoundViaSelect from '@/components/site/FoundViaSelect';
import { whatsappLink, type EnquiryErrors, type FoundVia } from '@/lib/enquiry';
import { currentVisit } from '@/lib/visit';
import { colomboToday } from '@/lib/parties/schedule';
import { useI18n } from '@/lib/i18n/client';
import { m } from '@/lib/i18n/mark';
import { INCLUDED, VEHICLES, localRouteLabel, routeById, routeLabel, routePath, routeVehicles, routes, transferPrice, type VehicleKind } from '@/lib/transfers/routes';
import { hasTripDetails, readPrefill } from '@/lib/transfers/prefill';

// What the form sends (route label, vehicle, notes) stays English for our team; only what the
// visitor sees is translated. Error messages are kept in English and shown with t().
type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string; whatsapp: boolean };

const empty = { date: '', time: '', returnDate: '', flight: '', people: '2', bags: '2', pickup: '', dropoff: '', name: '', email: '', whatsapp: '', notes: '', foundVia: '' as FoundVia | '' };

const field = (bad?: string) =>
  `w-full rounded-xl border-2 px-4 py-2.5 transition-colors focus:border-saffron-400 focus:outline-none focus:ring-2 focus:ring-saffron-400 ${
    bad ? 'border-red-400' : 'border-sand-200'
  }`;

const scrollToForm = () => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

/** Price table and booking form for fixed-price transfers. */
export default function TransfersApp() {
  const { t, locale, href } = useI18n();
  const [routeId, setRouteId] = useState(routes[0].id);
  const [picked, setVehicle] = useState<VehicleKind>('car');
  const [returnTrip, setReturnTrip] = useState(false);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [today, setToday] = useState<string | undefined>(undefined);

  const [prefilled, setPrefilled] = useState(false);

  // Booking links fill the form in (lib/transfers/prefill.ts): guides and the home page send the
  // route and vehicle; AI assistants and partners may add the date, time, flight, people and hotels.
  useEffect(() => {
    const todayDate = colomboToday().date;
    setToday(todayDate);
    const q = new URLSearchParams(window.location.search);
    const p = readPrefill(q, todayDate);
    if (p.route) setRouteId(p.route);
    if (p.vehicle) setVehicle(p.vehicle);
    if (p.returnTrip) setReturnTrip(true);
    if (!hasTripDetails(p)) return;
    setForm((f) => ({
      ...f,
      ...Object.fromEntries((['date', 'time', 'returnDate', 'flight', 'people', 'bags', 'pickup', 'dropoff', 'notes'] as const).flatMap((k) => (p[k] ? [[k, p[k]]] : []))),
    }));
    setPrefilled(true);
    trackEvent('booking_link_open', { event_category: 'transfers', event_label: p.route ?? 'none', link_source: q.get('utm_source') ?? 'direct' });
  }, []);

  const route = routeById(routeId);
  // The Premium SUV is offered on some routes only: on any other route the form falls back to the car.
  const vehicles: VehicleKind[] = route ? routeVehicles(route) : ['car', 'van'];
  const vehicle: VehicleKind = vehicles.includes(picked) ? picked : 'car';
  const price = route ? transferPrice(route, vehicle, returnTrip) : null;

  const choose = (id: string, v: VehicleKind) => {
    setRouteId(id);
    setVehicle(v);
    trackEvent('click', { event_category: 'transfers', event_label: `${id}_${v}` });
    scrollToForm();
  };

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof EnquiryErrors]) setErrors({ ...errors, [e.target.name]: undefined });
  };

  const what = route
    ? `${routeLabel(route)}, ${VEHICLES[vehicle].label.toLowerCase()}${returnTrip ? ', return trip' : ''}, ${price ? `USD ${price}` : 'please quote'}`
    : 'Another route (please quote)';
  const payload = {
    source: 'transfers' as const,
    language: locale,
    name: form.name,
    email: form.email,
    whatsapp: form.whatsapp,
    travelDates: [form.date && `${form.date}${form.time ? ` at ${form.time}` : ''}`, returnTrip && form.returnDate && `return ${form.returnDate}`].filter(Boolean).join(', '),
    interests: [`Transfer: ${what}`],
    foundVia: form.foundVia,
    message: [
      form.flight && `Flight: ${form.flight}`,
      `People: ${form.people || 'not given'}, bags: ${form.bags || 'not given'}`,
      form.pickup && `Pickup: ${form.pickup}`,
      form.dropoff && `Drop-off: ${form.dropoff}`,
      form.notes,
    ]
      .filter(Boolean)
      .join('\n'),
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const honeypot = (e.currentTarget.elements.namedItem('website') as HTMLInputElement | null)?.value;
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...payload, ...currentVisit(), website: honeypot }) });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        trackEvent('generate_lead', { event_category: 'transfers', event_label: routeId, value: price ?? 0 });
        setStatus({ kind: 'sent' });
        return;
      }
      if (json.fields) setErrors(json.fields);
      trackFormError('transfer', json.fields ? 'fields' : `status_${res.status}`);
      setStatus({ kind: 'error', message: json.error || m('We could not send your booking. Please try again.'), whatsapp: json.fallback === 'whatsapp' || res.status >= 500 || res.status === 429 });
    } catch {
      trackFormError('transfer', 'offline');
      setStatus({ kind: 'error', message: m('You seem to be offline. Check your connection, or send it on WhatsApp.'), whatsapp: true });
    }
  }

  return (
    <>
      {/* Price table */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-2">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{t('Transfer prices')}</h2>
          <p className="text-ink-soft">
            {t('Per vehicle, one way, all-inclusive. Car: {car}. Van: {van}.', { car: t(VEHICLES.car.seats), van: t(VEHICLES.van.seats) })}
          </p>
          <p className="text-ink-soft">{t('New on the south coast: Premium SUV, {suv}. Price on request: choose “Ask” and we’ll quote.', { suv: t(VEHICLES.suv.seats) })}</p>
        </div>
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[720px] overflow-hidden rounded-2xl bg-white text-left shadow-card ring-1 ring-sand-200">
            <thead className="bg-lagoon-900 text-sm text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">{t('Route')}</th>
                <th className="px-4 py-3 font-semibold">{t('Time')}</th>
                <th className="px-4 py-3 text-right font-semibold">{t(VEHICLES.car.label)}</th>
                <th className="px-4 py-3 text-right font-semibold">{t(VEHICLES.van.label)}</th>
                <th className="px-4 py-3 text-right font-semibold">{t(VEHICLES.suv.label)}</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((r) => (
                <tr key={r.id} className="border-t border-sand-200">
                  <td className="px-4 py-3">
                    <Link href={href(routePath(r))} className="block font-semibold text-ink underline decoration-sand-300 underline-offset-4 hover:text-lagoon-700 hover:decoration-lagoon-600">
                      {t(r.to)}
                    </Link>
                    <span className="text-sm text-ink-faint">{t('from {place}', { place: t(r.from) })}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm text-ink-soft">
                    <Clock size={14} className="mr-1 inline text-saffron-600" />
                    {/* English drops the leading "about" here; a translation is shown as written. */}
                    {t(r.time).replace(/^about /, '')}
                  </td>
                  {(['car', 'van', 'suv'] as const).map((v) => {
                    if (v === 'suv') {
                      if (!r.suv)
                        return (
                          <td key={v} className="px-4 py-3 text-right text-ink-faint" aria-label={t('Not offered on this route')}>
                            –
                          </td>
                        );
                      return (
                        <td key={v} className="px-4 py-3 text-right">
                          <button
                            onClick={() => choose(r.id, v)}
                            className="rounded-full px-3.5 py-1.5 font-semibold text-lagoon-700 ring-1 ring-lagoon-300 transition-colors hover:bg-saffron-400 hover:text-ink hover:ring-saffron-400"
                            aria-label={t('Ask for a Premium SUV price for {route}', { route: localRouteLabel(r, t) })}
                          >
                            {t('Ask')}
                          </button>
                        </td>
                      );
                    }
                    const one = r[v];
                    if (!one)
                      return (
                        <td key={v} className="px-4 py-3 text-right text-ink-faint" aria-label={t('Not offered on this route')}>
                          –
                        </td>
                      );
                    return (
                      <td key={v} className="px-4 py-3 text-right">
                        <button
                          onClick={() => choose(r.id, v)}
                          className="rounded-full bg-lagoon-50 px-3.5 py-1.5 font-display font-extrabold tabular-nums text-lagoon-700 transition-colors hover:bg-saffron-400 hover:text-ink"
                          aria-label={
                            v === 'car'
                              ? t('Book {route} by car for USD {price}', { route: localRouteLabel(r, t), price: one })
                              : t('Book {route} by van for USD {price}', { route: localRouteLabel(r, t), price: one })
                          }
                        >
                          {t('USD {price}', { price: one })}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-ink-soft">
          {t('Another route, a day trip or several days with a driver? Choose “Another route” in the form and we’ll send a price.')}
        </p>
      </section>

      {/* What's included + booking form */}
      <section id="book" className="scroll-mt-24 bg-lagoon-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="grid content-start gap-5">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{t('Book your transfer')}</h2>
            <p className="text-ink-soft">{t('Send the details; we confirm on WhatsApp within 3 hours (7 am to 9 pm) with your driver. Nothing to pay until the trip.')}</p>
            <ul className="grid gap-2.5">
              {INCLUDED.map((i) => (
                <li key={i} className="flex gap-3 text-ink">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lagoon-600 text-white">
                    <Check size={12} />
                  </span>
                  {t(i)}
                </li>
              ))}
            </ul>
          </div>

          {status.kind === 'sent' ? (
            <div className="grid content-start gap-4 rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-8" role="status">
              <CheckCircle2 size={40} className="text-lagoon-600" />
              <h3 className="font-display text-2xl font-extrabold">{t('Thanks, {name}!', { name: form.name.split(' ')[0] })}</h3>
              <p>{t('We’ll confirm your transfer on WhatsApp and send your driver’s details the day before.')}</p>
              <a href={whatsappLink(payload)} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-semibold text-white">
                <MessageCircle size={18} /> {t('Chat with us now')}
              </a>
            </div>
          ) : (
            <form data-form="transfer" onSubmit={submit} noValidate className="grid gap-5 rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-8">
              {prefilled && (
                <p className="rounded-2xl bg-saffron-50 px-4 py-3 text-sm text-ink" role="status">
                  {t('We’ve filled in your trip from the link. Check the details, add your name and contact, then send.')}
                </p>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 sm:col-span-2">
                  <span className="text-sm font-semibold">{t('Route')}</span>
                  <select className={field()} value={routeId} onChange={(e) => setRouteId(e.target.value)}>
                    {routes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {localRouteLabel(r, t)}
                      </option>
                    ))}
                    <option value="other">{t('Another route (we’ll quote)')}</option>
                  </select>
                </label>
                <fieldset className="grid gap-1.5">
                  <legend className="mb-1.5 text-sm font-semibold">{t('Vehicle')}</legend>
                  <div className="flex gap-2">
                    {vehicles.map((v) => (
                      <button
                        type="button"
                        key={v}
                        onClick={() => setVehicle(v)}
                        aria-pressed={vehicle === v}
                        className={`flex-1 rounded-xl border-2 px-3 py-2 text-sm font-semibold ${vehicle === v ? 'border-saffron-400 bg-saffron-50' : 'border-sand-200'}`}
                      >
                        {t(VEHICLES[v].label)}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <label className="flex items-center gap-3 self-end rounded-xl border-2 border-sand-200 px-4 py-2.5">
                  <input type="checkbox" className="accent-saffron-500" checked={returnTrip} onChange={(e) => setReturnTrip(e.target.checked)} />
                  <span className="text-sm font-semibold">{t('Return trip too')}</span>
                </label>
                <Input label={t('Pickup date')} name="date" type="date" min={today} value={form.date} onChange={set} />
                <Input label={t('Pickup time or flight arrival')} name="time" type="time" value={form.time} onChange={set} />
                {returnTrip && <Input label={t('Return date')} name="returnDate" type="date" min={form.date || today} value={form.returnDate} onChange={set} />}
                <Input label={t('Flight number (optional)')} name="flight" value={form.flight} onChange={set} placeholder={t('e.g. UL 504')} />
                <Input label={t('People')} name="people" type="number" min={1} max={14} value={form.people} onChange={set} />
                <Input label={t('Large bags')} name="bags" type="number" min={0} max={14} value={form.bags} onChange={set} />
                <Input label={t('Pickup address or hotel')} name="pickup" value={form.pickup} onChange={set} placeholder={t('Airport arrivals, or your hotel')} />
                <Input label={t('Drop-off address or hotel')} name="dropoff" value={form.dropoff} onChange={set} />
                <Input label={t('Your name')} name="name" value={form.name} onChange={set} error={errors.name && t(errors.name)} autoComplete="name" />
                <Input label={t('Email')} name="email" type="email" value={form.email} onChange={set} error={errors.email && t(errors.email)} autoComplete="email" />
                <Input label={t('WhatsApp number')} name="whatsapp" type="tel" value={form.whatsapp} onChange={set} error={errors.whatsapp && t(errors.whatsapp)} autoComplete="tel" placeholder="+44 7700 900123" />
                <Input label={t('Anything else? (optional)')} name="notes" value={form.notes} onChange={set} placeholder={t('Child seat, extra stop, late arrival…')} />
                <FoundViaSelect value={form.foundVia} onChange={(foundVia) => setForm({ ...form, foundVia })} className={field()} labelClassName="text-sm font-semibold" />
              </div>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

              <div className="flex items-center justify-between gap-4 rounded-2xl bg-sand-100 px-5 py-4">
                <span className="text-sm text-ink-soft">
                  {route
                    ? returnTrip
                      ? t('{vehicle}, both ways', { vehicle: t(VEHICLES[vehicle].label) })
                      : t('{vehicle}, one way', { vehicle: t(VEHICLES[vehicle].label) })
                    : t('Price on request')}
                </span>
                <span className="font-display text-2xl font-extrabold text-lagoon-700">{price ? t('USD {price}', { price }) : t('We’ll quote')}</span>
              </div>
              <button
                type="submit"
                disabled={status.kind === 'sending'}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-saffron-400 py-3.5 font-bold text-ink shadow-md transition-colors hover:bg-saffron-300 disabled:opacity-60"
              >
                <Send size={18} /> {status.kind === 'sending' ? t('Sending…') : t('Send booking request')}
              </button>
              <p className="-mt-2 text-center text-sm text-ink-soft">{t('Free cancellation up to 48 hours before pickup. Pay the driver at the end of the trip.')}</p>
              {status.kind === 'error' && (
                <div className="grid gap-3 rounded-2xl bg-coral-50 p-4" role="alert">
                  <p className="font-semibold text-coral-700">{t(status.message)}</p>
                  {status.whatsapp && (
                    <a href={whatsappLink(payload)} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-semibold text-white">
                      <MessageCircle size={18} /> {t('Send it on WhatsApp')}
                    </a>
                  )}
                </div>
              )}
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function Input({ label, error, ...input }: { label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-semibold">{label}</span>
      <input className={field(error)} aria-invalid={!!error} {...input} />
      {error && <span className="text-sm text-red-600">{error}</span>}
    </label>
  );
}
