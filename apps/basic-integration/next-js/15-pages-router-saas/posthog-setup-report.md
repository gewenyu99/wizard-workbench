# PostHog setup report

## What was installed and initialized

- Added `posthog-js` to the application dependencies (`^1.279.0`); dependency installation resolved version `1.402.3` and updated `pnpm-lock.yaml`.
- Initialized PostHog for the Next.js Pages Router with browser-safe initialization in `lib/posthog.ts`, imported from `pages/_app.tsx`.
- Configured `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` in `.env`, with the variable names documented in `.env.example`.
- Kept PostHog's default data-capture behavior.

## Events captured

The integration captures these events after the corresponding action succeeds:

- `user_signed_in` — successful sign-in.
- `user_signed_up` — successful account creation.
- `user_signed_out` — successful sign-out.
- `checkout_started` — checkout started for a pricing plan; includes the non-PII `plan_name` property.
- `customer_portal_opened` — subscription management portal opened.
- `account_updated` — account settings successfully updated.
- `team_member_invited` — invitation successfully sent; includes the non-PII `role` property.
- `team_member_removed` — team member successfully removed.

## User identification

Identification is wired. After successful sign-in and sign-up, the client calls `posthog.identify` with the database user ID as the stable distinct ID. No PII is attached to the identification call.

## Error tracking

A global Pages Router error boundary was added at `pages/_error.tsx`. It delegates rendering to Next.js's `NextError` and captures global browser-side errors through the initialized PostHog client.

## Dashboard

The starter dashboard contains daily 30-day trends for authentication, subscription, and account/team administration activity:

[Open the SaaS product activity starter dashboard](https://us.posthog.com/project/228144/dashboard/1859261)

The source queries currently return zero events because the integration has not emitted production events yet. Charts should populate after deployment and user activity.

## Build conflict

TypeScript validation passed with `pnpm exec tsc --noEmit`. The production build compiled and type-checked successfully, but stopped during page-data collection because the existing runtime database configuration does not provide `POSTGRES_URL`. This is the only reported build blocker. Provide `POSTGRES_URL` and any required backing services, then rerun the production build.

`pnpm install` also reported ignored dependency build scripts for `@tailwindcss/oxide`, `core-js`, `esbuild`, and `sharp`; no approval was performed.

## Next steps

1. Deploy with the configured PostHog environment variables available to the client build.
2. Provide `POSTGRES_URL` and required backing services for a complete production build.
3. Exercise sign-in, sign-up, checkout, account, and team workflows in the deployed app.
4. Revisit the dashboard after events arrive; confirm the event volume and segment properties match expectations.
5. Decide whether the ignored dependency build scripts require explicit approval in the deployment environment.
