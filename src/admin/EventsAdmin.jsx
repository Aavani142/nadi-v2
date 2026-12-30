import { useCallback, useEffect, useState } from 'react'
import { CATEGORIES, STATUS_LABEL, resolveStatus } from '../data/events.js'
import { BUCKETS } from '../lib/supabase.js'
import { Button, Check, FilePick, Input, Notice, Select, Textarea, explain, removeFile, slugify, uploadFile } from './ui.jsx'

const INITIATIVES = [['', 'NADI Foundation (no single initiative)'], ['kappiness', 'Kappiness'], ['prabodhini', 'Prabodhini'], ['yfa', 'Youth for Action'], ['ekatva', 'Ekatva'], ['navajeevana', 'Navajeevana']]
const CATEGORY_OPTS = Object.entries(CATEGORIES).map(([k, c]) => [k, c.label])
const STATUS_OPTS = Object.entries(STATUS_LABEL).map(([k, l]) => [k, l])

const EMPTY = {
  slug: '', title: '', date: '', date_label: '', time: '', location: '', description: '', category: 'training',
  initiative: '', status: 'upcoming', image_url: null, image_path: null, image_alt: '', instagram_url: '',
  registration_url: '', posted_on: new Date().toISOString().slice(0, 10), priority: 0, featured: false, published: false, source: 'NADI Foundation',
}

const fmt = (d) => (d ? new Date(`${d}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : null)

/** The list of events, and the form to add or change one. */
export default function EventsAdmin({ sb }) {
  const [rows, setRows] = useState(null)
  const [err, setErr] = useState('')
  const [editing, setEditing] = useState(null) // null = list; {} = new; row = edit

  const load = useCallback(async () => {
    const { data, error } = await sb.from('events').select('*').order('date', { ascending: false, nullsFirst: true }).order('posted_on', { ascending: false })
    if (error) setErr(explain(error)); else { setErr(''); setRows(data) }
  }, [sb])
  useEffect(() => { load() }, [load])

  const togglePublished = async (r) => {
    const { error } = await sb.from('events').update({ published: !r.published }).eq('id', r.id)
    if (error) setErr(explain(error)); else load()
  }
  const remove = async (r) => {
    if (!window.confirm(`Delete "${r.title}"? This cannot be undone.`)) return
    const { error } = await sb.from('events').delete().eq('id', r.id)
    if (error) return setErr(explain(error))
    await removeFile(sb, BUCKETS.events, r.image_path)
    load()
  }

  if (editing) return <EventForm sb={sb} row={editing} onDone={() => { setEditing(null); load() }} />

  return (
    <section aria-labelledby="ev-h">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="ev-h" className="text-[1.6rem] font-semibold text-[#183D31]">Events</h2>
          <p className="mt-1 text-[14px] text-[#183D31]/70">Shown in "What's happening at NADI" on the homepage, on the Research page and on each project's page. Only published events appear on the site.</p>
        </div>
        <Button variant="accent" onClick={() => setEditing({})}>+ Add an event</Button>
      </div>
      {err && <div className="mt-6"><Notice tone="error">{err}</Notice></div>}
      {!rows ? <p className="mt-8 text-[14px] text-[#183D31]/60">Loading…</p>
        : !rows.length ? <p className="mt-8 text-[14px] text-[#183D31]/70">No events yet. Add the first one.</p>
        : (
          <ul className="mt-6 divide-y divide-[#183D31]/12 rounded-[8px] border border-[#183D31]/15 bg-white">
            {rows.map((r) => {
              const st = resolveStatus({ date: r.date, status: r.status })
              return (
                <li key={r.id} className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 p-4 sm:flex">
                  {r.image_url ? <img src={r.image_url} alt="" className="h-14 w-20 shrink-0 rounded-[4px] object-cover" /> : <span className="h-14 w-20 shrink-0 rounded-[4px] bg-[#EFEBE0]" />}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15.5px] font-semibold text-[#1F2A26]">{r.title}</p>
                    <p className="mt-0.5 text-[13px] text-[#183D31]/65">
                      {[fmt(r.date) || r.date_label || 'No date', CATEGORIES[r.category]?.label, STATUS_LABEL[st]].filter(Boolean).join(' · ')}
                      {r.featured && <span className="ml-2 rounded-[3px] bg-[#E9D47E] px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#4A3B0B]">Featured</span>}
                    </p>
                  </div>
                  <div className="col-span-2 flex flex-wrap items-center gap-2 sm:col-span-1 sm:shrink-0">
                  <button type="button" onClick={() => togglePublished(r)} aria-pressed={r.published}
                    className={`min-h-[36px] rounded-full px-3 text-[12.5px] font-bold ${r.published ? 'bg-[#183D31] text-[#F7F5EF]' : 'bg-[#EFEBE0] text-[#183D31]/70'}`}
                    title={r.published ? 'Visible on the website: click to hide' : 'Draft: click to publish'}>
                    {r.published ? 'Published' : 'Draft'}
                  </button>
                  <Button variant="ghost" onClick={() => setEditing(r)}>Edit</Button>
                  <Button variant="danger" onClick={() => remove(r)}>Delete</Button>
                </div>
                </li>
              )
            })}
          </ul>
        )}
    </section>
  )
}

function EventForm({ sb, row, onDone }) {
  const isNew = !row.id
  const [f, setF] = useState(() => {
    const base = { ...EMPTY, ...row }
    for (const k of Object.keys(EMPTY)) if (base[k] == null && typeof EMPTY[k] === 'string') base[k] = ''
    return base
  })
  const [slugTouched, setSlugTouched] = useState(!isNew)
  const [file, setFile] = useState(null)
  const [clearImage, setClearImage] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e?.target ? e.target.value : e }))

  const onTitle = (e) => {
    const title = e.target.value
    setF((s) => ({ ...s, title, slug: slugTouched ? s.slug : slugify(title) }))
  }

  const save = async (e) => {
    e.preventDefault()
    if (!f.title.trim()) return setErr('Give the event a title.')
    if (!f.description.trim()) return setErr('Add a short description of the event.')
    if ((file || f.image_url) && !clearImage && !f.image_alt.trim()) return setErr('Describe the photograph in a few words (for people who use screen readers).')
    setBusy(true); setErr('')
    let uploaded = null
    try {
      const out = {
        slug: slugify(f.slug || f.title), title: f.title.trim(), date: f.date || null, date_label: f.date ? null : (f.date_label.trim() || null),
        time: f.time.trim() || null, location: f.location.trim() || null, description: f.description.trim(), category: f.category,
        initiative: f.initiative || null, status: f.status, image_alt: f.image_alt.trim() || null,
        instagram_url: f.instagram_url.trim() || null, registration_url: f.registration_url.trim() || null,
        posted_on: f.posted_on || null, priority: Number(f.priority) || 0, featured: f.featured, published: f.published,
        source: f.source.trim() || null,
      }
      if (file) {
        uploaded = await uploadFile(sb, BUCKETS.events, file, out.slug)
        out.image_url = uploaded.url; out.image_path = uploaded.path
      } else if (clearImage) { out.image_url = null; out.image_path = null }
      const q = isNew ? sb.from('events').insert(out) : sb.from('events').update(out).eq('id', row.id)
      const { error } = await q
      if (error) throw error
      // the old photograph is no longer used: remove it once the new one is saved
      if (!isNew && (uploaded || clearImage)) await removeFile(sb, BUCKETS.events, row.image_path)
      onDone()
    } catch (x) {
      if (uploaded) await removeFile(sb, BUCKETS.events, uploaded.path) // don't leave an orphaned upload
      setErr(explain(x)); setBusy(false)
    }
  }

  return (
    <form onSubmit={save} noValidate>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[1.6rem] font-semibold text-[#183D31]">{isNew ? 'Add an event' : 'Edit event'}</h2>
        <Button variant="ghost" onClick={onDone} disabled={busy}>Cancel</Button>
      </div>

      <div className="mt-6 grid gap-6 rounded-[8px] border border-[#183D31]/15 bg-white/60 p-5 sm:p-7 lg:grid-cols-2">
        <Input label="Title" value={f.title} onChange={onTitle} required className="lg:col-span-2" placeholder="e.g. Youth Room — Debate Series 4" />
        <Textarea label="Description" value={f.description} onChange={set('description')} required className="lg:col-span-2"
          hint="What happened or will happen, who it is for. Keep to what NADI has announced." />
        <Select label="Category" value={f.category} onChange={set('category')} options={CATEGORY_OPTS} />
        <Select label="Initiative" value={f.initiative} onChange={set('initiative')} options={INITIATIVES} hint="The project page it also appears on." />
        <Input label="Date of the event" type="date" value={f.date} onChange={set('date')}
          hint="Leave empty if there is no confirmed date. With a date, the site works out by itself whether it is upcoming or past." />
        {f.date ? <Input label="Time" value={f.time} onChange={set('time')} placeholder="e.g. 4:00 PM onwards" />
          : <Input label="Instead of a date, show" value={f.date_label} onChange={set('date_label')} placeholder="e.g. Date to be confirmed" />}
        {f.date && <span className="hidden lg:block" />}
        <Input label="Place" value={f.location} onChange={set('location')} placeholder="e.g. Kappiness, Vazhuthacaud, Thiruvananthapuram" />
        {!f.date && <Select label="Status" value={f.status} onChange={set('status')} options={STATUS_OPTS} hint="Used only when there is no date." />}
        <div className="lg:col-span-2">
          <FilePick label="Photograph" kind="image" accept="image/jpeg,image/png,image/webp" maxMB={5}
            hint="JPG, PNG or WebP, up to 5 MB. A landscape photo works best."
            file={file} current={clearImage ? null : f.image_url}
            onFile={(x) => { setFile(x); setClearImage(false) }} onClear={() => { setFile(null); setClearImage(true) }} />
        </div>
        {(file || (f.image_url && !clearImage)) && (
          <Input label="Describe the photograph" value={f.image_alt} onChange={set('image_alt')} className="lg:col-span-2"
            placeholder="e.g. Volunteers sorting books at the Amboori library" hint="Read aloud to people who can't see the image." />
        )}
        <Input label="Instagram post" type="url" value={f.instagram_url} onChange={set('instagram_url')} placeholder="https://www.instagram.com/p/…" />
        <Input label="Registration link" type="url" value={f.registration_url} onChange={set('registration_url')} placeholder="https://…" hint="Only NADI's official registration form." />
        <Input label="Posted on" type="date" value={f.posted_on} onChange={set('posted_on')} hint="When it was announced." />
        <Input label="Web address (slug)" value={f.slug} onChange={(e) => { setSlugTouched(true); set('slug')(e) }} hint="Made from the title; change it only if two events clash." />
        <Input label="Order (higher shows first)" type="number" value={f.priority} onChange={set('priority')} />
        <Input label="Source" value={f.source} onChange={set('source')} placeholder="e.g. Instagram @nadi.india" />
        <div className="grid gap-4 lg:col-span-2 sm:grid-cols-2">
          <Check label="Feature this event" hint="Shown large at the top of the events section." checked={f.featured} onChange={set('featured')} />
          <Check label="Published" hint="Visible on the website. Leave off to keep it as a draft." checked={f.published} onChange={set('published')} />
        </div>
      </div>

      {err && <div className="mt-5"><Notice tone="error">{err}</Notice></div>}
      <div className="mt-6 flex flex-wrap gap-3">
        <Button type="submit" disabled={busy}>{busy ? 'Saving…' : isNew ? 'Save event' : 'Save changes'}</Button>
        <Button variant="ghost" onClick={onDone} disabled={busy}>Cancel</Button>
      </div>
    </form>
  )
}
