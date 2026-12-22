# Landlord Help

UK site selling landlord services one at a time at fixed prices, for letting/estate agents and private landlords. Next.js (App Router, TypeScript), static generation for every service page, deployable on Vercel. Jobs are delivered by the House of Lettings team (credited once in the footer and About page).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
npx tsc --noEmit
```

## Environment variables

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, JSON-LD. If unset, uses the Vercel production domain, then `landlord-help-theta.vercel.app`. |
| `RESEND_API_KEY` | Resend API key for form emails. |
| `LEADS_TO_EMAIL` | Where leads are sent (comma separated for several). |
| `RESEND_FROM_EMAIL` | Optional sender on a Resend-verified domain. Defaults to Resend's test sender. |

The three forms (`/quote`, `/trade-account`, `/contact`) POST to `app/api/*`. They validate on the server (UK postcode, phone 10 to 15 digits, email). If `RESEND_API_KEY` or `LEADS_TO_EMAIL` is missing the API returns **503** and the page shows `SEND_FAILED_MESSAGE` from `lib/config.ts` There is no fake success, and no payment: a booking is a request that the team confirms.

## Where things live

- `lib/services.ts`: the 19 services in 6 categories (copy, pricing lines, FAQs). Adapted from the House of Lettings catalogue (`lib/additionalServices.ts`, `lib/serviceCart.ts`) with its standard prices (not the reduced office prices).
- `lib/config.ts`: `CONTACT_PHONE` and `CONTACT_EMAIL` (empty = hidden), site name/URL.
- `lib/service-depth.ts`: in-depth content per service and category, official source links and `REVIEWED_ON` (update it whenever the facts are rechecked).
- `lib/guides.ts`: the six guides.
- `lib/validation.ts`: validation shared by browser and server.
- `app/`: routes. `components/`: UI.
- Reviews: a commented placeholder on the home page. Add real reviews only.

## Before launch (owner)

- Confirm the "branded reports" and monthly invoicing promises.
- Confirm whether prices are VAT inclusive; pages say "include VAT where it applies".
- Legal review: all legal wording (Renters' Rights Act checklist, eviction notice, EICR/gas/EPC statements, privacy, terms). Nothing on the pages marks them as unreviewed. Privacy and terms still need: legal entity name, address and company number, data retention periods, payment and cancellation terms, notice periods and missed visit charges, liability review.
- Confirm insurance and legal services wording (regulatory status of whoever arranges the products).
- Set `CONTACT_PHONE`, a real domain, and a Resend verified sender.
- Add a contact route (no email or phone is published yet; set `CONTACT_EMAIL` or `CONTACT_PHONE`).

## Admin (`/admin`)

Every form (quote, trade account, contact) is saved as an order with its contact, then emailed if Resend is set up. Either one succeeding counts as sent.

- `lib/crm.ts`: stages, next steps, renewal timings and offer suggestions. `lib/server/*`: database, sessions and all reads and writes. Browsers never reach the database (`firestore.rules` denies everything).
- Sign in uses Firebase Auth, but only addresses with an active `admins/{email}` document get in. Set `active` to false to remove someone.
- First set-up: `node scripts/connect-firebase.mjs` (project `landlord-help-uk`, database in London).
- Add an admin: `node --env-file=.env.local scripts/create-admin.mjs name@example.com "Full Name"`.
- Do not import `firebase-admin/auth`. It breaks on Vercel.
- Reminders and offers may only go to contacts with `marketing: 'yes'` (the optional tick box on the forms).
- Local testing: `firebase emulators:start --project demo-landlord-help --only auth,firestore`, with `FIRESTORE_EMULATOR_HOST` and `FIREBASE_AUTH_EMULATOR_HOST` set.
