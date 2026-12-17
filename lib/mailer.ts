import 'server-only';
import nodemailer from 'nodemailer';

// One place that sends email to the Travilo inbox (quote form, party bookings, WhatsApp assistant).
// Uses the SMTP_* settings; without them it reports 'off' and the caller falls back to WhatsApp.

export type MailResult = 'sent' | 'off' | 'failed';

export async function sendToInbox({ subject, text, replyTo }: { subject: string; text: string; replyTo?: string }): Promise<MailResult> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return 'off';
  const port = Number(SMTP_PORT || 465);
  try {
    const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
    await transport.sendMail({
      from: `"Travilo website" <${SMTP_USER}>`,
      to: process.env.ENQUIRY_TO || 'info@travilosrilanka.com',
      replyTo,
      subject: subject.replace(/[\r\n]+/g, ' '),
      text,
    });
    return 'sent';
  } catch (err) {
    console.error('Mail: send failed', (err as { code?: string }).code ?? 'unknown');
    return 'failed';
  }
}
