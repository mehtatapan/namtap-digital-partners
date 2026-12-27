# External production database preparation

Status: the owner has created a Namtap-owned Supabase project, confirmed completely empty and not connected. No external schema, users, data or functions have been modified or verified from this repository.

## Two environments, no silent switch

This Lovable project currently runs on Lovable Cloud. Keep it unchanged during preparation. A separately hosted Vercel build can use the owner-controlled production project's public build-time variables. Use a separate test project for external preview builds.

## Migration gate

The existing baseline is `drizzle/migrations/0000_leads_and_staff_roles.sql`. It creates roles, leads, notes, helper functions and policies. It is not safe to blindly replay into a database containing those objects. Managed migration history must not be edited, duplicated or removed.

This environment applies database changes through the managed migration tool. The requested authoritative Supabase CLI deployment path for the external project remains unresolved; no second migration history has been created. Before preparing that path, verify the target project's actual schema and migration history, determine whether it is a fresh install or an upgrade, and agree on the export/deployment boundary. Never mark a migration applied merely because its filename exists.

The baseline's sales access is broad: sales staff can read and update all leads. This does not meet the new assigned-lead permission model. Do not use the baseline alone as the production CRM security configuration.

## Pending production requirements

- Owner-approved, verified external connection and a fresh-install/upgrade strategy.
- Staff profiles (confirmed required), separate roles, invitation-only staff registration, reset-password page and administrator MFA.
- Restricted lead assignment and sensitive updates, authorization tests and audited exports.
- Idempotent genuine submissions, spam responses that cannot count as conversions, and notification outbox.
- External function deployment and secrets, verified email provider and authorized origin configuration.
- Backups, retention, restore rehearsal and schema/types consistency checks.

Do not run destructive resets. Existing enquiries and user accounts require a separate, reviewed migration/export decision; no data transfer has been performed.

## Fresh install on the empty project

`docs/supabase/fresh-install.sql` is the baseline wrapped in one transaction, for an empty project only. It was run against a throwaway local Postgres (stub `auth` schema and roles): install succeeds, three tables with row-level security and five policies exist, visitors are denied, signed-in non-staff see no leads, an admin sees them, and a second run fails on the first statement without changing data. It has not been run against the owner's project.

Owner steps:

1. SQL Editor: paste and run `docs/supabase/fresh-install.sql`.
2. Edge Functions: create a function named exactly `submit-lead` with the contents of `supabase/functions/submit-lead/index.ts`, with JWT verification turned off (the form sends the publishable key, not a user token; the function validates input itself).
3. Authentication: add the first staff user, then grant the admin role with the commented statement at the end of the script.
4. Vercel: set `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID` to the new project's values and redeploy.
5. Submit one test enquiry on the Vercel site and confirm the row in `leads`.

Staff profiles, assigned-lead permissions, CRM and analytics tables are not in this script; they ship later as an upgrade script applied to both environments.

## Upgrade 001: staff area

1. Authentication > Users > Add user > Send invitation: `namtapconsultancyinc@gmail.com`.
2. SQL Editor: run `docs/supabase/upgrade-001-staff-area.sql`. The result line says whether the administrator role was granted. It is safe to run again.
3. Edge Functions > Deploy a new function > Via Editor: name it exactly `manage-staff`, paste `supabase/functions/manage-staff/index.ts`, and turn Verify JWT off (the function checks the caller itself). No secrets are needed.
4. Authentication > URL Configuration: set Site URL to `https://namtap.com/admin/` and add both `https://namtap.com/admin/` and `https://namtap.com/reset-password/` to Redirect URLs. Invitations open the staff area; password-reset emails open the dedicated public reset page. After deploying the reset-page fix, request a new email and use its newest link; expired or already-used links cannot be reused.
5. Open the invitation email, choose a password, and sign in at `https://namtap.com/admin/`. Further staff are invited from the Staff section there.

The script was tested on a throwaway database (fresh install, then the upgrade three times). It has not been run against the production project from here.

## Production authentication emails: Resend SMTP

The owner selected Resend for all Namtap SMTP requirements. The connected account is **Namtap Consultancy**; its `namtap.com` domain was verified with sending enabled on December 27, 2026. Linking the Resend connector here does not configure SMTP in the separate production Supabase project.

In the **external production project**, open Authentication > Email (under Notifications) > SMTP Settings and enable custom SMTP. Enter:

| Setting | Value |
| --- | --- |
| Sender name | Namtap Consultancy Inc. |
| Sender email | `noreply@namtap.com` (used only for sign-in emails: password resets, staff invitations, verification) |
| Host | `smtp.resend.com` |
| Port | `465` |
| Username | `resend` |
| Password | A real Resend API key from the Namtap Consultancy account |

Enter the key directly into the production SMTP password field. Do not paste it into chat, commit it, use a `VITE_` variable, or use this editor's connector gateway credential as an SMTP password. A sender address on the verified domain is required; the Gmail administrator address is a recipient, not the sender.

Save, then review Authentication rate limits and set the hourly email allowance to match staff invitation and recovery volume. Preserve the existing Site URL and both allowed redirect URLs described above. Request one new reset link from `https://namtap.com/admin/`, open only the newest email, choose a password and confirm sign-in. Check Resend's Emails view and the external project's Auth logs if sending fails.

This SMTP setup covers password resets and staff invitations without changing `submit-lead` or `manage-staff`. New-enquiry emails and the shared inboxes are covered by Upgrade 002 below. Production SMTP saving, real email delivery and password-reset completion remain owner-side verification steps.

Reference: https://resend.com/docs/send-with-supabase-smtp

## Upgrade 002: email identities, enquiry emails and shared inboxes

Official identities (defined once in `supabase/functions/_shared/email-identities.ts`, which the website also reads):

| Address | Used for | Reply-To |
| --- | --- | --- |
| `sales@namtap.com` | Public contact address, staff alert for each new enquiry, staff mail from the Sales inbox | Staff alert: the enquirer. Staff mail: `sales@namtap.com` |
| `consultation@namtap.com` | Automatic enquiry confirmation to the visitor, staff mail from the Consultation inbox | Consultation requests: `consultation@namtap.com`. Proposals and questions: `sales@namtap.com` |
| `noreply@namtap.com` | Sign-in emails only, set as the SMTP sender above | Not monitored; never used by the functions or the staff area |

Steps in the **production project** (the functions use shared files, so paste the single-file copies supplied as `namtap-*-function.ts`, built with `bunx esbuild supabase/functions/<name>/index.ts --bundle --format=esm --platform=neutral '--external:npm:*'`):

1. SQL Editor: run `docs/supabase/upgrade-002-email.sql` (safe to run again).
2. Edge Functions > Secrets: add `RESEND_API_KEY` with a real key from the Namtap Consultancy Resend account (full access, because reading received mail needs it).
3. Edge Functions: replace the code of `submit-lead` with `namtap-submit-lead-function.ts`; create `send-email` and `email-inbound` from their files. Verify JWT off for all three (each checks its caller itself: `send-email` requires a signed-in staff member, `email-inbound` requires Resend's signature).
4. Resend > Webhooks > Add webhook: endpoint `https://<project-ref>.supabase.co/functions/v1/email-inbound`, event `email.received`. Copy its signing secret into Edge Functions > Secrets as `RESEND_WEBHOOK_SECRET`. Without it every incoming notification is refused.
5. Test: submit an enquiry (the visitor gets a confirmation, `sales@namtap.com` gets the alert, and the alert appears in the Sales inbox at `/admin/` > Communications); send an email to `consultation@namtap.com` from outside and check it appears; reply from the staff area.

Checked in the editor preview only: both enquiry emails were accepted by Resend, a staff reply was sent from `sales@namtap.com`, unsigned incoming notifications and signed-out send requests were refused. Not checked: the Resend webhook delivering real incoming mail, and anything in the production project.
