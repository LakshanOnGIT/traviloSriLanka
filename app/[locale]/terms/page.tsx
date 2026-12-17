import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/site/LegalPage';
import { englishOnly } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'Terms for using travilosrilanka.com and booking with Travilo: prices, payment, cancellation, transfers, party rides and complaints.',
  alternates: { canonical: 'https://www.travilosrilanka.com/terms' },
};

export default function TermsPage({ params }: { params: { locale: string } }) {
  englishOnly(params.locale);
  return (
    <LegalPage
      title="Terms of use"
      updated="1 December 2026"
      intro="These terms cover using this website and booking with us: prices, payment, cancellation and what we promise. Anything agreed differently in writing for your trip takes priority."
    >
      <h2>About these terms</h2>
      <p>
        travilosrilanka.com is run by Travilo Sri Lanka. By using the site you agree to these terms. If you don&rsquo;t agree, please don&rsquo;t
        use the site.
      </p>

      <h2>Quotes and bookings</h2>
      <ul>
        <li>Sending the quote form or a message is a request for information. It is not a booking and costs nothing.</li>
        <li>
          Transfer prices on our transfers page are fixed per vehicle. Tours, party nights and other trips are priced for your
          dates, group size, vehicle and hotels, and the price is confirmed in your written quote.
        </li>
        <li>
          A booking exists only once we confirm it in writing (on WhatsApp or by email). Anything agreed differently in that confirmation
          takes priority over these terms.
        </li>
      </ul>

      <h2>Transfers and drivers</h2>
      <ul>
        <li>
          Transfer prices on the <Link href="/transfers">transfers page</Link> are per vehicle, one way, and include fuel, highway tolls,
          parking and the driver. There are no extra charges on the road for what was booked.
        </li>
        <li>We send your driver&rsquo;s name, photo, car and number plate the day before.</li>
        <li>
          For airport pickups we track your flight. The first 60 minutes of waiting after landing are free; if a long delay needs more
          waiting, we tell you the charge before it applies.
        </li>
        <li>Stops you ask for on the way are fine. Drivers do not take you to shops you didn&rsquo;t ask for.</li>
        <li>
          Trips are run in our own vehicles, family-run vehicles or by vetted partner drivers. Each vehicle&rsquo;s operator is the carrier
          and holds the insurance for the trip.
        </li>
      </ul>

      <h2>Payment</h2>
      <ul>
        <li>Unless your confirmation says otherwise, you pay the driver at the end of the trip, in Sri Lankan rupees or US dollars.</li>
        <li>For multi-day tours we may ask for a deposit; the amount and how to pay are in your confirmation.</li>
      </ul>

      <h2>Cancellation and changes</h2>
      <ul>
        <li>You can cancel free of charge up to 48 hours before pickup.</li>
        <li>
          If you cancel later, or the driver arrives and you don&rsquo;t travel, we may charge up to the price of the trip, less any costs
          we save. Any deposit you paid counts towards it.
        </li>
        <li>
          If we have to cancel, we find you a replacement driver or vehicle; if we can&rsquo;t, you pay nothing and we refund anything you
          paid in full.
        </li>
        <li>Changes to time or pickup place are free when we can arrange them; just tell us as early as you can.</li>
      </ul>

      <h2>Beach parties and events</h2>
      <p>
        Party and event listings show what organisers and venues publish, and when we last checked. Venues decide on entry, prices and
        opening; we arrange your ride and help with entry where we can, but we don&rsquo;t run the events.
      </p>

      <h2>Complaints</h2>
      <p>
        If something goes wrong, tell us straight away on WhatsApp so we can fix it during the trip. We reply within 3 hours (7 am to 9
        pm) and, if we let you down, we make it right with a replacement, a refund or a free extra.
      </p>

      <h2>The Fair Prices guide</h2>
      <p>
        The fare checker, price list and scam alerts are general guidance to help you negotiate. Real prices change with fuel costs,
        season, time of day and place, and figures we have not yet checked are labelled. We are not responsible for what a third party
        charges you. Scam reports sent by visitors are checked before we publish them, and we may edit or decline any report.
      </p>

      <h2>Using the site</h2>
      <ul>
        <li>Don&rsquo;t misuse the site: no false enquiries, spam, attempts to break in, or automated scraping.</li>
        <li>
          The text, photos and logo on this site belong to Travilo Sri Lanka or are used with permission. You may share links, but please
          don&rsquo;t copy them for commercial use without asking.
        </li>
        <li>Links to other sites, such as ride apps or Instagram, are for convenience. We don&rsquo;t control those sites.</li>
      </ul>

      <h2>Our responsibility</h2>
      <p>
        We work to keep the site accurate and available, but it is provided as it is, and information can change. To the extent the law
        allows, we are not liable for losses caused by relying on general information on this site. Nothing in these terms limits rights
        you have under consumer law that cannot be excluded.
      </p>

      <h2>Your personal information</h2>
      <p>
        How we handle your details is explained in our <Link href="/privacy">privacy policy</Link>.
      </p>

      <h2>Law and changes</h2>
      <p>
        These terms are governed by the laws of Sri Lanka. We may update them; the date at the top shows the latest version. Questions?
        Email <a href="mailto:info@travilosrilanka.com">info@travilosrilanka.com</a>.
      </p>
    </LegalPage>
  );
}
