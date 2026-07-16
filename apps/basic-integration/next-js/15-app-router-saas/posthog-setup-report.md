# PostHog setup report

## What was installed and initialized

- Installed `posthog-js` as a project dependency (`^1.261.0`; lockfile resolves `1.402.3`) using pnpm.
- Added one-time PostHog initialization in `instrumentation-client.ts` using `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST`.
- Configured the required public environment values in `.env.local` and documented the keys in `.env.example`.
- Added authenticated-user identification in the dashboard layout. The stable database user ID is used as the distinct ID; email and name are sent as person properties.

## Events captured

The following interaction events were added, using snake_case names and avoiding PII in event properties:

- `authentication_form_submitted` — sign-in or sign-up submission; includes the `mode` property (`signin` or `signup`).
- `subscription_checkout_started` — checkout started from a pricing plan.
- `subscription_portal_opened` — subscription management opened.
- `team_member_invitation_submitted` — team invitation submitted.
- `team_member_removal_submitted` — team member removal submitted.
- `account_settings_update_submitted` — account settings changes submitted.
- `password_update_submitted` — password change submitted.
- `account_deletion_submitted` — account deletion submitted.
- `installation_commands_copied` — installation commands copied.

## Identify status

Identify was wired. It runs when an authenticated user is available in the dashboard layout, including after login or signup navigation. PII is confined to person properties rather than capture event properties.

## Error tracking

Added the Next.js App Router global error boundary at `app/global-error.tsx`. Boundary errors are forwarded to PostHog through `captureException`, with a retry action available to the user.

## Dashboard

Created the **Application Starter Metrics** dashboard with four daily trends covering the last 30 days:

[Open the Application Starter Metrics dashboard](https://us.posthog.com/project/228144/dashboard/1859247)

The dashboard currently shows zero events because the new instrumentation has not yet generated captured data.

## Build status and conflicts

`pnpm install` completed successfully. Compilation and Next.js type/lint validation passed. `pnpm build` then failed during page-data collection because the pre-existing `POSTGRES_URL` environment variable is absent. This is an environmental application configuration issue, not a PostHog integration failure. Set `POSTGRES_URL` and rerun the production build to complete verification.

pnpm also reported ignored native dependency build scripts for `@tailwindcss/oxide`, `core-js`, `esbuild`, and `sharp`; these did not block compilation.

## Next steps

1. Configure `POSTGRES_URL` in the build/deployment environment.
2. Rerun `pnpm build`.
3. Exercise sign-in, signup, billing, team, account, and installation flows in a deployed or local environment.
4. Confirm the nine events begin appearing in PostHog and review the starter dashboard.
5. Keep the public PostHog key and host configured in the deployment environment for client-side initialization.
