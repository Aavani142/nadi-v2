import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { gsap, ScrollTrigger, reducedMotion } from '../../lib/gsap.js'
import { LOCATIONS } from '../../data/mapStories.js'
const formatDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
import { Img } from '../ui.jsx'
import KeralaMapSVG from './KeralaMapSVG.jsx'

/**
 * EVERY PLACE HAS A STORY — Kerala as the way into NADI's work.
 *
 * Two scenes on one stage, joined by one choreographed, reversible transition:
 *  1. The map — the editorial introduction, Kerala's districts drawn fine on night blue, NADI's places as
 *     glowing points, and a preview of the place you point at (photo, district, how many stories).
 *  2. The story — the chosen place's photograph flies out of the preview and opens into a large landscape
 *     frame; a yellow editorial panel slides in beside it with a second photograph and the story itself;
 *     the next story waits at the right edge; a narrow strip of the map stays on the left as the way back.
 * Stories run on from place to place (drag, swipe, arrows or the next frame), so the visitor travels
 * down the state without returning to the map — and can always go back to it.
 *
 * Phones get their own arrangement of both scenes (map beside the list of places; photo above panel),
 * with the same transition. Reduced motion: the scenes swap without movement.
 */

// every story at every place, in order north → south, so "next" carries on to the next place
const SEQ = LOCATIONS.flatMap((l, li) => l.stories.map((s, si) => ({ li, si })))
const firstOf = (li) => SEQ.findIndex((q) => q.li === li)

function useWide() {
  const q = '(min-width: 1024px)'
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q), on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide
}

const storyDate = (s) => (s.date ? formatDate(s.date) : s.dateLabel || null)

export default function KeralaMapExperience() {
  const ref = useRef(null)
  const stage = useRef(null)
  const tlRef = useRef(null)
  const swapDir = useRef(0)
  const wide = useWide()

  const [mode, setMode] = useState('map') // 'map' | 'story'
  const [sel, setSel] = useState(LOCATIONS.findIndex((l) => l.hq))
  const [hov, setHov] = useState(-1)
  const [pos, setPos] = useState(firstOf(sel))

  const shown = hov >= 0 && mode === 'map' ? hov : sel
  const L = LOCATIONS[shown]
  const cur = SEQ[pos], CL = LOCATIONS[cur.li], S = CL.stories[cur.si]
  const nxt = SEQ[(pos + 1) % SEQ.length], NL = LOCATIONS[nxt.li], NS = NL.stories[nxt.si]

  /* ── scene 1: the map draws itself in as the section arrives ─────────────────────────────── */
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 72%', once: true }, defaults: { ease: 'expo.out' } })
      tl.from('.ks-outline path, .ks-district', { drawSVG: '0%', duration: 2, ease: 'power2.inOut', stagger: 0.03 }, 0)
        .from('.ks-district', { fillOpacity: 0, duration: 1.2, stagger: 0.03 }, 0.6)
        .from('.ks-dlabels text', { opacity: 0, duration: 0.8, stagger: 0.03 }, 1.2)
        .from('.ks-marker', { scale: 0, transformOrigin: '50% 50%', duration: 0.7, stagger: 0.09, ease: 'back.out(2)' }, 1.3)
        .from('.ks-intro > *', { y: 28, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.2)
        .from('.ks-preview', { autoAlpha: 0, y: 30, duration: 1 }, 0.9)
    }, ref)
    return () => ctx.revert()
  }, [])

  /* ── scene 1 → 2: one timeline, built from where things are now, played forward or backward ── */
  const build = useCallback(() => {
    const st = stage.current
    const box = st.getBoundingClientRect()
    const rel = (el) => { const r = el.getBoundingClientRect(); return { left: r.left - box.left, top: r.top - box.top, width: r.width, height: r.height } }
    const from = rel(st.querySelector('.ks-preview-photo'))
    const to = rel(st.querySelector('.ks-big'))
    const q = gsap.utils.selector(st)
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })

    // visibility switches are zero-length fromTo's, so the timeline restores them exactly when reversed
    const flip = (sel, a, b, at) => tl.fromTo(q(sel), { autoAlpha: a }, { autoAlpha: b, duration: 0.01 }, at)
    flip('.ks-story', 0, 1, 0)
    flip('.ks-fly', 0, 1, 0)
    flip('.ks-preview-photo', 1, 0, 0.01)
    flip('.ks-big-in', 0, 0, 0)
    tl
      // the map recedes: words leave first, then the state slips back and away
      .fromTo(q('.ks-intro > *'), { x: 0, autoAlpha: 1 }, { x: -36, autoAlpha: 0, duration: 0.5, stagger: 0.04, ease: 'power2.in' }, 0)
      .fromTo(q('.ks-preview-meta'), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 16, duration: 0.35, ease: 'power2.in' }, 0)
      .fromTo(q('.ks-mapwrap'), { scale: 1, autoAlpha: 1, xPercent: 0 }, { scale: 0.86, autoAlpha: 0, xPercent: -18, duration: 0.8, ease: 'power3.in' }, 0.05)
      // the place's photograph opens into the landscape frame
      .fromTo(q('.ks-fly'), { ...from }, { ...to, duration: 1.05, ease: 'power3.inOut' }, 0.12)
      // the narrow strip of map arrives on the left, then the panel from the right
      .fromTo(q('.ks-strip'), { x: -40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8 }, 0.75)
      .fromTo(q('.ks-panel'), { clipPath: 'inset(0% 0% 0% 100%)', x: 60 }, { clipPath: 'inset(0% 0% 0% 0%)', x: 0, duration: 0.95, ease: 'power4.inOut' }, 0.55)
      .fromTo(q('.ks-panel-in'), { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.06 }, 1.05)
      .fromTo(q('.ks-peek'), { x: 90, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.9 }, 1.15)
    // the flying copy hands over to the real frame; the map scene is put away
    flip('.ks-big-in', 0, 1, 1.18)
    flip('.ks-fly', 1, 0, 1.18)
    flip('.ks-map', 1, 0, 1.2)
    return tl
  }, [])

  const enter = (li) => {
    setSel(li); setHov(-1); setPos(firstOf(li)); setMode('story')
  }
  const back = () => { setSel(SEQ[pos].li); setMode('map') }

  // run the transition after React has rendered the scene's content (photo, panel) for this story
  const prevMode = useRef('map')
  useLayoutEffect(() => {
    if (prevMode.current === mode) return
    const going = mode === 'story'
    prevMode.current = mode
    tlRef.current?.kill()
    const tl = build()
    tlRef.current = tl
    if (going) {
      // bring the stage fully into view first on small screens, where the story runs taller
      const st = ref.current.querySelector('.ks-stagetop')?.getBoundingClientRect()
      if (st && (!wide || st.top < 70 || st.bottom > window.innerHeight)) ref.current.querySelector('.ks-stagetop')?.scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' })
      const focusBack = () => stage.current?.querySelector('.ks-back')?.focus({ preventScroll: true })
      if (reducedMotion()) { tl.progress(1); focusBack() } else { tl.eventCallback('onComplete', focusBack); tl.play(0) }
    } else {
      tl.progress(1)
      if (reducedMotion()) tl.progress(0)
      else tl.timeScale(1.6).reverse()
      const focusPlace = () => [...stage.current.querySelectorAll(`[data-loc="${LOCATIONS[sel].id}"]`)].find((b) => b.offsetParent)?.focus({ preventScroll: true })
      reducedMotion() ? focusPlace() : tl.eventCallback('onReverseComplete', focusPlace)
    }
    ScrollTrigger.refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode])

  /* ── within the story: change story with a short wipe, in the direction of travel ─────────── */
  const go = (dir, target) => {
    if (mode !== 'story') return
    const to = target ?? (pos + dir + SEQ.length) % SEQ.length
    if (to === pos) return
    swapDir.current = dir
    if (reducedMotion()) { setPos(to); return }
    gsap.to(stage.current.querySelectorAll('.ks-swap'), {
      autoAlpha: 0, x: -24 * dir, duration: 0.28, ease: 'power2.in', stagger: 0.02, overwrite: true,
      onComplete: () => setPos(to),
    })
  }
  useLayoutEffect(() => {
    const dir = swapDir.current
    if (!dir || mode !== 'story') return
    swapDir.current = 0
    const st = stage.current
    gsap.fromTo(st.querySelectorAll('.ks-swap'), { autoAlpha: 0, x: 30 * dir }, { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.05, ease: 'expo.out', overwrite: true })
    gsap.fromTo(st.querySelectorAll('.ks-wipe'), { clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power4.inOut', overwrite: true })
  }, [pos, mode])

  // the map answers the chosen place: it leans in toward it, a little
  useEffect(() => {
    if (reducedMotion()) return
    const l = LOCATIONS[shown]
    gsap.to(ref.current.querySelectorAll('.ks-mapwrap .ks-geo, .ks-mapwrap .ks-markers'), { scale: 1.035, svgOrigin: `${l.x} ${l.y}`, duration: 1.2, ease: 'power3.out' })
  }, [shown])

  // keyboard: arrows travel between stories, Escape returns to the map
  const onKey = (e) => {
    if (mode !== 'story') return
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
    else if (e.key === 'Escape') { e.preventDefault(); back() }
  }
  // drag / swipe on the story frames
  const drag = useRef(null)
  const onDown = (e) => { drag.current = { x: e.clientX, y: e.clientY } }
  const onUp = (e) => {
    const d = drag.current; drag.current = null
    if (!d) return
    const dx = e.clientX - d.x, dy = e.clientY - d.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1)
  }

  const countLabel = (l) => `${l.stories.length} ${l.stories.length === 1 ? 'story' : 'stories'}`
  const storyLink = (s, cls) => s.to
    ? <Link to={s.to} className={cls}>{s.linkLabel}<ArrowUpRight size={16} /></Link>
    : s.href ? <a href={s.href} target="_blank" rel="noopener noreferrer" className={cls}>{s.linkLabel}<ArrowUpRight size={16} /></a> : null

  return (
    <section id="places" ref={ref} aria-labelledby="ks-title" onKeyDown={onKey}
      className="relative overflow-hidden bg-[#183D31] py-[clamp(64px,9svh,112px)] text-white">
      <div className="frame">
        <div ref={stage} className="ks-stagetop relative grid scroll-mt-24 lg:min-h-[clamp(480px,66svh,620px)]">

          {/* ═══ SCENE 1 · THE MAP ═══════════════════════════════════════════════════════════ */}
          <div className="ks-map col-start-1 row-start-1 grid gap-y-10 lg:h-full lg:grid-cols-12 lg:gap-x-8" aria-hidden={mode === 'story'}>
            <div className="ks-intro flex flex-col lg:col-span-4 lg:justify-center">
              <p className="flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[0.14em] text-[#E9D47E]"><span className="h-[3px] w-8 bg-[#E9D47E]" aria-hidden="true" />Where we work</p>
              <h2 id="ks-title" className="display fs-h2 mt-5 leading-[0.88]">Every place<br />has a story.</h2>
              <p className="mt-5 max-w-[36ch] text-[16px] leading-[1.6] text-white/80">Explore the people, places, projects and moments shaping NADI’s journey across Kerala.</p>
              {/* the places, as real buttons — the accessible way through the map */}
              <ul className="mt-8 hidden border-t border-white/15 lg:block">
                {LOCATIONS.map((l, i) => (
                  <li key={l.id}>
                    <button type="button" data-loc={l.id} onClick={() => (i === sel ? enter(i) : setSel(i))} onPointerEnter={() => setHov(i)} onPointerLeave={() => setHov(-1)}
                      onFocus={() => setHov(i)} onBlur={() => setHov(-1)} aria-pressed={i === sel}
                      className={`group flex min-h-[44px] w-full items-center justify-between gap-4 border-b border-white/15 py-2 text-left transition-colors ${i === shown ? 'text-white' : 'text-white/60 hover:text-white'}`}>
                      <span className="flex items-baseline gap-3">
                        <span className={`h-2 w-2 shrink-0 translate-y-[-1px] transition-colors ${i === shown ? 'bg-[#E9D47E]' : 'bg-white/30'}`} aria-hidden="true" />
                        <span className="text-[15px] font-extrabold">{l.name}</span>
                        {l.name !== l.district && <span className="hidden text-[12.5px] font-semibold text-white/50 xl:inline">{l.district}</span>}
                      </span>
                      <span className="whitespace-nowrap text-[12px] font-semibold tabular-nums text-white/50">{countLabel(l)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* the state; on phones the list of places sits beside it */}
            <div className="grid grid-cols-[minmax(0,44%)_1fr] items-center gap-5 sm:grid-cols-[minmax(0,40%)_1fr] lg:col-span-4 lg:block lg:h-full">
              <div className="ks-mapwrap relative lg:h-full">
                <KeralaMapSVG locations={LOCATIONS} active={sel} hover={hov} labels={wide} compact={!wide}
                  onPick={(i) => (wide && i === sel ? enter(i) : setSel(i))} onHover={wide ? setHov : undefined}
                  className="ks-zoom-host mx-auto block h-auto max-h-[70svh] w-full lg:absolute lg:inset-0 lg:h-full lg:max-h-none" />
              </div>
              <ul className="border-t border-white/15 lg:hidden">
                {LOCATIONS.map((l, i) => (
                  <li key={l.id}>
                    <button type="button" data-loc={l.id} onClick={() => setSel(i)} aria-pressed={i === sel}
                      className={`flex min-h-[48px] w-full flex-col justify-center border-b border-white/15 py-1.5 text-left ${i === sel ? 'text-white' : 'text-white/60'}`}>
                      <span className="flex items-center gap-2 text-[14.5px] font-extrabold leading-tight">
                        <span className={`h-2 w-2 shrink-0 ${i === sel ? 'bg-[#E9D47E]' : 'bg-white/30'}`} aria-hidden="true" />{l.name}
                      </span>
                      <span className="pl-4 text-[11.5px] font-semibold text-white/50">{l.district} · {countLabel(l)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* the place you point at */}
            <div className="ks-preview flex flex-col justify-center sm:grid sm:grid-cols-2 sm:items-end sm:gap-6 lg:col-span-4 lg:flex lg:items-stretch">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#21483B] lg:aspect-[4/3.4]">
                <div className="ks-preview-photo absolute inset-0">
                  <AnimatePresence initial={false}>
                    <motion.div key={L.id} className="absolute inset-0" initial={{ clipPath: 'inset(0% 0% 100% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
                      <Img photo={L.photo} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              <div className="ks-preview-meta mt-5 sm:mt-0 lg:mt-6" aria-live="polite">
                <p className="flex items-center gap-2 text-[12.5px] font-extrabold uppercase tracking-[0.12em] text-[#E9D47E]"><MapPin size={14} aria-hidden="true" />{L.district}{L.hq ? ' · Headquarters' : ''}</p>
                <p className="display fs-h3 mt-2 leading-[0.9]">{L.name}</p>
                <p className="mt-3 max-w-[40ch] text-[15px] leading-[1.55] text-white/75">{L.note}</p>
                <button type="button" onClick={() => enter(shown)}
                  className="group mt-6 inline-flex min-h-[48px] items-center gap-3 bg-[#E9D47E] py-1.5 pl-5 pr-1.5 text-[14px] font-extrabold uppercase tracking-[0.04em] text-[#183D31] transition-colors hover:bg-white">
                  {L.stories.length === 1 ? 'Open the story' : `Explore ${countLabel(L)}`}
                  <span className="grid h-[38px] w-[38px] place-items-center bg-[#183D31] text-white"><ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" /></span>
                </button>
              </div>
            </div>
          </div>

          {/* ═══ SCENE 2 · THE STORY ═════════════════════════════════════════════════════════ */}
          <div className="ks-story invisible col-start-1 row-start-1 flex flex-col opacity-0 lg:absolute lg:inset-0 lg:flex-row" aria-hidden={mode === 'map'}
            role="region" aria-roledescription="carousel" aria-label={`Stories from ${CL.name}, ${CL.district}`}>
            {/* the narrow strip of map: where you are, and the way back */}
            <div className="ks-strip flex items-center gap-4 border-white/15 pb-4 lg:w-[92px] lg:shrink-0 lg:flex-col lg:items-center lg:border-r lg:pb-0 lg:pr-4">
              <button type="button" onClick={back} className="ks-back group inline-flex min-h-[44px] items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.06em] text-white lg:flex-col lg:gap-1 lg:text-[11px]">
                <span className="grid h-10 w-10 place-items-center border border-white/30 transition-colors group-hover:bg-white group-hover:text-[#183D31]"><ArrowLeft size={16} /></span>
                <span>Kerala map</span>
              </button>
              <KeralaMapSVG locations={LOCATIONS} active={cur.li} labels={false} compact
                onPick={(i) => go(i > cur.li ? 1 : -1, firstOf(i))} className="h-14 w-auto lg:mt-4 lg:h-auto lg:w-full lg:flex-1" />
              <p className="ml-auto text-right text-[12px] font-semibold leading-tight text-white/70 lg:ml-0 lg:mt-3 lg:text-center">
                <span className="block font-extrabold text-white">{CL.name}</span>{CL.district}
              </p>
            </div>

            <div className="relative grid h-[min(80svh,680px)] min-h-[520px] overflow-hidden lg:flex lg:h-auto lg:min-h-0 lg:min-w-0 lg:flex-1 lg:flex-row lg:overflow-visible" onPointerDown={onDown} onPointerUp={onUp} style={{ touchAction: 'pan-y' }}>
              {/* the landscape frame */}
              <figure className="ks-big relative col-start-1 row-start-1 h-full overflow-hidden bg-[#21483B] lg:h-full lg:w-[40%] lg:shrink-0">
                <div className="ks-big-in absolute inset-0">
                  <div className="ks-wipe absolute inset-0"><Img photo={S.photo} sizes="(min-width:1024px) 40vw, 100vw" /></div>
                </div>
                <div className="absolute inset-x-3 top-3 z-10 flex gap-1 lg:hidden" aria-hidden="true">
                  {SEQ.map((q, k) => <span key={k} className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${k < pos ? 'bg-white/80' : k === pos ? 'bg-[#E9D47E]' : 'bg-white/25'}`} />)}
                </div>
                <figcaption className="ks-swap absolute left-3 top-6 max-w-[80%] bg-[#183D31]/80 lg:bottom-3 lg:top-auto lg:max-w-none px-2.5 py-1 text-[12px] font-semibold text-white">{S.caption || S.photo?.alt}</figcaption>
              </figure>

              {/* the editorial panel */}
              <article className="ks-panel relative col-start-1 row-start-1 flex flex-col self-end bg-gradient-to-t from-[#0B211A] from-55% via-[#0B211A]/80 to-transparent p-5 pt-24 text-white sm:p-8 sm:pt-28 lg:h-full lg:self-auto lg:bg-none lg:bg-[#E9D47E] lg:text-[#183D31] lg:w-[42%] lg:shrink-0 lg:overflow-y-auto lg:p-6 xl:p-7">
                <div className="ks-panel-in ks-swap flex items-center justify-between gap-3 text-[12px] font-extrabold uppercase tracking-[0.12em]">
                  <button type="button" onClick={back} className="hidden min-h-[40px] items-center gap-2 border-b-2 border-[#183D31] uppercase hover:text-[#164B72] lg:inline-flex"><ArrowLeft size={14} />Back to map</button>
                  <span className="tabular-nums">{String(cur.si + 1).padStart(2, '0')} / {String(CL.stories.length).padStart(2, '0')}</span>
                </div>
                <div className="ks-panel-in ks-swap mt-3 border-t-[3px] border-[#E9D47E] pt-4 lg:mt-5 lg:border-[#183D31]">
                  <p className="text-[12.5px] font-extrabold uppercase tracking-[0.1em] text-[#E9D47E] lg:text-[#123D5E]">{S.category}</p>
                  <h3 className="display mt-2 text-[clamp(1.6rem,2.1vw,2.1rem)] leading-[1]">{S.title}</h3>
                </div>
                <p className="ks-panel-in ks-swap mt-3 text-[15px] leading-[1.55] text-white/90 lg:mt-5 lg:leading-[1.6] lg:text-inherit">{S.text}</p>
                {(storyDate(S) || S.venue) && (
                  <dl className="ks-panel-in ks-swap mt-3 grid gap-1 text-[13px] leading-snug text-white/80 lg:mt-4 lg:text-inherit">
                    {storyDate(S) && <div className="flex gap-2"><dt className="font-extrabold">Date</dt><dd>{storyDate(S)}</dd></div>}
                    {S.venue && <div className="flex gap-2"><dt className="font-extrabold">Venue</dt><dd>{S.venue}</dd></div>}
                  </dl>
                )}
                <div className="ks-panel-in mt-auto flex flex-wrap items-center justify-between gap-4 pt-4 lg:pt-6">
                  <span className="ks-swap">{storyLink(S, 'inline-flex min-h-[44px] items-center gap-2 border-b-2 border-[#E9D47E] lg:border-[#183D31] text-[14px] font-extrabold uppercase tracking-[0.04em]')}</span>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => go(-1)} aria-label="Previous story" className="grid h-11 w-11 place-items-center border-2 border-white/70 transition-colors hover:bg-[#183D31] hover:text-[#E9D47E] lg:border-[#183D31]"><ArrowLeft size={18} /></button>
                    <button type="button" onClick={() => go(1)} aria-label="Next story" className="grid h-11 w-11 place-items-center bg-[#E9D47E] text-[#183D31] transition-colors hover:bg-[#164B72] hover:text-white lg:bg-[#183D31] lg:text-white"><ArrowRight size={18} /></button>
                  </div>
                </div>
              </article>

              {/* the next story, waiting at the edge */}
              <button type="button" onClick={() => go(1)} className="ks-peek group relative hidden overflow-hidden text-left lg:block lg:h-full lg:min-w-0 lg:flex-1" aria-label={`Next: ${NS.title}`}>
                <div className="ks-swap absolute inset-0"><Img photo={NS.photo} sizes="20vw" className="opacity-60 transition-[opacity,transform] duration-700 group-hover:scale-105 group-hover:opacity-90" /></div>
                <span className="ks-swap absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#183D31] to-transparent p-4 pt-16">
                  <span className="block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#E9D47E]">Next{nxt.li !== cur.li ? ` · ${NL.name}` : ''}</span>
                  <span className="mt-1 line-clamp-3 block text-[14px] font-extrabold leading-tight text-white">{NS.title}</span>
                </span>
              </button>
              <button type="button" onClick={() => go(1)} className="ks-peek flex items-center justify-between gap-4 border-b border-white/15 py-4 text-left lg:hidden">
                <span className="min-w-0"><span className="block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#E9D47E]">Next{nxt.li !== cur.li ? ` · ${NL.name}` : ''}</span>
                  <span className="mt-1 block truncate text-[15px] font-extrabold">{NS.title}</span></span>
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-white/30"><ArrowRight size={18} /></span>
              </button>
            </div>
          </div>

          {/* the photograph in flight between the preview and the landscape frame */}
          <div className="ks-fly pointer-events-none invisible absolute left-0 top-0 z-30 overflow-hidden opacity-0" aria-hidden="true">
            <Img photo={S.photo} sizes="50vw" alt="" />
          </div>
        </div>
      </div>
    </section>
  )
}
