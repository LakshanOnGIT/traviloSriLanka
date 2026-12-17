# Travilo Sri Lanka

Next.js 14 site for travilosrilanka.com: tours and transfers, plus the platform features being added in phases.

| Feature | Route | Status |
|---|---|---|
| Tours, destinations, transfers | `/` | live |
| **Beach parties**: weekly party nights, events, dry days, party booking (ride + entry) | `/beach-parties`, band on `/` | built; listings checked 21 Nov 2026 |
| **Travilo FairPrice**: fare checker, ride-app comparison, price list, scam alerts, phrases | `/fair-prices` | built; runs on sample data until Supabase is connected |
| Travilo for Hosts (listings, mini sites, WhatsApp booking, subscriptions) | `/stays`, `/hosts`, `/dashboard` | schema ready, not built |
| Reviews | on listings | schema ready, not built |
| Travilo Planner (AI itineraries) | `/plan` | schema ready, not built |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # fare maths tests
npm run build      # production build + sitemap
```

## Where things live

```
app/fair-prices/page.tsx          FairPrice page (server: loads data, SEO)
app/api/fair-prices/scam-reports  traveller scam reports → pending, for moderation
components/site/                  shared header (nav) and footer
components/fairprice/             one component per tab
lib/fairprice/fare.ts             fare maths (pure, tested in fare.test.ts)
lib/fairprice/data.ts             reads Supabase, falls back to sample data
data/fairprice-seed.json          starting data, the one source for the seed
supabase/migrations/              database schema with Row Level Security
supabase/seed.sql                 generated: node scripts/build-seed-sql.mjs
```

Figures are samples until checked. Set `verified_at` on a fare rule or price item once it is confirmed; the page labels anything unverified.

## Beach parties

All listings live in `lib/parties/data.ts`: areas, weekly party nights, dated and yearly events, dry days (Poya and Christmas), safety tips and emergency numbers. Each entry keeps its `sources` and the month it was `lastChecked`; `confidence` shows on the card ("Confirmed recently", "Check before you go", "Not recently confirmed"). Rules: only add nights a source shows running this season, never a time or price no source gives, and only date an event once the organiser publishes it. `lib/parties/data.test.ts` fails on a missing source, unknown area or bad date.

Re-check the listings before each season (November) and when an event passes. The 2027 Madin Poya date is listed on both 21 and 22 March until the Excise Department's 2027 dry-day list is out.

Party bookings use the same `/api/enquiries` route as the quote form, sent with `source: 'parties'`, so they arrive in the same inbox with the subject "Party booking from …".

## WhatsApp assistant

Answers "what beach parties are on tonight?" on WhatsApp with the real line-up and takes bookings with buttons; bookings and questions it can't answer are emailed. Setup, the server settings and the WhatsApp Business app texts: `docs/WHATSAPP_ASSISTANT.md`.

## Enquiry form

The home page form posts to `app/api/enquiries`. Each enquiry is emailed to `ENQUIRY_TO` (when the `SMTP_*` variables are set) and saved in the `enquiries` table (when Supabase is connected). Either one is enough. With neither, visitors are asked to send it on WhatsApp, with their details already typed, so nothing is lost. Vehicle "Book Now" and package "Add to Custom Package" buttons add the choice to the form.

For email on Verpex: cPanel → Email Accounts → info@travilosrilanka.com → Connect Devices shows the SMTP host and port. Put them in the Node.js app's environment variables, then restart the app.

## Connect Supabase

1. Create a project at supabase.com (region: Singapore is closest).
2. SQL Editor → run each file in `supabase/migrations/` in name order, then `supabase/seed.sql`.
3. Project Settings → API → copy the URL and the **anon** key into `.env.local` (see `.env.example`). Never put the service-role key in this app.
4. Restart `npm run dev`. The page reads the database; the sample-data notice goes once every fare rule has `verified_at`.
5. Make yourself an admin: sign up once, then in SQL Editor
   `update profiles set role = 'admin' where id = '<your user id>';`

On the server, set the same two variables in cPanel → Setup Node.js App → Environment variables (or in Vercel), then rebuild.
