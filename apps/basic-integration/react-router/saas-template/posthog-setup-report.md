# PostHog setup report

## What was installed and initialized

- Installed `posthog-js` version `1.307.0` and updated the npm lockfile.
- Configured `VITE_POSTHOG_KEY` and `VITE_POSTHOG_HOST` through the project environment.
- Added a guarded PostHog client initializer in `app/lib/posthog.ts`.
- Initialized PostHog during client hydration from `app/entry.client.tsx`.
- Documented the required environment keys in `.env.example`.
- Added authenticated-user identification in the authenticated route layout, using the stable Supabase user ID and keeping PII out of event properties.

## Events captured

The integration captures these five snake_case events:

| Event | Description | Properties |
| --- | --- | --- |
| `landing_signup_clicked` | Visitor selects the primary landing-page registration call to action. | None |
| `organization_creation_submitted` | Authenticated user submits the organization creation form. | None |
| `member_invite_submitted` | Organization member submits an invitation form. | None |
| `paste_creation_submitted` | Organization member submits a new paste. | `is_public` |
| `subscription_checkout_started` | Organization member selects a subscription plan and starts checkout. | `interval`, `tier` |

## User identification

Identify **was wired**. Authenticated users are identified during authenticated-route hydration with the stable Supabase `user.id`. No email, name, phone number, or other PII is included in capture properties.

## Error tracking

Global client errors are forwarded from the root route error boundary with `captureException`. Existing route-response handling and 404 behavior were preserved.

## Dashboard

[Product activation starter dashboard](https://us.posthog.com/project/228144/dashboard/1859285)

The dashboard contains four verified 30-day daily trend insights covering registration intent, organization setup, collaboration/content creation, and subscription checkout starts. Validation returned zero events for the newly added events, which is expected before production activity arrives.

## Build and validation status

`npm install` completed successfully. Validation found the following existing project constraints:

- The build is blocked by an absent pre-existing generated Prisma browser module.
- Typecheck is blocked because Prisma generation requires `DATABASE_URL` in this runtime.
- Lint remains blocked by unrelated project-wide issues: 78 errors and 3 warnings in the final review.
- No PostHog-specific validation failure was reported.

## Next steps

1. Provide `DATABASE_URL` and regenerate the Prisma artifacts required by the application.
2. Resolve the existing project-wide lint issues.
3. Run the application in a configured environment and generate representative production/test activity.
4. Confirm the five events and their properties in PostHog.
5. Use the starter dashboard to monitor activation trends as data arrives.

[NOTEBOOK_URL] Notebook mirroring was unavailable because the PostHog MCP server was not available in this task runtime.
