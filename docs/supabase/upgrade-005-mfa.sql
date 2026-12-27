-- Requires the production authenticator enrolment UI. Keep role lookup available during login.
do $policy$
declare target text;
begin
  foreach target in array array['leads','lead_notes','profiles','email_messages'] loop
    if not exists(select 1 from pg_policies where schemaname='public' and tablename=target and policyname='Verified staff sessions') then
      execute format('create policy "Verified staff sessions" on public.%I as restrictive for all to authenticated
        using ((select auth.jwt()->>''aal'') = ''aal2'' and (select public.is_lead_staff()))
        with check ((select auth.jwt()->>''aal'') = ''aal2'' and (select public.is_lead_staff()))',target);
    end if;
  end loop;
end $policy$;
