import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { Out } from './bot';

// WhatsApp Cloud API: sending replies and checking that webhook calls really come from Meta.
// Settings (server environment variables, never in code): WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID,
// WHATSAPP_APP_SECRET, WHATSAPP_VERIFY_TOKEN and optionally WHATSAPP_GRAPH_VERSION.

const version = () => process.env.WHATSAPP_GRAPH_VERSION || 'v23.0';

export const whatsappConfigured = () => !!(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID && process.env.WHATSAPP_APP_SECRET);

/** True when the X-Hub-Signature-256 header matches the raw body signed with the app secret. */
export function validSignature(rawBody: string, header: string | null): boolean {
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret || !header?.startsWith('sha256=')) return false;
  const expected = Buffer.from(createHmac('sha256', secret).update(rawBody, 'utf8').digest('hex'));
  const given = Buffer.from(header.slice('sha256='.length));
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** Cloud API message body for one of the assistant's replies. */
export function toPayload(to: string, out: Out): Record<string, unknown> {
  const base = { messaging_product: 'whatsapp', recipient_type: 'individual', to };
  if (out.type === 'text') return { ...base, type: 'text', text: { body: out.text.slice(0, 4096), preview_url: true } };
  if (out.type === 'buttons') {
    return {
      ...base,
      type: 'interactive',
      interactive: {
        type: 'button',
        body: { text: out.text.slice(0, 1024) },
        action: { buttons: out.buttons.slice(0, 3).map((b) => ({ type: 'reply', reply: { id: b.id.slice(0, 256), title: b.title.slice(0, 20) } })) },
      },
    };
  }
  return {
    ...base,
    type: 'interactive',
    interactive: {
      type: 'list',
      body: { text: out.text.slice(0, 1024) },
      action: {
        button: out.button.slice(0, 20),
        sections: [{ title: 'Options', rows: out.rows.slice(0, 10).map((r) => ({ id: r.id.slice(0, 200), title: r.title.slice(0, 24), description: r.description?.slice(0, 72) })) }],
      },
    },
  };
}

export async function send(to: string, out: Out): Promise<boolean> {
  const res = await fetch(`https://graph.facebook.com/${version()}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(toPayload(to, out)),
  }).catch(() => null);
  if (!res?.ok) {
    // Log the status and Meta's error code only, never message content or phone numbers.
    const code = res ? ((await res.json().catch(() => ({}))) as { error?: { code?: number } }).error?.code : 'network';
    console.error('WhatsApp: send failed', res?.status ?? 0, code ?? '');
    return false;
  }
  return true;
}

/** Shows the guest the blue ticks and a "typing…" indicator while the assistant works. */
export async function markRead(messageId: string): Promise<void> {
  await fetch(`https://graph.facebook.com/${version()}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', status: 'read', message_id: messageId, typing_indicator: { type: 'text' } }),
  }).catch(() => undefined);
}
