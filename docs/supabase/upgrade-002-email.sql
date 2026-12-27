-- Namtap upgrade 002: shared email inboxes for the staff area (Communications).
-- Run once in the production project's SQL Editor after upgrade 001. Safe to run again.
-- Stores messages received at and sent from sales@namtap.com and consultation@namtap.com.
-- Administrators with a verified second factor can read messages and mark them read; only server functions can add them.

create table if not exists public.email_messages (
  id uuid primary key default gen_random_uuid(),
  direction text not null check (direction in ('inbound', 'outbound')),
  mailbox text not null check (mailbox in ('sales', 'consultation')),
  from_address text not null,
  reply_to text,
  to_addresses text[] not null default '{}',
  subject text not null default '',
  body_text text not null default '',
  provider_id text unique,
  message_id text,
  in_reply_to text,
  lead_id uuid references public.leads(id) on delete set null,
  sent_by uuid,
  status text not null default 'received' check (status in ('received', 'sent', 'failed')),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists email_messages_mailbox_created_idx on public.email_messages (mailbox, created_at desc, id);
create index if not exists email_messages_lead_idx on public.email_messages (lead_id);

revoke all on public.email_messages from public, anon, authenticated;
grant select on public.email_messages to authenticated;
grant update (is_read) on public.email_messages to authenticated;
grant all on public.email_messages to service_role;

alter table public.email_messages enable row level security;

drop policy if exists "Lead staff read email" on public.email_messages;
create policy "Lead staff read email" on public.email_messages for select to authenticated
  using ((select public.has_role(auth.uid(), 'admin') and auth.jwt()->>'aal' = 'aal2'));

drop policy if exists "Lead staff mark email read" on public.email_messages;
create policy "Lead staff mark email read" on public.email_messages for update to authenticated
  using ((select public.has_role(auth.uid(), 'admin') and auth.jwt()->>'aal' = 'aal2')) with check ((select public.has_role(auth.uid(), 'admin') and auth.jwt()->>'aal' = 'aal2'));
