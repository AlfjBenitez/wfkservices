# WFKservices — six-page cleaning website

Nuxt 4, Vue 3, TypeScript, Tailwind CSS and Nitro. Six main pages (Home, About, Services, Contact, Policies, Payments), plus a payment-success route.
The only runtime secret is STRIPE_SECRET_KEY. No database, webhook, publishable key, price ID or Stripe.js is required.

## Run locally
Requires Node.js 22+ (tested with Node.js 24).

```sh
npm ci
cp .env.example .env
# Open .env locally and add your Stripe TEST secret key.
npm run dev
```

Visit the local URL printed by Nuxt. Go to Payments, enter an agreed invoice reference and amount in GBP, then continue to Stripe to pay by card or Bacs Direct Debit. In test mode, use Stripe's published test card, 4242 4242 4242 4242, any valid future expiry and any three-digit CVC. After checkout Stripe redirects to /payment-success?session_id=...; Nitro retrieves that exact Checkout Session from Stripe and only reports success when it is paid and complete.

## Render deployment
```sh
pnpm install --frozen-lockfile && pnpm build
node .output/server/index.mjs
```
Create a Render Web Service using the commands above and set `STRIPE_SECRET_KEY` as its single private environment variable. Use your Stripe test key while testing, then switch to your live key when ready. Do not put the key in tracked files. For a local production test, use `node --env-file=.env .output/server/index.mjs`.

## Server routes (exactly two files)
- `server/api/checkout.post.ts`: validates GBP amount (integer pence, £1–£10,000), invoice reference, and same-origin request; creates a Stripe-hosted Checkout Session for card and Bacs Direct Debit.
- `server/api/payment-status.get.ts`: retrieves the session securely using the secret key, checks mode/currency/WFK metadata and payment status; returns only receipt fields.

Stripe is called through its HTTPS REST API; no extra SDK is needed. The frontend never receives the key.

## Operational limitations
- This accepts customer-entered payments against already agreed invoices. Without a database, the site cannot verify the amount against an invoice ledger. Reconcile references and amounts in the Stripe Dashboard before marking an invoice paid.
- Card payments and Bacs Direct Debit. Bacs is delayed (typically three business days), so the return page shows processing until Stripe confirms payment. Enable Bacs Direct Debit for the Stripe account and keep Stripe's required customer notification emails enabled.
- The success screen confirms a payment if the customer returns. If they close the window, use Stripe Dashboard to reconcile. No webhook or automated fulfilment.
- Stripe test/live Checkout sessions are separate; use a test key first. No actual Stripe account key was supplied during build, so the included tests mock Stripe requests rather than charge a card.
- Confirm the service offerings, business address and draft website policies prior to making the website public. No email or phone was supplied, so the contact page uses the previously provided business address and existing booking correspondence.

## Tests
```sh
npm test
```

Photo: generated illustrative cleaning imagery, deliberately not presented as an actual WFK employee.
