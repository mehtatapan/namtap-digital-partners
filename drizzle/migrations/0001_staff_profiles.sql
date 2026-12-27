create table public.profiles (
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
create policy "Staff and owner read profiles" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_lead_staff()));
create policy "Users create own profile" on public.profiles for insert to authenticated
  with check (id = (select auth.uid()));
create policy "Users update own profile" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create trigger profiles_touch_updated_at before update on public.profiles
  for each row execute function public.touch_updated_at();
create index if not exists leads_assigned_to_idx on public.leads (assigned_to);