-- NADI Foundation website: events, research publications, their uploaded files, and who may edit them.
--
-- Run once on a new Supabase project (SQL editor → paste → Run), or apply as a migration.
-- The generated migration supabase/migrations/0001_nadi_content.sql is this file plus the seed of the
-- events already on the site (scripts/build-migration.mjs writes it).
--
-- Who can do what (row-level security):
--   anyone          reads published events and publications, and the uploaded images and PDFs
--   admins          (emails listed in public.admins, signed in) read everything, add, edit and delete
--   nobody else     can write: there is no public sign-up, and every write checks public.is_admin()

-- ───────────────────────── admins ─────────────────────────
create table public.admins (
  email      text primary key check (email = lower(email)),
  added_at   timestamptz not null default now()
);
comment on table public.admins is 'Staff who may edit the website content. Add a row, then invite the same email under Authentication → Users.';

-- true when the signed-in user's email is on the admin list
create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.admins a where a.email = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

alter table public.admins enable row level security;
-- a signed-in user may see only their own row (the admin page uses this to check access)
create policy "admins: see own row" on public.admins for select to authenticated
  using (email = lower(coalesce(auth.jwt() ->> 'email', '')));

-- ───────────────────────── shared ─────────────────────────
create function public.touch_updated() returns trigger
language plpgsql set search_path = ''
as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end;
$$;

-- ───────────────────────── events ─────────────────────────
create table public.events (
  id                uuid primary key default gen_random_uuid(),
  slug              text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title             text not null check (length(trim(title)) > 0),
  date              date,                       -- the event's own date, only if known
  date_label        text,                       -- shown instead of a date, e.g. 'Date to be confirmed'
  time              text,                       -- as stated, e.g. '6:30 PM IST'
  location          text,
  description       text not null default '',
  category          text not null check (category in ('research','training','webinar','dialogue','livelihood','awareness','milestone')),
  initiative        text check (initiative in ('kappiness','prabodhini','yfa','ekatva','navajeevana')),
  status            text not null default 'announced' check (status in ('upcoming','ongoing','completed','announced')),
  image_url         text,                       -- public URL (storage bucket event-images, or a site asset path)
  image_path        text,                       -- object path in event-images, when uploaded here
  image_alt         text,
  instagram_url     text,
  related_urls      text[] not null default '{}',
  registration_url  text,                       -- only an official NADI registration link
  posted_on         date,
  priority          integer not null default 0,
  featured          boolean not null default false,
  published         boolean not null default false,
  source            text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  updated_by        uuid default auth.uid()
);
create index events_published_idx on public.events (published);
create trigger events_touch before update on public.events for each row execute function public.touch_updated();

alter table public.events enable row level security;
create policy "events: public reads published" on public.events for select to anon, authenticated
  using (published or public.is_admin());
create policy "events: admins insert" on public.events for insert to authenticated with check (public.is_admin());
create policy "events: admins update" on public.events for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "events: admins delete" on public.events for delete to authenticated using (public.is_admin());

-- ───────────────────────── publications ─────────────────────────
create table public.publications (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title         text not null check (length(trim(title)) > 0),
  authors       text,
  type          text not null default 'Paper' check (type in ('Paper','Report','Brief')),
  published_on  date,
  summary       text,
  file_url      text,                           -- public URL of the uploaded PDF
  file_path     text,                           -- object path in the publications bucket
  external_url  text,                           -- or a link elsewhere (journal, DOI)
  published     boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  updated_by    uuid default auth.uid(),
  constraint publications_has_link check (file_url is not null or external_url is not null)
);
create index publications_published_idx on public.publications (published);
create trigger publications_touch before update on public.publications for each row execute function public.touch_updated();

alter table public.publications enable row level security;
create policy "publications: public reads published" on public.publications for select to anon, authenticated
  using (published or public.is_admin());
create policy "publications: admins insert" on public.publications for insert to authenticated with check (public.is_admin());
create policy "publications: admins update" on public.publications for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "publications: admins delete" on public.publications for delete to authenticated using (public.is_admin());

-- ───────────────────────── uploaded files ─────────────────────────
-- public buckets: anyone can open a file by its URL; only admins can add, replace or remove files
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('event-images', 'event-images', true, 5242880,  array['image/jpeg','image/png','image/webp']),   -- 5 MB
  ('publications', 'publications', true, 26214400, array['application/pdf']);                      -- 25 MB

-- (admins also need to read the file records: an upload reads its own record back)
create policy "files: admins read" on storage.objects for select to authenticated
  using (bucket_id in ('event-images','publications') and public.is_admin());
create policy "files: admins upload" on storage.objects for insert to authenticated
  with check (bucket_id in ('event-images','publications') and public.is_admin());
create policy "files: admins replace" on storage.objects for update to authenticated
  using (bucket_id in ('event-images','publications') and public.is_admin())
  with check (bucket_id in ('event-images','publications') and public.is_admin());
create policy "files: admins remove" on storage.objects for delete to authenticated
  using (bucket_id in ('event-images','publications') and public.is_admin());
