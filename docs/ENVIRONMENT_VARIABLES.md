# Environment variables

The root `.env` is platform-managed and has not been changed. `.env.example` contains placeholders only. The currently configured backend is Lovable Cloud; the separate external production project has not been connected or verified.

| Build-time variable           | Meaning                                                                            |
| ----------------------------- | ---------------------------------------------------------------------------------- |
| VITE_SUPABASE_URL             | Intended backend URL, from the selected project's settings                         |
| VITE_SUPABASE_PUBLISHABLE_KEY | Public publishable key; never a service-role or secret key                         |
| VITE_SUPABASE_PROJECT_ID      | Project reference used by integrations                                             |
| VITE_SITE_URL                 | Canonical website origin, normally https://namtap.com                              |
| VITE_ALLOW_INDEXING           | Set literal false for previews; true only for approved public production           |
| VITE_GA_MEASUREMENT_ID        | Optional GA4 ID; leave empty pending production-only consent tracking improvements |
| VITE_GOOGLE_SITE_VERIFICATION | Optional Search Console verification token                                         |
| VITE_BING_SITE_VERIFICATION   | Optional Bing verification token                                                   |
| BASE_PATH                     | Hosting root, / for Vercel; build configuration, not a credential                  |

Vite substitutes public variables at build time. Configure external production values in Vercel, not by changing Lovable's generated connection files. A preview deployment should not point at production data. Preview write prevention is still outstanding; do not assume noindex disables data writes.

For external previews, use a separate test project and leave GA4 empty. Existing local/Cloud preview remains on its existing connection. Do not remove the Cloud database to change external deployment configuration: removal destroys its data and dependent features.

## Email (server-only secrets)

Set these in the production Supabase project under Edge Functions > Secrets. They are never Vercel `VITE_` variables and never reach the browser.

| Secret | Required | Meaning |
| --- | --- | --- |
| RESEND_API_KEY | Yes, for any email | Key from the Namtap Consultancy Resend account. Without it enquiries still save and stay "pending"; no email is sent |
| RESEND_WEBHOOK_SECRET | Yes, for incoming mail | Signing secret of the Resend `email.received` webhook; incoming notifications are refused without it |
| LEAD_NOTIFICATION_EMAIL | No | Where the staff alert for a new enquiry goes. Default `sales@namtap.com` |

The three sender addresses (`sales@`, `consultation@`, `noreply@namtap.com`) are fixed in `supabase/functions/_shared/email-identities.ts`, not environment variables, so they cannot drift between environments. `noreply@namtap.com` is entered only as the SMTP sender in the production project's authentication settings.

TURNSTILE_SECRET_KEY and NOTIFICATION_JOB_SECRET remain future secrets, only when the matching integration is implemented. Never place private credentials in VITE variables, source files or chat.

The tracked `.env` inspected during preparation contains public connection variables, not a service-role key or database password. This is not a full historical secret audit. If a private credential has ever been committed, revoke/rotate it at its provider; deleting a current file does not remove Git history.

## Vercel's Supabase connection

When the Supabase project is connected through Vercel's integration, Vercel supplies the public
values under its own names (such as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
`vite.config.ts` maps those to the `VITE_SUPABASE_*` names during a Vercel build, so no manual copies
are needed. Explicit `VITE_SUPABASE_*` variables in Vercel still take priority. If neither is present
the Vercel build stops rather than silently using the values in the committed `.env`. The build log
prints `Vercel build: using backend <host>` so the target can be confirmed. Secret keys are never mapped.
