# NADI website backend (Supabase)

Staff add and edit **events** and **research papers** at **`/admin`** on the website
(e.g. `https://nadi-v2.vercel.app/admin`). It isn't linked from the site, and search engines are told not to index it.

| What | Where it appears | Stored in |
|---|---|---|
| Events (with a photo) | Homepage "What's happening at NADI", Research page field log, each project page | `events` table, photos in the `event-images` bucket |
| Research papers, reports, briefs (PDF or link) | Research page → Publications | `publications` table, PDFs in the `publications` bucket |

Until the site is connected, it shows the events built into `src/data/events.js`, and `/admin` says
"Not connected yet". Nothing breaks.

## One-time setup (about 10 minutes)

1. **Create the project.** Sign in at [supabase.com](https://supabase.com) with the NADI account → **New project** →
   name `nadi-website`, region **South Asia (Mumbai)**. Keep the database password somewhere safe.
2. **Create the tables, storage and security rules.** Open **SQL Editor** → **New query** → paste the whole of
   [`migrations/0001_nadi_content.sql`](migrations/0001_nadi_content.sql) → **Run**; then the same with
   [`migrations/0002_api_grants.sql`](migrations/0002_api_grants.sql) (newer projects need these grants before the website can read the tables).
   0001 also copies in the 7 events already on the site, so nothing disappears when you connect.
3. **Turn off public sign-up.** Go to **Authentication → Sign In / Providers** and switch off **Allow new users to sign up**.
   (Even with sign-up on, the database only accepts changes from emails on the admin list. Switching it off is a second lock.)
4. **Set where the emails link to.** Go to **Authentication → URL Configuration**. Set **Site URL** to
   `https://nadi-v2.vercel.app/admin` (or the final domain + `/admin`), and add `http://localhost:5173/admin` under **Redirect URLs**.
5. **Add the staff who may edit.** For each person:
   - **Table Editor → admins → Insert row**, enter their email in lowercase.
   - **Authentication → Users → Add user → Send invitation**, with the same email.

   They get an email, click it, choose a password on `/admin`, and can start adding content.
   To remove someone, delete their row in `admins` (and the user, if you like).
6. **Connect the website.** Go to **Project Settings → API**, then copy the **Project URL** and the **anon / publishable key**:
   - **Live site:** in Vercel, open the project → **Settings → Environment Variables**. Add `VITE_SUPABASE_URL` and
     `VITE_SUPABASE_ANON_KEY` for Production and Preview, then **redeploy**.
   - **On your computer:** copy `.env.example` to `.env.local`, fill in both values, and restart `npm run dev`.

   Both values are meant to be public: they ship in the browser, and the security rules decide what each visitor may do.
   Never put the `service_role` key in the website.

## Who can do what

Enforced by the database itself (row-level security in `schema.sql`), whatever the website code does:

- **Anyone** sees published events and papers, and can open their photos and PDFs.
- **Admins** (signed in, email in `admins`) also see drafts, and can add, edit, publish and delete.
  They can upload images (JPG/PNG/WebP, up to 5 MB) and PDFs (up to 25 MB) into these two buckets only.
- **Everyone else**, including a signed-in account that isn't on the list, can't change anything.

These rules were checked against a real Postgres before release (visitors, strangers and admins, for reads, writes and uploads).

## Changing the schema

Edit `schema.sql`, then run `node scripts/build-migration.mjs` to regenerate the migration with the current seed events.
On a project that already has data, write a new numbered migration (`0002_….sql`) instead of re-running 0001.

Note: Supabase's free plan pauses a project after a week with no requests. A live site with visitors keeps it awake.
If it ever pauses, restore it from the dashboard; the website shows its built-in events in the meantime.
