-- Deletes old form submissions once a day, to match the periods on /privacy.
-- safety_reports is left out on purpose: those are kept at least 7 years and reviewed by hand before deletion.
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
  delete from public.partner_inquiries where created_at < now() - interval '3 years';
  delete from public.donation_notify_list where created_at < now() - interval '3 years';
end;
$$;

-- Site visitors must not be able to call this through the public API.
revoke execute on function public.purge_expired_submissions() from public, anon, authenticated;

-- 03:15 in the database's time zone, which is UTC on Supabase. Running this again replaces the same job.
select cron.schedule('bgwyp-retention', '15 3 * * *', 'select public.purge_expired_submissions()');
