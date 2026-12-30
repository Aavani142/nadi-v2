// Small, plain form kit for the admin pages: ivory paper, forest ink, terracotta for actions.
import { useEffect, useId, useMemo, useRef, useState } from 'react'

export const INK = '#183D31'

export function Field({ label, hint, children, className = '' }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[13px] font-semibold text-[#183D31]">{label}</label>
      {typeof children === 'function' ? children(id) : children}
      {hint && <p className="mt-1 text-[12px] leading-snug text-[#183D31]/60">{hint}</p>}
    </div>
  )
}

const box = 'mt-1.5 w-full rounded-[6px] border border-[#183D31]/25 bg-white px-3 py-2.5 text-[15px] text-[#1F2A26] outline-none transition-colors placeholder:text-[#183D31]/35 focus:border-[#183D31] focus:ring-2 focus:ring-[#183D31]/15 disabled:bg-[#EFEBE0]'

export function Input({ label, hint, className, ...p }) {
  return <Field label={label} hint={hint} className={className}>{(id) => <input id={id} className={box} {...p} />}</Field>
}

export function Textarea({ label, hint, className, rows = 5, ...p }) {
  return <Field label={label} hint={hint} className={className}>{(id) => <textarea id={id} rows={rows} className={`${box} resize-y leading-relaxed`} {...p} />}</Field>
}

export function Select({ label, hint, className, options, ...p }) {
  return (
    <Field label={label} hint={hint} className={className}>
      {(id) => (
        <select id={id} className={box} {...p}>
          {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      )}
    </Field>
  )
}

export function Check({ label, hint, checked, onChange, className = '' }) {
  const id = useId()
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-5 w-5 shrink-0 accent-[#183D31]" />
      <label htmlFor={id} className="text-[14px] leading-snug text-[#1F2A26]">
        <span className="font-semibold">{label}</span>
        {hint && <span className="block text-[12.5px] text-[#183D31]/60">{hint}</span>}
      </label>
    </div>
  )
}

export function Button({ variant = 'primary', className = '', ...p }) {
  const v = {
    primary: 'bg-[#183D31] text-[#F7F5EF] hover:bg-[#10291F]',
    accent: 'bg-[#A84E42] text-white hover:bg-[#8E3F35]',
    ghost: 'border border-[#183D31]/25 text-[#183D31] hover:bg-[#183D31]/[.06]',
    danger: 'border border-[#A84E42]/40 text-[#A84E42] hover:bg-[#A84E42] hover:text-white',
  }[variant]
  return <button type="button" className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[6px] px-4 text-[14px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${v} ${className}`} {...p} />
}

/**
 * Picks one file (click or drop), checks its type and size before anything is uploaded.
 * `current` is what is stored now (a URL), shown with a way to remove it.
 */
export function FilePick({ label, hint, accept, maxMB, kind, file, current, onFile, onClear }) {
  const ref = useRef(null)
  const [err, setErr] = useState('')
  const [over, setOver] = useState(false)
  const take = (f) => {
    if (!f) return
    const okType = accept.split(',').some((t) => f.type === t.trim())
    if (!okType) return setErr(`That file is ${f.type || 'of an unknown type'}. Choose ${kind === 'image' ? 'a JPG, PNG or WebP image' : 'a PDF'}.`)
    if (f.size > maxMB * 1024 * 1024) return setErr(`That file is ${(f.size / 1048576).toFixed(1)} MB; the limit is ${maxMB} MB.`)
    setErr(''); onFile(f)
  }
  // a local preview of the chosen image, released when it is replaced
  const local = useMemo(() => (file && kind === 'image' ? URL.createObjectURL(file) : null), [file, kind])
  useEffect(() => () => { if (local) URL.revokeObjectURL(local) }, [local])
  const preview = file ? local : current
  return (
    <div>
      <p className="text-[13px] font-semibold text-[#183D31]">{label}</p>
      <div onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files?.[0]) }}
        className={`mt-1.5 flex flex-wrap items-center gap-4 rounded-[6px] border border-dashed p-4 transition-colors ${over ? 'border-[#183D31] bg-[#183D31]/[.05]' : 'border-[#183D31]/30 bg-white'}`}>
        {kind === 'image' && preview && <img src={preview} alt="" className="h-20 w-28 rounded-[4px] object-cover" />}
        <div className="min-w-0 flex-1 text-[13.5px] text-[#1F2A26]">
          {file ? <span className="font-semibold">{file.name} <span className="font-normal text-[#183D31]/60">({(file.size / 1048576).toFixed(1)} MB, uploads when you save)</span></span>
            : current ? (kind === 'pdf'
              ? <a href={current} target="_blank" rel="noreferrer" className="font-semibold underline">Current PDF</a>
              : <span className="text-[#183D31]/70">Current image</span>)
            : <span className="text-[#183D31]/60">Drop a file here, or choose one.</span>}
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => ref.current?.click()}>{file || current ? 'Replace' : 'Choose file'}</Button>
          {(file || current) && <Button variant="danger" onClick={() => { setErr(''); onClear() }}>Remove</Button>}
        </div>
        <input ref={ref} type="file" accept={accept} className="hidden" onChange={(e) => { take(e.target.files?.[0]); e.target.value = '' }} />
      </div>
      {err ? <p role="alert" className="mt-1 text-[12.5px] font-semibold text-[#A84E42]">{err}</p>
        : hint && <p className="mt-1 text-[12px] text-[#183D31]/60">{hint}</p>}
    </div>
  )
}

export function Notice({ tone = 'info', children }) {
  const t = tone === 'error' ? 'border-[#A84E42]/40 bg-[#A84E42]/[.08] text-[#7A2E25]' : tone === 'ok' ? 'border-[#183D31]/30 bg-[#183D31]/[.06] text-[#183D31]' : 'border-[#C9A227]/50 bg-[#E9D47E]/30 text-[#4A3B0B]'
  return <div role={tone === 'error' ? 'alert' : 'status'} className={`rounded-[6px] border px-4 py-3 text-[14px] leading-snug ${t}`}>{children}</div>
}

/** 'Disability Social Audit — fieldwork begins' → 'disability-social-audit-fieldwork-begins' */
export const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'item'

/** Uploads a file to a bucket under a fresh name; returns { path, url }. */
export async function uploadFile(sb, bucket, file, prefix) {
  const ext = (file.name.split('.').pop() || '').toLowerCase().replace(/[^a-z0-9]/g, '') || (file.type === 'application/pdf' ? 'pdf' : 'jpg')
  const path = `${prefix}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
  const { error } = await sb.storage.from(bucket).upload(path, file, { contentType: file.type, upsert: false, cacheControl: '31536000' })
  if (error) throw new Error(`Upload failed: ${error.message}`)
  return { path, url: sb.storage.from(bucket).getPublicUrl(path).data.publicUrl }
}

/** Deletes an uploaded file, quietly (a missing file is not worth stopping for). */
export async function removeFile(sb, bucket, path) {
  if (path) await sb.storage.from(bucket).remove([path]).catch(() => {})
}

/** Turns a database error into a sentence a staff member can act on. */
export function explain(err) {
  const m = err?.message || String(err)
  if (/duplicate key.*slug/i.test(m)) return 'Another entry already uses this web address (slug). Change the slug and save again.'
  if (/row-level security/i.test(m)) return 'Your account is not allowed to change this. Ask an administrator to add your email to the admin list.'
  if (/events_category_check|initiative_check|status_check|type_check/i.test(m)) return 'One of the choices is not valid. Pick it again from the list.'
  if (/slug_check/i.test(m)) return 'The slug may only use lowercase letters, numbers and single hyphens.'
  if (/publications_has_link/i.test(m)) return 'Add the PDF, or a link to where the paper is published.'
  if (/Failed to fetch|NetworkError/i.test(m)) return 'Could not reach the server. Check the internet connection and try again.'
  return m
}
