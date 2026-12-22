# PricePredict

Predictive pricing for procurement: import purchase history, get a target price, compare supplier quotes, award and track savings.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. Run `supabase/migrations/001_init.sql` in the Supabase SQL editor (tables are prefixed `ppx_`).
4. In Supabase > Authentication > URL Configuration, set the Site URL and add `<site>/auth/callback` to Redirect URLs (password reset).
5. `npm run dev`

Checks: `npm test`, `npm run typecheck`, `npm run build`, and `tests/rls.sql` on a scratch database.

## Environment variables

| Name | Scope | Purpose |
|---|---|---|
| NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY | public | Auth and data |
| NEXT_PUBLIC_SITE_URL | public | Password-reset redirect |
| SUPABASE_SERVICE_ROLE_KEY | server | Webhook grants plans |
| STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET | server | Payment verification |
| GEMINI_API_KEY, GEMINI_MODEL | server | AI negotiation briefs (button hidden without a key) |

`NEXT_PUBLIC_*` values are read at build time: set them before building.

## Payments

Add a Stripe webhook to `<site>/api/stripe/webhook` for `checkout.session.completed`,
`checkout.session.async_payment_succeeded`, `customer.subscription.updated` and `customer.subscription.deleted`.
Until it is configured, set a plan by hand:

    insert into ppx_subscriptions (user_id, plan) values ('<user uuid>', 'growth')
    on conflict (user_id) do update set plan = excluded.plan, status = 'active';

The links in `lib/plans.ts` are Stripe test links. Replace them with live links before charging customers.

## Deploying on Hostinger

Needs Node.js hosting (a Node.js web app on a Business/Cloud plan, or a VPS), Node 20.9+.
Connect this repository, add the variables above, build with `npm run build`, start with `npm start`.

## Status

The public home and pricing pages are interim. The full marketing site is still to be built from the reference audit.
