-- Daily totals of chat messages that got the safety reply or the blocked reply.
-- Holds a date, a category and a number. No message text, IP address or visitor identifier.
create table if not exists public.chat_flag_counts (
  day date not null,
  category text not null check (category in ('safety', 'blocked')),
  total integer not null default 0 check (total >= 0),
  primary key (day, category)
);

-- Row level security with no policies: site visitors and signed-in users can neither read nor write.
alter table public.chat_flag_counts enable row level security;
revoke all on public.chat_flag_counts from public, anon, authenticated;
grant select, insert, update on public.chat_flag_counts to service_role;

-- Adds one to today's total, by Baltimore date. Only the server's secret key may call it.
create or replace function public.count_chat_flag(flag text)
returns void
language sql
set search_path = ''
as $$
  insert into public.chat_flag_counts as counts (day, category, total)
  values ((now() at time zone 'America/New_York')::date, flag, 1)
  on conflict (day, category) do update set total = counts.total + 1;
$$;

revoke execute on function public.count_chat_flag(text) from public, anon, authenticated;
grant execute on function public.count_chat_flag(text) to service_role;
