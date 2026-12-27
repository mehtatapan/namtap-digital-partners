-- Added independently of staff changes. Existing enquiries retain their original ids.
alter table public.leads add column if not exists submission_id uuid;
create unique index if not exists leads_submission_idx on public.leads(submission_id);
create index if not exists leads_email_time_idx on public.leads(email,created_at desc);
create schema if not exists namtap_private;
revoke all on schema namtap_private from public, anon, authenticated;
create or replace function namtap_private.limit_enquiries()
returns trigger language plpgsql set search_path=''
as $$
begin
  if new.submission_id is null then return new; end if;
  perform pg_advisory_xact_lock(hashtextextended(lower(new.email),0));
  if exists (select 1 from public.leads where submission_id = new.submission_id) then
    raise unique_violation using message='Repeated request';
  end if;
  if (select count(*) from public.leads where email=lower(new.email) and created_at > now()-interval '1 hour') >= 5 then
    raise exception using errcode='PT429', message='Too many enquiries';
  end if;
  return new;
end $$;
revoke execute on function namtap_private.limit_enquiries() from public, anon, authenticated;
create or replace trigger namtap_limit_enquiries before insert on public.leads
for each row execute function namtap_private.limit_enquiries();
