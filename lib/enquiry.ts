// Enquiry validation and the WhatsApp fallback, shared by the form and the API route.
// Messages for the visitor are marked with m(); the form shows t(message). The email and the
// WhatsApp text go to our team and stay English.
import { DEFAULT_LOCALE, LOCALE_NAMES, isLocale, type Locale } from './i18n/config';
import { m } from './i18n/mark';

export const TRAVILO_WHATSAPP = '94729889017'; // wa.me wants digits only, no "+"

/** Which form sent it: the home page quote form, the beach party booking form or the transfer booking form. */
export type EnquirySource = 'home' | 'parties' | 'transfers';

export const SOURCE_LABEL: Record<EnquirySource, string> = { home: 'New enquiry', parties: 'Party booking', transfers: 'Transfer booking' };

/** Answers to "How did you find us?". The form shows t(label); our team gets the English label. */
export const FOUND_VIA = [
  { id: 'google', label: m('Google search or Maps') },
  { id: 'instagram', label: m('Instagram') },
  { id: 'facebook', label: m('Facebook') },
  { id: 'tiktok', label: m('TikTok') },
  { id: 'ai', label: m('ChatGPT or another AI assistant') },
  { id: 'friend', label: m('Friend or family') },
  { id: 'partner', label: m('Hotel, guesthouse or driver') },
  { id: 'returning', label: m('I have travelled with you before') },
  { id: 'other', label: m('Somewhere else') },
] as const;

export type FoundVia = (typeof FOUND_VIA)[number]['id'];

export type Enquiry = {
  source: EnquirySource;
  name: string;
  email: string;
  whatsapp: string;
  travelDates: string;
  message: string;
  interests: string[];
  /** Language of the site the visitor used, so the team knows which language to reply in. 'en' when missing. */
  language?: Locale;
  /** The visitor's own answer to "How did you find us?"; '' when they skipped it. */
  foundVia?: FoundVia | '';
  /** First page of the visit and the site that sent them (lib/visit.ts). */
  landingPage?: string;
  referrer?: string;
};

export type EnquiryErrors = Partial<Record<Exclude<keyof Enquiry, 'source' | 'language' | 'foundVia' | 'landingPage' | 'referrer'>, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9 ()-]{7,20}$/;
const PAGE = /^\/[^\s]*$/;
const HOST = /^[a-z0-9.-]+$/i;

const foundViaLabel = (id?: string) => FOUND_VIA.find((o) => o.id === id)?.label;

/** Trims and checks an enquiry. Returns the clean value or field errors written for the visitor. */
export function validateEnquiry(raw: Record<string, unknown>): { value?: Enquiry; errors: EnquiryErrors } {
  const str = (k: string, max: number) => String(raw[k] ?? '').trim().slice(0, max);
  const value: Enquiry = {
    source: raw.source === 'parties' || raw.source === 'transfers' ? raw.source : 'home',
    name: str('name', 100),
    email: str('email', 200),
    whatsapp: str('whatsapp', 30),
    travelDates: str('travelDates', 100),
    message: str('message', 2000),
    interests: Array.isArray(raw.interests)
      ? raw.interests.map((i) => String(i).trim().slice(0, 100)).filter(Boolean).slice(0, 10)
      : [],
    language: isLocale(raw.language) ? raw.language : DEFAULT_LOCALE,
    // Extra information for us, never a reason to refuse an enquiry: anything odd is dropped.
    foundVia: FOUND_VIA.find((o) => o.id === raw.foundVia)?.id ?? '',
    landingPage: PAGE.test(str('landingPage', 200)) ? str('landingPage', 200) : '',
    referrer: HOST.test(str('referrer', 100)) ? str('referrer', 100) : '',
  };
  const errors: EnquiryErrors = {};
  if (value.name.length < 2) errors.name = m('Enter your name.');
  if (!EMAIL.test(value.email)) errors.email = m('Enter an email address like name@example.com.');
  if (!PHONE.test(value.whatsapp)) errors.whatsapp = m('Enter your WhatsApp number with the country code, e.g. +44 7700 900123.');
  return Object.keys(errors).length ? { errors } : { value, errors };
}

/** English name of each language, for the note to our team. */
const REPLY_IN: Record<Locale, string> = { en: 'English', de: 'German', ru: 'Russian', fr: 'French', pl: 'Polish' };

/** Plain-text summary used for the email and the WhatsApp message. */
export function enquiryText(e: Enquiry): string {
  return [
    e.source === 'parties' && 'Beach party booking request',
    e.source === 'transfers' && 'Transfer booking request',
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    `WhatsApp: ${e.whatsapp}`,
    e.travelDates && `Travel dates: ${e.travelDates}`,
    e.interests.length > 0 && `Interested in: ${e.interests.join(', ')}`,
    e.message && `Message: ${e.message}`,
    e.language && e.language !== DEFAULT_LOCALE && `Site language: ${LOCALE_NAMES[e.language]} (reply in ${REPLY_IN[e.language]} if you can)`,
    foundViaLabel(e.foundVia) && `Found us through: ${foundViaLabel(e.foundVia)}`,
    e.landingPage && `First page visited: ${e.landingPage}`,
    e.referrer && `Came from: ${e.referrer}`,
  ]
    .filter(Boolean)
    .join('\n');
}

/** wa.me link that opens WhatsApp with the enquiry already typed. */
export function whatsappLink(e: Partial<Enquiry>): string {
  const lines = [
    e.source === 'parties'
      ? 'Hi Travilo, I would like to book a beach party night.'
      : e.source === 'transfers'
        ? 'Hi Travilo, I would like to book a transfer.'
        : 'Hi Travilo, I would like a quote.',
    e.name && `Name: ${e.name}`,
    e.travelDates && `Travel dates: ${e.travelDates}`,
    e.interests?.length ? `Interested in: ${e.interests.join(', ')}` : '',
    e.message && e.message,
    foundViaLabel(e.foundVia) && `Found you through: ${foundViaLabel(e.foundVia)}`,
  ].filter(Boolean);
  return `https://wa.me/${TRAVILO_WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
}
