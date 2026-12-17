import { NextResponse } from 'next/server';
import { sendToInbox } from '@/lib/mailer';
import { publicClient } from '@/lib/supabase/public';
import { SOURCE_LABEL, enquiryText, validateEnquiry, type Enquiry } from '@/lib/enquiry';
import { m } from '@/lib/i18n/mark';

export const runtime = 'nodejs';

// Error messages are English, marked with m(); the forms show t(error) in the visitor's language.
// The enquiry's language goes in the email only (the enquiries table has no language column).

// Simple per-IP limit: 5 enquiries per 10 minutes per server process.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

async function saveToDatabase(e: Enquiry): Promise<'saved' | 'off' | 'failed'> {
  const db = publicClient();
  if (!db) return 'off';
  const { error } = await db.from('enquiries').insert({
    name: e.name,
    email: e.email,
    whatsapp: e.whatsapp,
    travel_dates: e.travelDates || null,
    message: e.message || null,
    interests: e.interests,
    source: e.source,
  });
  if (error) {
    console.error('Enquiry: database insert failed', error.code);
    return 'failed';
  }
  return 'saved';
}

function sendEmail(e: Enquiry) {
  return sendToInbox({
    subject: `${SOURCE_LABEL[e.source]} from ${e.name}`,
    text: `${enquiryText(e)}

Reply to this email to answer the traveller.`,
    replyTo: e.email,
  });
}

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) {
    return NextResponse.json(
      { error: m('You have sent several enquiries in a short time. Please wait a few minutes, or message us on WhatsApp.') },
      { status: 429 },
    );
  }

  let raw: Record<string, unknown>;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: m('Send the enquiry as JSON.') }, { status: 400 });
  }
  // Honeypot: real visitors never fill the hidden "website" field.
  if (raw.website) return NextResponse.json({ ok: true });

  const { value, errors } = validateEnquiry(raw);
  if (!value) return NextResponse.json({ error: m('Check the highlighted fields.'), fields: errors }, { status: 400 });

  const [saved, emailed] = await Promise.all([saveToDatabase(value), sendEmail(value)]);

  if (saved === 'saved' || emailed === 'sent') return NextResponse.json({ ok: true }, { status: 201 });
  if (saved === 'off' && emailed === 'off') {
    return NextResponse.json(
      { error: m('Online enquiries are not switched on yet. Send your enquiry on WhatsApp instead.'), fallback: 'whatsapp' },
      { status: 503 },
    );
  }
  return NextResponse.json(
    { error: m('We could not send your enquiry. Please send it on WhatsApp instead.'), fallback: 'whatsapp' },
    { status: 502 },
  );
}
