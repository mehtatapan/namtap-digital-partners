-- Namtap Consultancy Inc. — fresh install for an EMPTY Supabase project.
-- Run once in the project's SQL Editor. It creates the enquiry tables, staff roles and access rules
-- that the website's contact form needs. It is the same structure the Lovable preview uses today.
-- Do NOT run it on a project that already contains these tables: it stops with an error and changes nothing.
-- Not included yet: staff profiles, lead assignment rules, CRM and analytics tables (added later as an upgrade script).

begin;

create type public.app_role as enum ('admin', 'sales', 'editor');
create type public.lead_status as enum ('new','contacted','qualified','discovery_scheduled','proposal_sent','negotiation','won','lost','archived');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
create or replace function public.is_lead_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and role in ('admin','sales'))
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;
revoke execute on function public.is_lead_staff() from public, anon;
grant execute on function public.is_lead_staff() to authenticated, service_role;

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status public.lead_status not null default 'new',
  request_type text not null default 'consultation',
  full_name text not null,
  email text not null,
  phone text,
  company text,
  company_size text,
  country text,
  service text,
  message text not null,
  budget text,
  timeline text,
  contact_method text,
  engagement_model text,
  privacy_consent boolean not null default false,
  landing_page text,
  referrer text,
  referrer_domain text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  assigned_to uuid,
  notification_status text not null default 'pending',
  notification_attempts integer not null default 0,
  notified_at timestamptz
);
create index leads_created_at_idx on public.leads (created_at desc);
create index leads_status_idx on public.leads (status, created_at desc);
grant select, update on public.leads to authenticated;
grant all on public.leads to service_role;
alter table public.leads enable row level security;
create policy "Lead staff read leads" on public.leads for select to authenticated using ((select public.is_lead_staff()));
create policy "Lead staff update leads" on public.leads for update to authenticated using ((select public.is_lead_staff())) with check ((select public.is_lead_staff()));

create table public.lead_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  author_id uuid not null default auth.uid(),
  kind text not null default 'note',
  body text not null,
  created_at timestamptz not null default now()
);
create index lead_notes_lead_id_idx on public.lead_notes (lead_id, created_at desc);
grant select, insert on public.lead_notes to authenticated;
grant all on public.lead_notes to service_role;
alter table public.lead_notes enable row level security;
create policy "Lead staff read notes" on public.lead_notes for select to authenticated using ((select public.is_lead_staff()));
create policy "Lead staff add notes" on public.lead_notes for insert to authenticated with check ((select public.is_lead_staff()) and author_id = (select auth.uid()));

create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end $$;
create trigger leads_touch_updated_at before update on public.leads for each row execute function public.touch_updated_at();

commit;

-- AFTER the script succeeds, to make yourself an administrator:
-- 1. Authentication > Users > Add user (your email and a strong password).
-- 2. Run the line below with your own email address:
--
-- insert into public.user_roles (user_id, role)
-- select id, 'admin' from auth.users where email = 'you@example.com';
