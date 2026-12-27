-- Deletes old form submissions once a day, to match the periods on /privacy.
-- safety_reports is left out on purpose: those are kept at least 7 years and reviewed by hand before deletion.

-- program_updates comes from 0004. Without it the nightly job would fail and delete nothing, so stop here.
do $$ begin
  if to_regclass('public.program_updates') is null then
    raise exception 'STOP: the Get updates table is missing. Turn on Get updates saving first, then run this again. Nothing was changed.';
  end if;
end $$;

create extension if not exists pg_cron;

create or replace function public.purge_expired_submissions()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.contact_messages where created_at < now() - interval '2 years';
  delete from public.volunteer_applications where created_at < now() - interval '2 years';
  delete from public.interest_list where created_at < now() - interval '2 years';
  delete from public.program_updates where created_at < now() - interval '2 years';
  delete from public.partner_inquiries where created_at < now() - interval '3 years';
  delete from public.donation_notify_list where created_at < now() - interval '3 years';
end;
$$;

-- Site visitors must not be able to call this through the public API.
revoke execute on function public.purge_expired_submissions() from public, anon, authenticated;

-- 03:15 in the database's time zone, which is UTC on Supabase. Running this again replaces the same job.
select cron.schedule('bgwyp-retention', '15 3 * * *', 'select public.purge_expired_submissions()');
