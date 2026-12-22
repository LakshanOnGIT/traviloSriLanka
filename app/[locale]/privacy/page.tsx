import type { Metadata } from 'next';
import LegalPage from '@/components/site/LegalPage';
import CookieSettingsLink from '@/components/site/CookieSettingsLink';
import { englishOnly } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'What personal information Travilo Sri Lanka collects, why, who it is shared with, how long it is kept and your rights.',
  alternates: { canonical: 'https://www.travilosrilanka.com/privacy' },
};

export default function PrivacyPage({ params }: { params: { locale: string } }) {
  englishOnly(params.locale);
  return (
    <LegalPage
      title="Privacy policy"
      updated="22 December 2026"
      intro="We only ask for what we need to plan your trip, and we never sell your information. Here is exactly what we collect and what happens to it."
    >
      <h2>Who we are</h2>
      <p>
        Travilo Sri Lanka (&ldquo;Travilo&rdquo;, &ldquo;we&rdquo;) runs travilosrilanka.com and is responsible for the personal information
        described here. You can reach us at <a href="mailto:info@travilosrilanka.com">info@travilosrilanka.com</a> or on WhatsApp at{' '}
        <a href="https://wa.me/94729889017">+94 72 988 9017</a>.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Quote requests.</strong> When you send the &ldquo;Get a free quote&rdquo; form: your name, email address, WhatsApp number,
          travel dates, your message and the tours, vehicles or places you picked.
        </li>
        <li>
          <strong>How you found us.</strong> When you send a quote, transfer or party request, we also receive the first page you opened on
          this visit, the name of the website that sent you here (such as google.com) and, if you choose to tell us, how you found us. The
          page details are held only in the open page, not in a cookie, and reach us only if you send the form.
        </li>
        <li>
          <strong>Messages.</strong> Anything you send us by WhatsApp, email or phone.
        </li>
        <li>
          <strong>Scam reports.</strong> When you report a scam on the Fair Prices page: the description and area you enter. We do not ask
          for your name.
        </li>
        <li>
          <strong>Website statistics.</strong> If you allow cookies, Google Analytics records which pages are visited, how far down they are read, which buttons are clicked, roughly where
          visitors come from, and the device and browser used. It does not tell us who you are. If you decline, no analytics cookies
          are set; Google receives only anonymous signals without cookies, which it uses to estimate overall visitor numbers.
        </li>
        <li>
          <strong>Advertising measurement.</strong> If you allow cookies, the Meta Pixel (Facebook and Instagram) records the pages you visit and
          that you tapped our WhatsApp, phone or email links or sent an enquiry (never what you type), so we can see which of our ads bring
          travellers and show our ads again to people who visited. Meta may connect this to a Facebook or Instagram account you are signed in
          to, under{' '}
          <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
            Meta&rsquo;s own privacy policy
          </a>
          . If you decline, the Meta Pixel is not loaded at all.
        </li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To reply to your enquiry, plan your itinerary and arrange your tour or transfer (you asked us to).</li>
        <li>To learn which websites and recommendations bring us enquiries (our legitimate interest in running the business).</li>
        <li>To check and publish scam warnings that help other travellers (our legitimate interest in keeping the guide accurate).</li>
        <li>To understand which pages are useful and improve the site (only with your consent).</li>
        <li>To measure our Facebook and Instagram ads and show them again to people who visited the site (only with your consent).</li>
      </ul>
      <p>
        We never use what you send us (your name, email, number or messages) for advertising, and we do not sell or rent your details to
        anyone.
      </p>

      <h2>Who we share it with</h2>
      <ul>
        <li>
          <strong>Drivers, guides and hotels</strong> taking part in your trip, and only the details they need, such as your name, pickup
          time and number of travellers.
        </li>
        <li>
          <strong>Service providers</strong> that run the website for us: our web and email host (Verpex), our database provider (Supabase,
          which may store data in Singapore), Google Analytics, the Meta Pixel (only if you allow cookies) and WhatsApp (Meta), which carries the messages you send us and lets our
          assistant reply to questions such as what&rsquo;s on tonight. They may only use the data to provide their service to us.
        </li>
        <li>Authorities, if the law requires it.</li>
      </ul>
      <p>
        Some of these providers are outside Sri Lanka and your home country. Where that happens, we rely on their contractual data
        protection commitments.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiries and trip details for up to two years after our last contact with you, so we can help with follow-up questions
        and repeat trips, and longer only where accounting or legal rules require (booking and payment records are kept for the period tax
        law requires). Enquiries that never became a booking are deleted after 12 months. Analytics data is kept for 14 months.
      </p>

      <h2>Cookies</h2>
      <p>
        The site works without cookies. Google Analytics and Meta Pixel cookies are set only after you click &ldquo;Allow&rdquo; on the cookie
        notice, and we never turn on Google&rsquo;s advertising features. If you later choose &ldquo;No thanks&rdquo;, we stop the Meta Pixel and
        remove its cookies from this site. We remember
        your choice in your browser so we don&rsquo;t ask again. You can change it at any time: <CookieSettingsLink />.
      </p>

      <h2>Your rights</h2>
      <p>
        Under Sri Lanka&rsquo;s Personal Data Protection Act No. 9 of 2022 (its main duties apply from 1 January 2027) and, if you are in
        the UK or EU, the GDPR, you can ask us to show
        you the information we hold about you, correct it, delete it, or stop using it. You can also withdraw consent to analytics at any
        time. Email <a href="mailto:info@travilosrilanka.com">info@travilosrilanka.com</a> and we will reply within 30 days. If you are
        unhappy with how we handled your request, you can complain to Sri Lanka&rsquo;s Data Protection Authority or your local data
        protection authority.
      </p>
      <p>
        If we ever discover a breach that puts your information at risk, we will tell you and the authorities as the law requires.
      </p>

      <h2>Keeping it safe</h2>
      <p>
        Enquiries are sent over an encrypted connection, and only our team can read them. No method is perfectly secure, but we take
        reasonable care and never ask for card or passport details through this website.
      </p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update the date at the top of this page.</p>
    </LegalPage>
  );
}
