'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';
import { captureVisit } from '@/lib/visit';

// Site-wide GA4 events, so every page is measured the same way without wiring each button:
//   ui_click          every link and button: its text, where it points and which section it sits in
//   contact_whatsapp  any wa.me link, from anywhere on the site (also contact_phone, contact_email)
//   scroll_depth      25 / 50 / 75 / 100 % of the page (GA's own "scroll" event fires only at 90 %)
//   faq_open          which question was opened
//   form_start        the first field a visitor touches in a form marked data-form="…"
// Page views and engagement time per page come from GA itself. Never send what a visitor types.

const MAX_TEXT = 80;

function clean(text: string | null | undefined) {
  return (text ?? '').replace(/\s+/g, ' ').trim().slice(0, MAX_TEXT);
}

/** The section a click happened in: the nearest section id, or header / footer / nav. */
function sectionOf(el: Element) {
  const box = el.closest('section[id], [data-section], header, footer, nav, main');
  if (!box) return 'page';
  return box.getAttribute('data-section') || box.id || box.tagName.toLowerCase();
}

function contactEvent(href: string) {
  if (href.startsWith('https://wa.me/') || href.includes('api.whatsapp.com')) return 'contact_whatsapp';
  if (href.startsWith('tel:')) return 'contact_phone';
  if (href.startsWith('mailto:')) return 'contact_email';
  return null;
}

export default function AnalyticsEvents() {
  const pathname = usePathname();

  // First page and referrer, for the enquiry forms. In memory only; not sent to Google Analytics.
  useEffect(captureVisit, []);

  // Clicks, FAQ opens and form starts: one listener each on the document.
  useEffect(() => {
    const startedForms = new WeakSet<HTMLFormElement>();

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest('a, button, summary');
      if (!el || el.tagName === 'SUMMARY') return;
      const href = el.getAttribute('href') ?? '';
      const link_location = sectionOf(el);
      const click_text = clean(el.getAttribute('aria-label') || el.textContent) || '(icon)';
      const contact = href && contactEvent(href);
      if (contact) trackEvent(contact, { link_location, click_text });
      trackEvent('ui_click', {
        click_text,
        click_target: href ? href.split('?')[0].slice(0, 120) : el.getAttribute('type') === 'submit' ? 'submit' : 'button',
        link_location,
      });
    };

    const onToggle = (e: Event) => {
      const d = e.target as HTMLElement;
      if (d.tagName !== 'DETAILS' || !(d as HTMLDetailsElement).open) return;
      trackEvent('faq_open', { faq_question: clean(d.querySelector('summary')?.textContent), link_location: sectionOf(d) });
    };

    const onFocus = (e: FocusEvent) => {
      const form = (e.target as Element | null)?.closest<HTMLFormElement>('form[data-form]');
      if (!form || startedForms.has(form)) return;
      startedForms.add(form);
      trackEvent('form_start', { form_name: form.dataset.form });
    };

    document.addEventListener('click', onClick, true);
    document.addEventListener('toggle', onToggle, true);
    document.addEventListener('focusin', onFocus, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('toggle', onToggle, true);
      document.removeEventListener('focusin', onFocus, true);
    };
  }, []);

  // Scroll depth, counted again on every page.
  useEffect(() => {
    const sent = new Set<number>();
    let ticking = false;
    const check = () => {
      ticking = false;
      const doc = document.documentElement;
      const room = doc.scrollHeight - window.innerHeight;
      const pct = room <= 0 ? 100 : (window.scrollY / room) * 100;
      for (const mark of [25, 50, 75, 100]) {
        if (pct >= mark - 1 && !sent.has(mark)) {
          sent.add(mark);
          trackEvent('scroll_depth', { percent_scrolled: mark });
        }
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(check);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return null;
}

/** Call when a form shows an error, so drop-off points show up in GA. */
export function trackFormError(form: string, reason: string) {
  trackEvent('form_error', { form_name: form, error_reason: reason });
}
