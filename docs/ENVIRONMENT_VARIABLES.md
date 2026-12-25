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

Future server-only secrets include RESEND_API_KEY, EMAIL_FROM, LEAD_NOTIFICATION_EMAIL, TURNSTILE_SECRET_KEY and NOTIFICATION_JOB_SECRET, only when the matching integration is implemented. None of these integrations is configured by this document. Never place private credentials in VITE variables, source files or chat.

The tracked `.env` inspected during preparation contains public connection variables, not a service-role key or database password. This is not a full historical secret audit. If a private credential has ever been committed, revoke/rotate it at its provider; deleting a current file does not remove Git history.
