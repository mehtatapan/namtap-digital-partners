-- Namtap Consultancy Inc. — upgrade 001: staff area.
-- Run in the SQL Editor of the project that already has the fresh-install tables.
-- Safe to run more than once: it only adds what is missing and never deletes data.
--
-- BEFORE running it, create the first administrator's account:
--   Authentication > Users > Add user > Send invitation > namtapconsultancyinc@gmail.com
-- The last statement gives that account the administrator role and tells you whether it worked.

begin;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  timezone text not null default 'America/Toronto',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_display_name_length check (char_length(display_name) <= 80)
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

drop policy if exists "Staff and owner read profiles" on public.profiles;
create policy "Staff and owner read profiles" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_lead_staff()));
drop policy if exists "Users create own profile" on public.profiles;
create policy "Users create own profile" on public.profiles for insert to authenticated
  with check (id = (select auth.uid()));
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at before update on public.profiles
  for each row execute function public.touch_updated_at();

create index if not exists leads_assigned_to_idx on public.leads (assigned_to);

insert into public.user_roles (user_id, role)
select id, 'admin' from auth.users where lower(email) = 'namtapconsultancyinc@gmail.com'
on conflict (user_id, role) do nothing;

commit;

select case
  when exists (
    select 1 from public.user_roles r join auth.users u on u.id = r.user_id
    where lower(u.email) = 'namtapconsultancyinc@gmail.com' and r.role = 'admin'
  ) then 'Done: namtapconsultancyinc@gmail.com is an administrator.'
  else 'Tables are ready, but namtapconsultancyinc@gmail.com has no account yet. Invite it under Authentication > Users, then run this script again.'
end as result;
