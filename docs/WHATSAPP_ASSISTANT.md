# WhatsApp: auto-replies and the party assistant

Two parts:

- **A. WhatsApp Business app** (on the phone): greeting, away message and quick replies. Fixed texts, set up in minutes.
- **B. The party assistant** (on the website): answers "what beach parties are on tonight?" with tonight's real line-up, then takes a booking with buttons. Code: `lib/whatsapp/bot.ts` (conversation), `lib/whatsapp/api.ts` (sending), `app/api/whatsapp/webhook/route.ts` (receiving).

---

## A. WhatsApp Business app texts

WhatsApp Business → **Settings → Business tools**.

### Greeting message (Send greeting message: on, Recipients: Everyone)

```
Hi, welcome to Travilo Sri Lanka 🌴

🎉 Tonight's beach parties, always up to date:
https://www.travilosrilanka.com/beach-parties

We also do private tours with your own driver and Colombo airport pickups at any hour.

Tell us what you need (party night, tour, transfer) and we'll reply shortly.
```

### Away message (schedule: Outside of business hours)

```
Thanks for your message! We're away right now and will reply first thing.

🎉 Parties tonight: https://www.travilosrilanka.com/beach-parties
🚖 Airport transfer or tour quote: https://www.travilosrilanka.com/#contact
```

### Quick replies (type the shortcut in a chat to send)

| Shortcut | Message |
|---|---|
| `/parties` | 🎉 Here's what's on, night by night, with times, entry fees and locations: https://www.travilosrilanka.com/beach-parties — tell us which night and we'll sort entry and a safe ride there and back. |
| `/book` | Great! Send us: 1) which party and night 2) how many people 3) your pickup hotel or area 4) ride back too? We'll confirm the party is on, the entry details and your ride price before you pay anything. |
| `/poya` | Heads up: today is Poya (full moon), a dry day in Sri Lanka. No alcohol is sold, so most parties are off. They're back tomorrow! |
| `/transfer` | Happy to help! Send your flight time, number of people and bags, and where you're going, and we'll send a price. We meet you at Colombo airport (BIA) at any hour. |
| `/tour` | We plan private tours with your own car and English-speaking driver. Send your dates, number of people and what you'd like to see, and we'll send a free quote. |
| `/review` | Thank you for travelling with us! 🙏 A short Google review helps a small local business a lot: [paste your Google review link] |

Also add **labels** (Party booking, Tour quote, Transfer, Paid, Review sent) to keep chats organised.

---

## B. Party assistant setup (one time, about an hour)

### 1. The number: your main number, +94 72 988 9017 ("coexistence")

The assistant uses the same number you already chat on. WhatsApp calls this **coexistence**: the number stays in the WhatsApp Business app on your phone *and* is connected to the API.

- The number must be on the **WhatsApp Business** app (not personal WhatsApp), updated to the latest version.
- During setup Meta shows a QR code; you scan it from the Business app on your phone, and can choose to share recent chat history.
- Meta lists any app features that change once connected; read that screen before confirming.
- **If Meta doesn't offer "connect an existing WhatsApp Business app" for your account** (it isn't available in every country or account yet), stop there and use a second number instead: then set `WHATSAPP_HANDOFF_NUMBER=94729889017` so "Talk to a person" sends guests to your main number.

Once connected:

- **Turn off the greeting and away messages** in the Business app, or guests get two answers (the app's and the assistant's). Keep the quick replies and labels.
- When you reply to a guest from your phone, the assistant sees your message and **stays quiet in that chat for 12 hours**, so it never talks over you.

### 2. Meta setup

1. **Meta Business account**: business.facebook.com → create one for Travilo Sri Lanka (or use the one linked to Instagram).
2. **Developer app**: developers.facebook.com → My Apps → Create app → type **Business** → add the **WhatsApp** product.
3. In **WhatsApp → API Setup → Add phone number**, choose the option to **connect your existing WhatsApp Business app** and follow the QR code steps (see step 1).
4. **Permanent token**: Business settings → Users → **System users** → add one (Admin) → **Generate token** for the app with `whatsapp_business_messaging` and `whatsapp_business_management`. Copy it once and keep it private.
5. Note the **Phone number ID** (API Setup page) and the **App secret** (App settings → Basic).

### 3. Server settings (cPanel → Setup Node.js App → Environment variables)

| Name | Value |
|---|---|
| `WHATSAPP_TOKEN` | the permanent system-user token |
| `WHATSAPP_PHONE_NUMBER_ID` | the phone number ID |
| `WHATSAPP_APP_SECRET` | the app secret |
| `WHATSAPP_VERIFY_TOKEN` | any long random word you make up, e.g. `travilo-` plus 20 random letters |
| `WHATSAPP_HANDOFF_NUMBER` | leave empty with your main number (only for a second number: `94729889017`) |
| `WHATSAPP_GRAPH_VERSION` | optional, default `v23.0` |

Restart the app after saving. The `SMTP_*` settings must be set too: bookings and "a guest needs a reply" alerts arrive by email.

### 4. Connect the webhook

developers.facebook.com → your app → **WhatsApp → Configuration → Webhook → Edit**:

- **Callback URL:** `https://www.travilosrilanka.com/api/whatsapp/webhook`
- **Verify token:** the same `WHATSAPP_VERIFY_TOKEN`
- Click **Verify and save**, then **Manage** → subscribe to **messages** and **smb_message_echoes** (your replies from the phone).

### 5. Test

From another phone, message the business number:

- "What beach parties are on tonight?" → tonight's line-up, then **Book a night / Other nights / Talk to a person**.
- Tap **Book a night** → pick a party → group size → ride back → type a pickup place → a confirmation in WhatsApp and a booking email in info@.
- "Hi" → the menu. "Airport transfer to Ella?" → the quote reply, and an email alert.
- Reply to that test chat from your own phone, then send another message from the test phone → the assistant stays quiet.

## How it behaves

- Party facts come from `lib/parties/data.ts`; unconfirmed nights are left out, and dry days (Poya, Christmas) are flagged.
- **Talk to a person** silences the assistant in that chat for 12 hours (the guest can send "menu" to bring it back) and emails you.
- Questions it can't answer are emailed to you; the guest gets "someone will reply soon" at most once every 30 minutes.
- Photos, voice notes and locations are forwarded to you by email as "[image message]" and so on.
- Replies to guests who message first are free on WhatsApp's platform. Starting a conversation (marketing) needs paid, pre-approved templates: the assistant never does this.
- A booking half-way through is forgotten if the server restarts; the guest just starts again.
