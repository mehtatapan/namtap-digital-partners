# Namtap production operations

The production host is https://www.namtap.com. The Vercel team is namtap and the Git repository is mehtatapan/namtap-digital-partners. The production Supabase reference is yqdpvjkiecnwcytlpstm. Use the external production project only. Leave Lovable Cloud and unrelated projects unchanged.

## Release checks

- Confirm the production git SHA in Vercel. Only production uses the Supabase integration. Vercel previews block enquiry submission and staff login.
- The live database already has the baseline and upgrades 001 through 006. Do not rerun a fresh install, bootstrap an admin, or replay old access policies. For a separate installation review the bootstrap identity in 001 first. Apply upgrades in numeric order before onboarding.
- Website deployment does not deploy Edge Functions. Deploy the matching function directories with their shared modules. Staff functions require a valid user JWT, a verified second factor and an admin role inside the handler. The inbound webhook verifies its signed raw body. Public functions validate requests without a user session.
- Confirm https://www.namtap.com/admin/ and https://www.namtap.com/reset-password/ are exact allowed redirects in Supabase Auth. Use https://www.namtap.com as Site URL. Keep authenticator enrollment and verification enabled. Keep recovery access to the Supabase dashboard. A project owner can remove a lost factor from the affected Auth user after identity verification.
- Staff members need a staff role and an authenticator. Sales representatives can see assigned enquiries only. An administrator assigns leads after the representative signs in and creates a profile. Only administrators use the shared inboxes, analytics and CSV export.

## Email

Use Supabase Edge Function secrets. Never put server credentials in Vite, Git or a chat. Check presence under Staff → Email setup after authenticator verification.

- RESEND_API_KEY sends enquiry notifications and confirmations. Use a sending key restricted to the verified domain.
- RESEND_INBOUND_API_KEY retrieves received messages. Resend requires Full access for reading. Keep this key separate and protect it accordingly.
- In Resend subscribe to email.received at https://yqdpvjkiecnwcytlpstm.supabase.co/functions/v1/email-inbound and copy that endpoint's signing secret to RESEND_WEBHOOK_SECRET.
- LEAD_NOTIFICATION_EMAIL optionally routes internal alerts to a monitored destination. Without it, alerts go to the sales address.
- Supabase Auth SMTP is configured separately for noreply. Avoid link tracking for authentication emails.

Before inviting employees, test password reset and invitation with controlled accounts. Check the exact host, successful sign-in and two-step verification. Submit a labelled test enquiry only with permission. Check one CRM record, the staff alert and the visitor confirmation. Verify replies to both inboxes and replay one webhook to check deduplication. A pending alert needs investigation. There is no automated email retry queue.

## Analytics and continuity

Analytics starts after acceptance. A visit is scoped to the tab and expires after 30 minutes of inactivity. The dashboard reports daily UTC aggregates. Visible time is an estimate. Do not interpret counts as unique people. Public events are untrusted and can include automated traffic. When changing public routes update the record-visit allowlist and deploy it with the site. Keep GA4 disabled unless consent text, tracking configuration and enhanced measurement have been reviewed.

Verify the database backup window, retention, restoration rights and recovery procedure in Supabase. Rehearse recovery in an isolated project with outbound mail disabled before relying on the backup. For site rollback choose a compatible Vercel deployment. Never roll back access controls by reinstalling the database.
