# Roadmap: Namtap master specification (62 sections)

## Done
- Central company settings (`src/config/site.ts`): namtap.com, business email and phone; unverified details left blank.
- 47 pages pre-rendered to real HTML at build time: home, services hub + 16 services, 4 solutions, 7 industries, 7 technologies, engagement models, about, contact, case studies, insights, privacy policy, terms of use. /portfolio redirects to /case-studies.
- Per-page titles, descriptions, canonical addresses, sharing tags and structured data; sitemap.xml, robots.txt (AI training crawlers blocked) and llms.txt generated at build.
- Contact form saves enquiries through a server function into the protected `leads` table; honest success and error states.
- Unverified statistics, testimonials, portfolio results, placeholder contact details, social links and the newsletter form removed.
- GitHub workflow builds with the right address and sub-folder.

## Still to do, in order
2. Detail pages for individual case studies and articles (`case-studies.$slug`, `insights.$slug`), needed before the first one is published.
3. Automated SEO and enquiry validation checks added and passing; broaden tests for CRM security, analytics and external deployment as those modules are implemented.
4. Documents: implementation report, owner checklist, keyword map, 30-article content backlog, monthly AI-visibility review.
5. Performance: shrink the main script (currently about 443 kB), check mobile, accessibility and Core Web Vitals; remove unused components.
6. Location pages (Canada, Ontario, Toronto) once service areas are confirmed.
7. IndexNow, Search Console and Bing verification once namtap.com is live.

## Waiting on the owner
- Pointing namtap.com at the hosting.
- Business address, official social profile links, founder biography, approved case studies and testimonials.
- Confirmation of prices ($1,500 websites, $750/month SEO, $85/hour) and legal review of the privacy policy and terms.

## Production platform specification (40 sections)
- Done: Vercel static hosting configuration and setup documents; public HTML/validation checks pass and run in a separate GitHub quality workflow. No hosted deployment verification yet.
- Owner confirmed: separate production Supabase project created, not connected; staff profiles required, permissions separate.
- Done: fresh-install script for the empty external project (`docs/supabase/fresh-install.sql`), tested on a throwaway database. Waiting: owner runs it, adds the `submit-lead` function and sets the Vercel variables.
- Next: staff authentication with profiles, invitation-only access, password reset and administrator MFA.
- Next: scoped CRM permissions, lead idempotency and notifications; then consent-based analytics, CRM modules and reports.
- Waiting: external project connection and owner-approved cutover; email provider/domain credentials; hosted Vercel checks.
- Preserve the outstanding public-content and growth work above.
- Open quality issue: existing repository lint fails (formatting errors and four route hook-naming errors); this preparation phase does not claim a clean lint run.

## Staff area (27 Dec 2026)
- Resend SMTP: owner selected the Namtap Consultancy account for all SMTP; connector linked and `namtap.com` verified for sending. External production SMTP must still be saved by the owner using a real Resend API key; setup instructions are in `docs/SUPABASE_SETUP.md`. Password-reset logs confirmed email-rate-limit failures; real reset and invitation delivery remain unverified.
- Password-reset correction: dedicated non-indexable /reset-password/ page, legacy email-link handling before auth initializes, expired-link recovery and visible save confirmation. Owner must allow the reset URL in external production auth settings and redeploy; real email-link verification remains pending.
- Done and checked in the preview with a temporary test staff member: /admin/ sign-in, refusal without a role, enquiry list with search and filters, detail, status changes with history, assignment, notes, spreadsheet export, staff profiles, staff list.
- Done, not exercised end to end: sending an invitation email, the invitation/password-reset link flow, changing or removing another person's role.
- Waiting on the owner (production Supabase project): run `docs/supabase/upgrade-001-staff-area.sql`, create the `manage-staff` function (Verify JWT off), invite namtapconsultancyinc@gmail.com under Authentication > Users, add https://namtap.com/admin/ to the allowed redirect addresses.
- Still to do: administrator two-step sign-in, limiting sales staff to their assigned enquiries, duplicate-enquiry protection, consent-based analytics and reports, companies/contacts/tasks/campaigns, audit log, case-study and article detail pages, content backlog, lint clean-up.

## Email identities and shared inboxes (27 Dec 2026)
- Done: only sales@, consultation@ and noreply@namtap.com exist, defined once in `supabase/functions/_shared/email-identities.ts`; the public site shows sales@namtap.com instead of the Gmail address.
- Done and checked in the preview: enquiry alert (from sales@, reply goes to the enquirer) and visitor confirmation (from consultation@), Communications section with Sales and Consultation inboxes, reading, replying and new messages; noreply@ is sign-in only.
- Waiting on the owner (production Supabase project): run `docs/supabase/upgrade-002-email.sql`, add `RESEND_API_KEY` and `RESEND_WEBHOOK_SECRET`, update `submit-lead`, create `send-email` and `email-inbound`, add the Resend `email.received` webhook, set the SMTP sender to noreply@namtap.com. Steps in `docs/SUPABASE_SETUP.md`.
- Not checked: real incoming mail through the Resend webhook; anything in production.
- Later: attachments, meeting confirmations (no booking feature yet), linking messages inside each enquiry's detail view.
