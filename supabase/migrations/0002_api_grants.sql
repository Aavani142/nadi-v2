-- Let the website's roles reach the tables through Supabase's API.
-- Newer Supabase projects no longer grant new tables to `anon` / `authenticated` automatically. These
-- grants only open the door: which rows each role may read or change is still decided by the
-- row-level security policies in 0001 (visitors: published rows only; admins: everything).

grant select on public.events, public.publications to anon, authenticated;
grant insert, update, delete on public.events, public.publications to authenticated;
grant select on public.admins to authenticated;   -- an admin can only see their own row (policy in 0001)
