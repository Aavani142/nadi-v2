// Writes supabase/migrations/0001_nadi_content.sql: the schema (supabase/schema.sql) followed by the
// events already on the site (src/data/events.js), so connecting the database loses nothing.
// Run: node scripts/build-migration.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { EVENTS } from '../src/data/events.js'

const root = new URL('..', import.meta.url)
const q = (v) => (v == null ? 'null' : `'${String(v).replace(/'/g, "''")}'`)
const arr = (a) => (a?.length ? `array[${a.map(q).join(', ')}]::text[]` : `'{}'::text[]`)

const cols = ['slug', 'title', 'date', 'date_label', 'time', 'location', 'description', 'category', 'initiative', 'status',
  'image_url', 'image_alt', 'instagram_url', 'related_urls', 'registration_url', 'posted_on', 'priority', 'featured', 'published', 'source']
const rows = EVENTS.map((e) => `  (${[
  q(e.id), q(e.title), q(e.date), q(e.dateLabel), q(e.time), q(e.location), q(e.description), q(e.category), q(e.initiative), q(e.status),
  q(e.image?.src), q(e.image?.alt), q(e.instagram), arr(e.related), q(e.registration), q(e.postedOn), e.priority ?? 0, !!e.featured,
  e.published !== false, q(e.source),
].join(', ')})`)

const schema = readFileSync(fileURLToPath(new URL('supabase/schema.sql', root)), 'utf8')
const sql = `${schema}
-- ───────────────────────── seed: the events already on the site ─────────────────────────
insert into public.events (${cols.join(', ')}) values
${rows.join(',\n')};
`
writeFileSync(fileURLToPath(new URL('supabase/migrations/0001_nadi_content.sql', root)), sql)
console.log(`wrote 0001_nadi_content.sql with ${EVENTS.length} events`)
