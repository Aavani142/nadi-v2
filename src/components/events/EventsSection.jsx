import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { getEvents, EVENTS_PAGE } from '../../data/events.js'
import { dateParts, categoryLabel } from './eventUtils.jsx'
import { STATUS_LABEL } from '../../data/events.js'
import EventDetails from './EventDetails.jsx'
import ThreadHead from '../thread/ThreadHead.jsx'

/** Loads events through the data layer. Replace `getEvents` with a Supabase query later — same shape. */
function useEvents() {
  const [data, setData] = useState({ upcoming: [], recent: [], loading: true })
  useEffect(() => {
    let alive = true
    getEvents().then((d) => alive && setData({ ...d, loading: false }))
    return () => { alive = false }
  }, [])
  return data
}

function ViewAll({ className = '' }) {
  const cls = `group inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-accent ${className}`
  const inner = <>View all events <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></>
  return EVENTS_PAGE.ready
    ? <Link to={EVENTS_PAGE.path} className={cls}>{inner}</Link>
    : <a href={EVENTS_PAGE.fallback} target="_blank" rel="noopener noreferrer" className={cls} title="Opens NADI's Instagram while the events page is being prepared">{inner}</a>
}

/**
 * The logbook: every event as one ruled row, the date set large in the margin, as in a field diary.
 * Desktop: one photograph beside the list shows the row you point at or focus. Phones: each row
 * carries its own small photograph. Every row opens the event's details.
 */
function Logbook({ events, onOpen }) {
  const [hot, setHot] = useState(0)
  const shown = events[Math.min(hot, events.length - 1)]
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <ol className="border-t-[3px] border-heading lg:col-span-7">
        {events.map((e, i) => {
          const d = dateParts(e.date)
          return (
            <li key={e.id} className="border-b border-heading/20">
              <button type="button" onClick={() => onOpen(e)} onMouseEnter={() => setHot(i)} onFocus={() => setHot(i)}
                className={`group grid w-full grid-cols-[4.6rem_1fr] items-start gap-x-5 py-5 text-left transition-colors sm:grid-cols-[6.4rem_1fr_auto] sm:gap-x-8 sm:py-6 ${hot === i ? 'lg:bg-surface' : ''}`}>
                <span className="display leading-[0.86] text-heading">
                  {d ? <><span className="block text-[clamp(2.4rem,5vw,3.6rem)]">{d.day}</span><span className="mt-1 block text-[14px] tracking-[0.04em] text-accent">{d.month} {d.year}</span></>
                     : <span className="block text-[15px] leading-tight text-accent">{e.dateLabel ?? 'Date to be announced'}</span>}
                </span>
                <span className="min-w-0">
                  <span className="eyebrow block text-accent">{categoryLabel(e.category)} · {STATUS_LABEL[e.status]}</span>
                  <span className="mt-1.5 block text-[clamp(1.15rem,2.2vw,1.5rem)] font-extrabold leading-snug tracking-[-0.01em] text-heading group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4">{e.title}</span>
                  {e.location && <span className="mt-1.5 block text-[14.5px] text-fg/75">{e.location}</span>}
                  {e.image && <img src={e.image.src} alt="" loading="lazy" className="mt-4 aspect-[16/9] w-full object-cover lg:hidden" />}
                </span>
                <ArrowUpRight size={22} className="hidden shrink-0 text-heading transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:block" />
              </button>
            </li>
          )
        })}
      </ol>
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <AnimatePresence mode="wait" initial={false}>
            {shown?.image && (
              <motion.figure key={shown.id} initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}>
                <img src={shown.image.src} alt={shown.image.alt} className="aspect-[4/5] w-full object-cover" />
                <figcaption className="mt-3 text-[14px] leading-snug text-fg/75">{shown.description}</figcaption>
              </motion.figure>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default function EventsSection() {
  const { upcoming, recent, loading } = useEvents()
  const [tab, setTab] = useState(null)
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const ref = useRef(null)
  // the featured date drops in and the rail cards rise once events have loaded

  // Default to Upcoming only when there is something upcoming; otherwise lead with recent activity.
  const active = tab ?? (upcoming.length ? 'upcoming' : 'recent')
  const list = active === 'upcoming' ? upcoming : recent

  const tabs = [
    { id: 'upcoming', label: 'Upcoming events', count: upcoming.length },
    { id: 'recent', label: 'Recent activities', count: recent.length },
  ]

  return (
    <section id="events" ref={ref} aria-label="What's happening at NADI" className="g-ivory relative overflow-x-clip pb-20 pt-16 sm:pt-20 lg:pb-24 lg:pt-24">
      <div className="frame relative">
        <ThreadHead label="Logbook" lines={["What's happening", 'at NADI.']}
          intro="Field research, trainings, webinars, dialogues and milestones, as NADI posted them.">
          <ViewAll className="mt-4" />
        </ThreadHead>

        <div role="tablist" aria-label="Event timeline" className="mt-12 flex flex-wrap gap-x-8 gap-y-2">
          {tabs.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={active === t.id} onClick={() => setTab(t.id)}
              className={`relative inline-flex min-h-[44px] items-baseline gap-2 text-[clamp(1.1rem,2vw,1.35rem)] font-extrabold transition-colors ${active === t.id ? 'text-heading' : 'text-fg/55 hover:text-heading'}`}>
              <span>{t.label}</span>
              <span className="text-[0.75em] tabular-nums text-accent">({t.count})</span>
              {active === t.id && <motion.span layoutId="events-tab" className="absolute inset-x-0 bottom-0 h-[3px] bg-[#E9D47E]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            </button>
          ))}
        </div>

        <div className="mt-8 min-h-[24rem]">
          {loading ? null : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
                {list.length === 0 ? (
                  <div className="border border-dashed border-fg/20 px-6 py-14 text-center">
                    <p className="display text-[1.8rem] text-heading">No upcoming events announced yet.</p>
                    <p className="mx-auto mt-3 max-w-md text-[15px] text-fg/65">New events are announced on NADI's Instagram first. Meanwhile, see what we've been doing recently.</p>
                    <button type="button" onClick={() => setTab('recent')} className="mt-6 inline-flex min-h-[48px] items-center bg-blue px-6 text-[14px] font-extrabold uppercase tracking-[0.04em] text-white hover:bg-blue-deep">See recent activities</button>
                  </div>
                ) : (
                  <Logbook events={list} onOpen={setOpen} />
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-[13.5px] text-fg/70">
          <p>Sourced from NADI's public Instagram posts and the Annual Report 2025–2026. Registration links appear only when NADI publishes one.</p>
          <ViewAll />
        </div>
      </div>

      <AnimatePresence>{open && <EventDetails event={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}
