-- Daily aggregates only. No request bodies, contact details, query strings or browser identifiers.
create table if not exists public.site_counts (
  day date not null default (now() at time zone 'utc')::date,
  page text not null check (length(page) between 1 and 180),
  metric text not null check (metric in ('visit','view','seconds','generate_lead','contact_cta_click','proposal_request_click','consultation_booking_click','phone_click','email_click')),
  amount bigint not null default 0,
  primary key(day,page,metric)
);
alter table public.site_counts enable row level security;
revoke all on public.site_counts from public,anon,authenticated;
grant select on public.site_counts to authenticated;
grant select,insert,update on public.site_counts to service_role;
do $$ begin
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='site_counts' and policyname='Administrators read analytics') then
    create policy "Administrators read analytics" on public.site_counts for select to authenticated
      using ((select auth.jwt()->>'aal')='aal2' and (select public.has_role(auth.uid(),'admin')));
  end if;
end $$;

create or replace function public.add_site_count(p_page text,p_metric text,p_amount integer)
returns void language sql security invoker set search_path=''
as $$
  insert into public.site_counts(page,metric,amount)
  values (p_page,p_metric,case when p_metric='seconds' then greatest(1,least(p_amount,60)) else 1 end)
  on conflict(day,page,metric) do update set amount=public.site_counts.amount + excluded.amount;
$$;
revoke execute on function public.add_site_count(text,text,integer) from public,anon,authenticated;
grant execute on function public.add_site_count(text,text,integer) to service_role;

create or replace function public.site_report(days_back integer)
returns table(page text,visits bigint,views bigint,seconds bigint,enquiries bigint,actions bigint)
language sql stable security invoker set search_path=''
as $$
  select c.page,
    coalesce(sum(c.amount) filter(where metric='visit'),0)::bigint,
    coalesce(sum(c.amount) filter(where metric='view'),0)::bigint,
    coalesce(sum(c.amount) filter(where metric='seconds'),0)::bigint,
    coalesce(sum(c.amount) filter(where metric='generate_lead'),0)::bigint,
    coalesce(sum(c.amount) filter(where metric like '%_click'),0)::bigint
  from public.site_counts c where day >= (now() at time zone 'utc')::date - (greatest(1,least(days_back,90))-1)
  group by c.page order by 3 desc, c.page;
$$;
revoke execute on function public.site_report(integer) from public,anon;
grant execute on function public.site_report(integer) to authenticated;
