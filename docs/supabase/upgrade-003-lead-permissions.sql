-- External Namtap production only. After 002. Preserve existing records and roles.
-- Use the caller's own user_roles policy instead of definer privileges.
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security invoker set search_path = ''
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;
create or replace function public.is_lead_staff()
returns boolean language sql stable security invoker set search_path = ''
as $$ select exists (select 1 from public.user_roles where user_id = auth.uid() and role in ('admin','sales')) $$;
revoke execute on function public.has_role(uuid,public.app_role), public.is_lead_staff() from public, anon;
grant execute on function public.has_role(uuid,public.app_role), public.is_lead_staff() to authenticated, service_role;

alter policy "Lead staff read leads" on public.leads to authenticated using (
  (select public.has_role(auth.uid(),'admin')) or
  (assigned_to = (select auth.uid()) and (select public.has_role(auth.uid(),'sales')))
);
alter policy "Lead staff update leads" on public.leads to authenticated using (
  (select public.has_role(auth.uid(),'admin')) or
  (assigned_to = (select auth.uid()) and (select public.has_role(auth.uid(),'sales')))
) with check (
  (select public.has_role(auth.uid(),'admin')) or
  (assigned_to = (select auth.uid()) and (select public.has_role(auth.uid(),'sales')))
);
revoke update on public.leads from authenticated;
grant update (status,assigned_to) on public.leads to authenticated;
alter policy "Lead staff read notes" on public.lead_notes to authenticated using (
  exists (select 1 from public.leads l where l.id=lead_id)
);
alter policy "Lead staff add notes" on public.lead_notes to authenticated with check (
  author_id=(select auth.uid()) and kind='note' and length(trim(body)) between 1 and 4000
  and exists (select 1 from public.leads l where l.id=lead_id)
);
revoke insert on public.lead_notes from authenticated;
grant insert (lead_id,body,kind) on public.lead_notes to authenticated;
alter policy "Staff and owner read profiles" on public.profiles to authenticated using (
  id=(select auth.uid()) or (select public.has_role(auth.uid(),'admin'))
);

create schema if not exists namtap_private;
revoke all on schema namtap_private from public, anon, authenticated;
create or replace function namtap_private.audit_lead_change()
returns trigger language plpgsql security definer set search_path=''
as $$
declare actor uuid := auth.uid();
begin
  if actor is null then return new; end if;
  if new.assigned_to is distinct from old.assigned_to then
    if not public.has_role(actor,'admin') then raise exception 'Administrator required'; end if;
    if new.assigned_to is not null and not exists (
      select 1 from public.user_roles where user_id=new.assigned_to and role in ('admin','sales')
    ) then raise exception 'Select an active staff member'; end if;
    insert into public.lead_notes(lead_id,author_id,kind,body)
      values(new.id,actor,'assignment',format('Owner changed from %s to %s.',coalesce(old.assigned_to::text,'unassigned'),coalesce(new.assigned_to::text,'unassigned')));
  end if;
  if new.status is distinct from old.status then
    insert into public.lead_notes(lead_id,author_id,kind,body)
      values(new.id,actor,'status',format('Status changed from %s to %s.',old.status,new.status));
  end if;
  return new;
end $$;
revoke execute on function namtap_private.audit_lead_change() from public,anon,authenticated;
create or replace trigger namtap_lead_history after update of assigned_to,status on public.leads
for each row execute function namtap_private.audit_lead_change();
create index if not exists leads_assigned_to_idx on public.leads(assigned_to);
create index if not exists lead_notes_history_idx on public.lead_notes(lead_id,created_at desc,id);
