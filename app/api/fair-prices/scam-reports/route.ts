import { NextResponse } from 'next/server';
import { m } from '@/lib/i18n/mark';
import { publicClient } from '@/lib/supabase/public';

const AREAS = ['Colombo', 'Negombo', 'Kandy', 'Ella', 'South coast', 'Cultural Triangle', 'Anywhere'];

/** A traveller reports a scam. It is saved as pending; a moderator publishes it. */
export async function POST(req: Request) {
  const db = publicClient();
  if (!db) {
    return NextResponse.json({ error: m('Reporting opens soon. Please try again later.') }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: m('Send the report as JSON.') }, { status: 400 });
  }

  const title = String(body.title ?? '').trim();
  const details = String(body.details ?? '').trim();
  const area = String(body.area ?? '');
  // Honeypot: real people never fill the hidden "website" field.
  if (body.website) return NextResponse.json({ ok: true });

  if (title.length < 3 || title.length > 120) {
    return NextResponse.json({ error: m('Give the report a short title (3 to 120 characters).') }, { status: 400 });
  }
  if (details.length > 1000) {
    return NextResponse.json({ error: m('Keep the details under 1,000 characters.') }, { status: 400 });
  }
  if (!AREAS.includes(area)) {
    return NextResponse.json({ error: m('Choose an area from the list.') }, { status: 400 });
  }

  const { error } = await db.from('scams').insert({
    title,
    area,
    body: details || 'No details given.',
    severity: 'med',
    status: 'pending',
  });
  if (error) {
    console.error('Scam report insert failed', error.code);
    return NextResponse.json({ error: m('Could not save the report. Please try again.') }, { status: 500 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
