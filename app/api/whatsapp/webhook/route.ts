// WhatsApp Cloud API webhook: Meta calls this URL for every message a guest sends to the business
// number. GET answers Meta's one-time verification; POST receives messages and replies through
// the party assistant (lib/whatsapp/bot.ts). Setup steps: docs/WHATSAPP_ASSISTANT.md.
import { NextResponse } from 'next/server';
import { sendToInbox } from '@/lib/mailer';
import { bookingEmail, decide, staffReplied, type BotState, type Incoming } from '@/lib/whatsapp/bot';
import { markRead, send, validSignature, whatsappConfigured } from '@/lib/whatsapp/api';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Conversation state per guest, kept in this server process. A restart only forgets a booking
// someone was halfway through; they just start again. Old entries are dropped after a day.
const states = new Map<string, BotState & { touched: number }>();
const seen = new Set<string>();
const DAY = 24 * 60 * 60 * 1000;

function remember(id: string): boolean {
  if (seen.has(id)) return false; // Meta retries deliveries; answer each message once.
  seen.add(id);
  if (seen.size > 2000) seen.clear();
  return true;
}

function prune(now: number) {
  if (states.size < 500) return;
  states.forEach((s, k) => {
    if (now - s.touched > DAY) states.delete(k);
  });
}

export function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const ok = q.get('hub.mode') === 'subscribe' && !!process.env.WHATSAPP_VERIFY_TOKEN && q.get('hub.verify_token') === process.env.WHATSAPP_VERIFY_TOKEN;
  return ok ? new Response(q.get('hub.challenge') ?? '', { status: 200 }) : new Response('Forbidden', { status: 403 });
}

type WaMessage = {
  id: string;
  from: string;
  type: string;
  text?: { body: string };
  interactive?: { type: string; button_reply?: { id: string }; list_reply?: { id: string } };
  button?: { payload?: string; text?: string };
};

export async function POST(req: Request) {
  const raw = await req.text();
  if (!whatsappConfigured() || !validSignature(raw, req.headers.get('x-hub-signature-256'))) {
    return new Response('Forbidden', { status: 403 });
  }

  let body: {
    entry?: {
      changes?: {
        field?: string;
        value?: { messages?: WaMessage[]; message_echoes?: { to?: string }[]; contacts?: { wa_id: string; profile?: { name?: string } }[] };
      }[];
    }[];
  };
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: true });
  }

  const now = Date.now();
  for (const entry of body.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const value = change.value ?? {};
      // Messages you sent from the WhatsApp Business app on your phone (field smb_message_echoes):
      // you're handling that chat, so the assistant goes quiet there.
      for (const echo of value.message_echoes ?? []) {
        if (echo.to) states.set(echo.to, { ...staffReplied(states.get(echo.to) ?? {}, new Date(now)), touched: now });
      }
      for (const msg of value.messages ?? []) {
        if (!remember(msg.id)) continue;
        const input: Incoming = {
          from: msg.from,
          name: value.contacts?.find((c) => c.wa_id === msg.from)?.profile?.name,
          text: msg.text?.body ?? msg.button?.text,
          replyId: msg.interactive?.button_reply?.id ?? msg.interactive?.list_reply?.id ?? msg.button?.payload,
        };
        // Photos, voice notes, locations and so on: let a person handle them.
        if (!input.text && !input.replyId && msg.type !== 'text') input.text = `[${msg.type} message]`;

        await markRead(msg.id);
        const decision = decide(input, states.get(msg.from) ?? {}, new Date(now));
        states.set(msg.from, { ...decision.state, touched: now });

        for (const out of decision.replies) await send(msg.from, out);
        if (decision.booking) {
          const mail = bookingEmail(decision.booking);
          await sendToInbox(mail);
        }
        if (decision.notify) await sendToInbox({ subject: 'WhatsApp: a guest needs a reply', text: `${decision.notify}\n\nOpen the chat: https://wa.me/${msg.from}` });
      }
    }
  }
  prune(now);
  // Always 200 for a verified call, so Meta does not keep retrying.
  return NextResponse.json({ ok: true });
}
