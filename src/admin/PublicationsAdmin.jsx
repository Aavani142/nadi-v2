import { useCallback, useEffect, useState } from 'react'
import { PUBLICATION_TYPES } from '../data/publications.js'
import { BUCKETS } from '../lib/supabase.js'
import { Button, Check, FilePick, Input, Notice, Select, Textarea, explain, removeFile, slugify, uploadFile } from './ui.jsx'

const EMPTY = { slug: '', title: '', authors: '', type: 'Paper', published_on: '', summary: '', file_url: null, file_path: null, external_url: '', published: false }
const fmt = (d) => (d ? new Date(`${d}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'No date')

/** Research papers, reports and briefs: the list, and the form to add or change one. */
export default function PublicationsAdmin({ sb }) {
  const [rows, setRows] = useState(null)
  const [err, setErr] = useState('')
  const [editing, setEditing] = useState(null)

  const load = useCallback(async () => {
    const { data, error } = await sb.from('publications').select('*').order('published_on', { ascending: false, nullsFirst: true })
    if (error) setErr(explain(error)); else { setErr(''); setRows(data) }
  }, [sb])
  useEffect(() => { load() }, [load])

  const togglePublished = async (r) => {
    const { error } = await sb.from('publications').update({ published: !r.published }).eq('id', r.id)
    if (error) setErr(explain(error)); else load()
  }
  const remove = async (r) => {
    if (!window.confirm(`Delete "${r.title}"${r.file_path ? ' and its PDF' : ''}? This cannot be undone.`)) return
    const { error } = await sb.from('publications').delete().eq('id', r.id)
    if (error) return setErr(explain(error))
    await removeFile(sb, BUCKETS.publications, r.file_path)
    load()
  }

  if (editing) return <PublicationForm sb={sb} row={editing} onDone={() => { setEditing(null); load() }} />

  return (
    <section aria-labelledby="pub-h">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="pub-h" className="text-[1.6rem] font-semibold text-[#183D31]">Research papers</h2>
          <p className="mt-1 text-[14px] text-[#183D31]/70">Listed under "Publications" on the Research page, newest first. Only published entries appear on the site.</p>
        </div>
        <Button variant="accent" onClick={() => setEditing({})}>+ Add a paper</Button>
      </div>
      {err && <div className="mt-6"><Notice tone="error">{err}</Notice></div>}
      {!rows ? <p className="mt-8 text-[14px] text-[#183D31]/60">Loading…</p>
        : !rows.length ? <p className="mt-8 text-[14px] text-[#183D31]/70">No papers yet. Until one is published, the Research page says publications are coming soon.</p>
        : (
          <ul className="mt-6 divide-y divide-[#183D31]/12 rounded-[8px] border border-[#183D31]/15 bg-white">
            {rows.map((r) => (
              <li key={r.id} className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 p-4 sm:flex">
                <span className="grid h-14 w-11 shrink-0 place-items-center rounded-[3px] bg-[#A84E42]/10 text-[10px] font-bold tracking-wide text-[#A84E42]">{r.file_url ? 'PDF' : 'LINK'}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15.5px] font-semibold text-[#1F2A26]">{r.title}</p>
                  <p className="mt-0.5 truncate text-[13px] text-[#183D31]/65">{[r.type, fmt(r.published_on), r.authors].filter(Boolean).join(' · ')}</p>
                </div>
                <div className="col-span-2 flex flex-wrap items-center gap-2 sm:col-span-1 sm:shrink-0">
                  <a href={r.file_url || r.external_url} target="_blank" rel="noreferrer" className="text-[13px] font-semibold text-[#183D31] underline">Open</a>
                <button type="button" onClick={() => togglePublished(r)} aria-pressed={r.published}
                  className={`min-h-[36px] rounded-full px-3 text-[12.5px] font-bold ${r.published ? 'bg-[#183D31] text-[#F7F5EF]' : 'bg-[#EFEBE0] text-[#183D31]/70'}`}
                  title={r.published ? 'Visible on the website: click to hide' : 'Draft: click to publish'}>
                  {r.published ? 'Published' : 'Draft'}
                </button>
                <Button variant="ghost" onClick={() => setEditing(r)}>Edit</Button>
                <Button variant="danger" onClick={() => remove(r)}>Delete</Button>
                </div>
              </li>
            ))}
          </ul>
        )}
    </section>
  )
}

function PublicationForm({ sb, row, onDone }) {
  const isNew = !row.id
  const [f, setF] = useState(() => {
    const base = { ...EMPTY, ...row }
    for (const k of Object.keys(EMPTY)) if (base[k] == null && typeof EMPTY[k] === 'string') base[k] = ''
    return base
  })
  const [slugTouched, setSlugTouched] = useState(!isNew)
  const [file, setFile] = useState(null)
  const [clearFile, setClearFile] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e?.target ? e.target.value : e }))

  const save = async (e) => {
    e.preventDefault()
    if (!f.title.trim()) return setErr('Give the paper its title.')
    const hasPdf = file || (f.file_url && !clearFile)
    if (!hasPdf && !f.external_url.trim()) return setErr('Upload the PDF, or add a link to where the paper is published.')
    setBusy(true); setErr('')
    let uploaded = null
    try {
      const out = {
        slug: slugify(f.slug || f.title), title: f.title.trim(), authors: f.authors.trim() || null, type: f.type,
        published_on: f.published_on || null, summary: f.summary.trim() || null, external_url: f.external_url.trim() || null, published: f.published,
      }
      if (file) {
        uploaded = await uploadFile(sb, BUCKETS.publications, file, out.slug)
        out.file_url = uploaded.url; out.file_path = uploaded.path
      } else if (clearFile) { out.file_url = null; out.file_path = null }
      const { error } = isNew ? await sb.from('publications').insert(out) : await sb.from('publications').update(out).eq('id', row.id)
      if (error) throw error
      if (!isNew && (uploaded || clearFile)) await removeFile(sb, BUCKETS.publications, row.file_path)
      onDone()
    } catch (x) {
      if (uploaded) await removeFile(sb, BUCKETS.publications, uploaded.path)
      setErr(explain(x)); setBusy(false)
    }
  }

  return (
    <form onSubmit={save} noValidate>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[1.6rem] font-semibold text-[#183D31]">{isNew ? 'Add a research paper' : 'Edit research paper'}</h2>
        <Button variant="ghost" onClick={onDone} disabled={busy}>Cancel</Button>
      </div>
      <div className="mt-6 grid gap-6 rounded-[8px] border border-[#183D31]/15 bg-white/60 p-5 sm:p-7 lg:grid-cols-2">
        <Input label="Title" value={f.title} className="lg:col-span-2"
          onChange={(e) => { const title = e.target.value; setF((s) => ({ ...s, title, slug: slugTouched ? s.slug : slugify(title) })) }} />
        <Input label="Authors" value={f.authors} onChange={set('authors')} placeholder="e.g. Youth for Action research team" />
        <Select label="Type" value={f.type} onChange={set('type')} options={PUBLICATION_TYPES.map((t) => [t, t])} />
        <Input label="Published on" type="date" value={f.published_on} onChange={set('published_on')} />
        <Input label="Web address (slug)" value={f.slug} onChange={(e) => { setSlugTouched(true); set('slug')(e) }} hint="Made from the title." />
        <Textarea label="Summary" value={f.summary} onChange={set('summary')} rows={4} className="lg:col-span-2" hint="Two or three sentences: what was studied and what was found." />
        <div className="lg:col-span-2">
          <FilePick label="PDF" kind="pdf" accept="application/pdf" maxMB={25} hint="Up to 25 MB. Visitors open it in a new tab."
            file={file} current={clearFile ? null : f.file_url}
            onFile={(x) => { setFile(x); setClearFile(false) }} onClear={() => { setFile(null); setClearFile(true) }} />
        </div>
        <Input label="Or a link to it" type="url" value={f.external_url} onChange={set('external_url')} className="lg:col-span-2"
          placeholder="https://doi.org/…" hint="Used when there is no PDF here, e.g. a journal page." />
        <Check label="Published" hint="Visible on the Research page. Leave off to keep it as a draft." checked={f.published} onChange={set('published')} className="lg:col-span-2" />
      </div>
      {err && <div className="mt-5"><Notice tone="error">{err}</Notice></div>}
      <div className="mt-6 flex flex-wrap gap-3">
        <Button type="submit" disabled={busy}>{busy ? 'Saving…' : isNew ? 'Save paper' : 'Save changes'}</Button>
        <Button variant="ghost" onClick={onDone} disabled={busy}>Cancel</Button>
      </div>
    </form>
  )
}
