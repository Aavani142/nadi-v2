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

-- ───────────────────────── seed: the events already on the site ─────────────────────────
insert into public.events (slug, title, date, date_label, time, location, description, category, initiative, status, image_url, image_alt, instagram_url, related_urls, registration_url, posted_on, priority, featured, published, source) values
  ('disability-social-audit-2026', 'Disability Social Audit — fieldwork begins', null, 'Fieldwork under way', null, 'Railway stations, bus terminals, parks, malls and roads', 'NADI Foundation''s Disability Social Audit team has begun fieldwork to assess how accessible public spaces and infrastructure are — documenting barriers and the everyday challenges faced by persons with disabilities, to advocate for more inclusive public spaces.', 'research', null, 'ongoing', '/assets/events/disability-social-audit.webp', 'The Disability Social Audit team working through documents together at Kappiness', 'https://www.instagram.com/p/DfHXneTEyv5/', '{}'::text[], null, '2026-10-30', 10, true, true, 'Instagram @nadi.india'),
  ('navajeevana-aaa-training', 'AAA Training: Building Resilience in Everyday Life', null, 'Date to be confirmed', null, 'Vyapara Bhavan, Valad', 'A Navajeevana training programme for ASHA workers, Anganwadi workers and ANMs on emotional resilience, coping strategies and handling everyday challenges while prioritising personal well-being. Trainer: Aravind VP. With HLL Lifecare Limited and HLL Management Academy.', 'training', 'navajeevana', 'announced', '/assets/events/navajeevana-aaa-training.webp', 'Poster for the AAA Training programme for ASHA workers, Anganwadi workers and ANMs', 'https://www.instagram.com/p/DfKNfcCk9ve/', '{}'::text[], null, '2026-10-31', 5, false, true, 'Instagram @navajeevana_'),
  ('un-day-expert-webinar-2026', 'Expert Webinar on United Nations Day: From Crisis to Resilience', '2026-10-26', null, '6:30 PM IST', 'Online (Zoom)', 'A Youth for Action expert webinar on the future of humanitarian action, with Vrindhanath M. C., Programme Officer, United Nations Mine Action Service (UNMAS), Nigeria. Organised in association with the Department of Disaster Management, Loyola College, Thiruvananthapuram.', 'webinar', 'yfa', 'completed', '/assets/events/un-day-expert-webinar.webp', 'Poster for the Expert Webinar in observance of United Nations Day', 'https://www.instagram.com/p/De02n9Dzubs/', '{}'::text[], null, '2026-10-22', 0, false, true, 'Instagram @youth_4_action'),
  ('udid-awareness-2026', 'Understanding the UDID card', null, 'Posted 28 Oct 2026', null, null, 'An awareness campaign explaining the Unique Disability ID (UDID) and how it helps persons with disabilities — "Inclusion is not charity. It is a right."', 'awareness', null, 'completed', '/assets/events/udid-awareness.webp', 'Campaign graphic: Unique Disability ID (UDID) — one ID, easier access, greater inclusion', 'https://www.instagram.com/p/DfCWdY5E8fQ/', '{}'::text[], null, '2026-10-28', 0, false, true, 'Instagram @nadi.india'),
  ('youth-room-debate-3', 'The Youth Room — Debate Series 3', '2026-10-18', null, '4:00 PM onwards', 'Kappiness Mental Health Café & Therapeutic Centre, Thiruvananthapuram', 'An open youth debate: "Job ready or just degree ready? Who is responsible for youth employability?" Participants debated whether higher education should prepare graduates for degrees or for the workforce. Free entry, with participation certificates. Presented with Tatvika Avalokanam.', 'dialogue', 'yfa', 'completed', '/assets/events/youth-room-debate-3.webp', 'Participants seated in a circle during The Youth Room debate at Kappiness', 'https://www.instagram.com/p/Deqa3iOD3Gf/', array['https://www.instagram.com/p/Ded6nGdvKyX/']::text[], null, '2026-10-18', 0, false, true, 'Instagram @youth_4_action'),
  ('job-drive-atm-custodian-2026', 'Job Drive — ATM Operations (Custodian)', '2026-10-14', null, '10:00 AM', 'Two-Thirds Foundation Community Space, Perumathura, Thiruvananthapuram', 'A Youth for Action job drive for 20 ATM Operations (Custodian) vacancies, organised by NADI Foundation with Two-Thirds Foundation and Hitachi — a step towards bringing youth closer to employment opportunities.', 'livelihood', 'yfa', 'completed', '/assets/events/job-drive-atm-custodian.webp', 'Candidates attending a session at the job drive in Perumathura', 'https://www.instagram.com/p/Deg6WSMj8PU/', array['https://www.instagram.com/p/DebdDZZz5xW/']::text[], null, '2026-10-15', 0, false, true, 'Instagram @youth_4_action, @nadi.india'),
  ('ekatva-convocation-2026', 'EKATVA Convocation Ceremony', '2026-06-12', null, null, 'EMS Hall, District Panchayat, Ernakulam', '17 transgender beneficiaries who completed the beautician training programme — written, practical and viva assessments — were recognised with certificates and mementos.', 'milestone', 'ekatva', 'completed', '/assets/img/ekatva-convocation.webp', 'EKATVA beneficiaries in graduation gowns at the convocation ceremony', null, '{}'::text[], null, null, 0, false, true, 'NADI Foundation');
