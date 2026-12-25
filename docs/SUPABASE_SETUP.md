# External production database preparation

Status: the owner has created a Namtap-owned Supabase project but has not connected it. No external schema, users, data or functions have been modified or verified.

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
