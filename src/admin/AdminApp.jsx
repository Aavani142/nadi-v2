import { useEffect, useRef, useState } from 'react'
import { getSupabase, supabaseConfigured } from '../lib/supabase.js'
import { Button, Input, Notice, explain } from './ui.jsx'
import EventsAdmin from './EventsAdmin.jsx'
import PublicationsAdmin from './PublicationsAdmin.jsx'

/**
 * /admin: where NADI staff add events and research papers. Not linked from the site and not indexed.
 * Sign-in is by email and password; only emails on the admin list (public.admins) may change anything,
 * and the database enforces that itself (supabase/schema.sql), whatever this page does.
 */
export default function AdminApp() {
  const [sb, setSb] = useState(null)
  const [session, setSession] = useState(undefined) // undefined = still checking
  const [isAdmin, setIsAdmin] = useState(null)
  const [recovery, setRecovery] = useState(false)

  useEffect(() => {
    document.title = 'Admin · NADI Foundation'
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, nofollow'
    document.head.appendChild(m)
    return () => m.remove()
  }, [])

  useEffect(() => {
    let sub
    getSupabase().then(async (c) => {
      if (!c) return setSession(null)
      setSb(c)
      const { data } = await c.auth.getSession()
      setSession(data.session)
      sub = c.auth.onAuthStateChange((event, s) => {
        setSession(s)
        // arriving from a "reset password" or invitation email: ask for a new password
        if (event === 'PASSWORD_RECOVERY') setRecovery(true)
      }).data.subscription
      if (/type=(invite|recovery)/.test(window.location.hash)) setRecovery(true)
    })
    return () => sub?.unsubscribe()
  }, [])

  // is this account on the admin list? (it can only read its own row)
  useEffect(() => {
    if (!sb || !session) return setIsAdmin(null)
    sb.from('admins').select('email').maybeSingle().then(({ data }) => setIsAdmin(!!data))
  }, [sb, session])

  return (
    <div className="min-h-[100svh] bg-[#F7F5EF] font-['Manrope_Variable',Manrope,system-ui,sans-serif] text-[#1F2A26]">
      <header className="border-b border-[#183D31]/15 bg-[#F7F5EF]">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-3">
            <img src="/assets/logos/nadi-logo.png" alt="" className="h-9 w-auto" />
            <span className="border-l border-[#183D31]/20 pl-3 text-[14px] font-semibold text-[#183D31]/70">Website admin</span>
          </a>
          {session && <SignedIn sb={sb} session={session} />}
        </div>
      </header>
      <main className="mx-auto max-w-[1100px] px-5 py-10 sm:px-8 sm:py-14">
        {!supabaseConfigured ? <NotConnected />
          : session === undefined ? <p className="text-[14px] text-[#183D31]/60">Loading…</p>
          : recovery && session ? <SetPassword sb={sb} onDone={() => { setRecovery(false); window.history.replaceState(null, '', '/admin') }} />
          : !session ? <SignIn sb={sb} />
          : isAdmin === null ? <p className="text-[14px] text-[#183D31]/60">Checking access…</p>
          : !isAdmin ? <NotAdmin sb={sb} email={session.user.email} />
          : <Dashboard sb={sb} />}
      </main>
    </div>
  )
}

function Dashboard({ sb }) {
  const [tab, setTab] = useState(() => (window.location.hash === '#papers' ? 'papers' : 'events'))
  const go = (t) => { setTab(t); window.history.replaceState(null, '', t === 'papers' ? '#papers' : '#events') }
  const tabs = [['events', 'Events'], ['papers', 'Research papers']]
  return (
    <>
      <div role="tablist" aria-label="Content" className="mb-10 flex gap-1 border-b border-[#183D31]/15">
        {tabs.map(([k, l]) => (
          <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => go(k)}
            className={`-mb-px min-h-[44px] border-b-[3px] px-4 text-[14.5px] font-semibold transition-colors ${tab === k ? 'border-[#A84E42] text-[#183D31]' : 'border-transparent text-[#183D31]/55 hover:text-[#183D31]'}`}>
            {l}
          </button>
        ))}
      </div>
      <div role="tabpanel">{tab === 'events' ? <EventsAdmin sb={sb} /> : <PublicationsAdmin sb={sb} />}</div>
    </>
  )
}

function SignedIn({ sb, session }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  // the menu closes on a click outside it, or on Escape
  useEffect(() => {
    if (!open) return
    const away = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', away); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc) }
  }, [open])
  return (
    <div ref={ref} className="relative flex items-center gap-3">
      <span className="hidden text-[13px] text-[#183D31]/70 sm:inline">{session.user.email}</span>
      <Button variant="ghost" onClick={() => setOpen((o) => !o)} aria-expanded={open}>Account</Button>
      {open && (
        <div className="absolute right-0 top-full z-10 mt-2 w-[min(90vw,340px)] rounded-[8px] border border-[#183D31]/15 bg-white p-5 shadow-[0_12px_32px_-12px_rgba(24,61,49,.35)]">
          <SetPassword sb={sb} compact onDone={() => setOpen(false)} />
          <Button variant="ghost" className="mt-4 w-full" onClick={() => sb.auth.signOut()}>Sign out</Button>
        </div>
      )}
    </div>
  )
}

function Card({ title, children }) {
  return (
    <div className="mx-auto max-w-[440px] rounded-[10px] border border-[#183D31]/15 bg-white p-6 sm:p-8">
      <h1 className="text-[1.5rem] font-semibold text-[#183D31]">{title}</h1>
      <div className="mt-6">{children}</div>
    </div>
  )
}

function SignIn({ sb }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState(null)
  const signIn = async (e) => {
    e.preventDefault(); setBusy(true); setMsg(null)
    const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)
    if (error) setMsg({ tone: 'error', text: /invalid login/i.test(error.message) ? 'That email and password don\'t match an account.' : explain(error) })
  }
  const forgot = async () => {
    if (!email.trim()) return setMsg({ tone: 'error', text: 'Type your email first, then choose "Forgot password".' })
    setBusy(true)
    const { error } = await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/admin` })
    setBusy(false)
    setMsg(error ? { tone: 'error', text: explain(error) } : { tone: 'ok', text: 'If that email has an account, a link to set a new password is on its way.' })
  }
  return (
    <Card title="Sign in">
      <form onSubmit={signIn} className="grid gap-5">
        <Input label="Email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}
        <Button type="submit" disabled={busy || !email || !password}>{busy ? 'Signing in…' : 'Sign in'}</Button>
        <button type="button" onClick={forgot} disabled={busy} className="justify-self-start text-[13px] font-semibold text-[#183D31] underline">Forgot password</button>
      </form>
      <p className="mt-6 text-[12.5px] leading-relaxed text-[#183D31]/60">For NADI staff. Accounts are added by an administrator; there is no sign-up.</p>
    </Card>
  )
}

function SetPassword({ sb, onDone, compact = false }) {
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState(null)
  const save = async (e) => {
    e.preventDefault()
    if (pw.length < 8) return setMsg({ tone: 'error', text: 'Use at least 8 characters.' })
    if (pw !== pw2) return setMsg({ tone: 'error', text: 'The two passwords are different.' })
    setBusy(true)
    const { error } = await sb.auth.updateUser({ password: pw })
    setBusy(false)
    if (error) return setMsg({ tone: 'error', text: explain(error) })
    setMsg({ tone: 'ok', text: 'Password saved.' }); setPw(''); setPw2('')
    setTimeout(onDone, compact ? 900 : 600)
  }
  const form = (
    <form onSubmit={save} className="grid gap-4">
      {compact && <p className="text-[13px] font-semibold text-[#183D31]">Change password</p>}
      <Input label="New password" type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
      <Input label="Type it again" type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} />
      {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}
      <Button type="submit" disabled={busy || !pw}>{busy ? 'Saving…' : 'Save password'}</Button>
    </form>
  )
  return compact ? form : <Card title="Choose a password">{form}</Card>
}

function NotAdmin({ sb, email }) {
  return (
    <Card title="No access yet">
      <p className="text-[14.5px] leading-relaxed">You're signed in as <b>{email}</b>, but this email isn't on the NADI admin list, so you can't change the website.</p>
      <p className="mt-3 text-[14px] leading-relaxed text-[#183D31]/70">Ask an administrator to add it in Supabase (Table editor → admins).</p>
      <Button variant="ghost" className="mt-6" onClick={() => sb.auth.signOut()}>Sign out</Button>
    </Card>
  )
}

function NotConnected() {
  return (
    <Card title="Not connected yet">
      <p className="text-[14.5px] leading-relaxed">The website isn't connected to its database, so there is nothing to edit here yet. The site keeps showing its built-in events in the meantime.</p>
      <p className="mt-3 text-[14px] leading-relaxed text-[#183D31]/70">To connect it, set <code className="rounded bg-[#EFEBE0] px-1">VITE_SUPABASE_URL</code> and <code className="rounded bg-[#EFEBE0] px-1">VITE_SUPABASE_ANON_KEY</code> (see <code className="rounded bg-[#EFEBE0] px-1">supabase/README.md</code>).</p>
    </Card>
  )
}
