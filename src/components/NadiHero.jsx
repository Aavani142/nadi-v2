import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useRevealed, useMedia, prefersReducedMotion } from '../lib/intro.js'
import Opening, { ScriptName, Focus, Tagline } from './hero/Opening.jsx'
import { gsap, useGsap } from '../lib/gsap.js'
import { SceneDefs, Sky, FarHills, Banks, River, NearBank, GRAIN, Portrait } from './hero/RiverScene.jsx'
import { PhoneSky, PhoneHills, PhoneLand, PhoneRiver, PhoneNear } from './hero/PhoneScene.jsx'
import { PROJECT_LABELS } from './hero/Places.jsx'

/**
 * Landing: a cut-paper Kerala backwater at golden hour — hills, palms, the river (nadi) with its
 * boatman: Kappiness on the near bank, and a hamlet on the far bank whose lights come on home by home,
 * spreading out from it. Every place is a link: clicked, its lights come on and its story opens. Egrets cross the sky. The name, "Nadi Foundation",
 * is written in script across the sky, with what NADI works for beneath it.
 *
 * Opening (hero/Opening.jsx): the name is written by hand on a sheet of paper, the sheet tears away,
 * and the written name rises into the sky to become this title, the landscape rising up around it.
 * Motion: the layers rise into place far-to-near; dusk falls and the windows and lamps come on one by
 * one; egrets fly over, the boat rocks.
 * Pointer and scroll move each layer at its own depth. Loops pause off-screen.
 * Reduced motion: the finished scene, still.
 */

// the opening plays every time the site is loaded (reloads included), not again on in-site navigation
let openingPlayed = false

const DEPTH = [6, 10, 16, 20, 30] // pointer travel (px) per layer, far → near

/** A quiet line, once a visit, after the lights have spread: the lit homes open NADI's work. */
function Hint({ touch, className = '' }) {
  return (
    <p aria-hidden="true" style={{ opacity: 0 }}
      className={`nh-hint pointer-events-none px-6 text-center italic text-white/90 [font-family:'Instrument_Serif',Georgia,serif] text-[clamp(15px,1.5vw,21px)] [text-shadow:0_1px_12px_rgba(20,24,48,.55)] ${className}`}>
      Every lit home is a part of our work. <span className="whitespace-nowrap">{touch ? 'Tap' : 'Click'} one to step inside.</span>
    </p>
  )
}

export default function NadiHero() {
  const revealed = useRevealed()
  // the opening (the name written by hand, then the sheet tearing away) plays on every load of the site
  const [opening, setOpening] = useState(() => {
    return !prefersReducedMotion() && !openingPlayed
  })
  const [torn, setTorn] = useState(!opening)
  const onReveal = useCallback(() => { openingPlayed = true; setTorn(true) }, [])
  const hadOpening = useRef(opening)
  const onDone = useCallback(() => {
    // the written name has landed on the title: show the title, take the paper away
    gsap.set(ref.current?.querySelector('.nh-name'), { opacity: 1 })
    setOpening(false)
  }, [])
  const getTarget = useCallback(() => ref.current?.querySelector('.nh-name svg'), [])
  const show = revealed && torn
  const ref = useRef(null)
  const navigate = useNavigate()
  // NADI's places in the scene are links: clicked, every light inside comes on, then its story opens
  const onClick = (e) => {
    const a = e.target.closest?.('a.pl-place')
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    const href = a.getAttribute('href')
    if (prefersReducedMotion()) return navigate(href)
    a.classList.add('is-lit')
    gsap.to(a.querySelectorAll('.cs-win, .vl-win'), { opacity: 1, duration: 0.25, overwrite: true })
    setTimeout(() => navigate(href), 800)
  }
  const [off, setOff] = useState(false)
  // phones and upright tablets get their own framing of the scene
  const portrait = useMedia('(max-aspect-ratio: 9/10)', false)
  const touch = useMedia('(hover: none)', false)
  const portraitRef = useRef(portrait)
  portraitRef.current = portrait

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOff(!e.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  // starting state, before the intro hands over
  useGsap(ref, () => {
    gsap.set('.nh-l0', { opacity: 0, scale: 1.08 })
    gsap.set(['.nh-l1', '.nh-l2', '.nh-l3', '.nh-l4'], { yPercent: (i) => 10 + i * 5 })
    gsap.set('.nh-l2b', { yPercent: 15 }) // moves with the bank
    // the lines mask their words only while they rise — afterwards the letters and their shadow show whole
    gsap.set('.nh-name', { opacity: 0, y: hadOpening.current ? 0 : 24 })
    gsap.set('.nh-meta', { opacity: 0, y: 12 })
    gsap.set('.nh-cue', { opacity: 0 })
    gsap.set('.cs-win', { opacity: 0 })
    gsap.set('.vl-win', { opacity: 0 })
  })

  useGsap(ref, () => {
    if (!show) return
    // when the landing has finished arriving, the rest of the page may be built (pages/Home.jsx)
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => window.dispatchEvent(new Event('nadi:settled')) })
    tl.to('.nh-l0', { opacity: 1, scale: 1, duration: 1.8 }, 0)
      .to(['.nh-l1', '.nh-l2', '.nh-l3', '.nh-l4'], { yPercent: 0, duration: 1.9, stagger: 0.14 }, 0.15)
      .to('.nh-l2b', { yPercent: 0, duration: 1.9 }, 0.29)
      .to('.nh-meta', { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, hadOpening.current ? 1.6 : 1.2)
      // dusk: the lights come on, one by one
      .to('.cs-win', { opacity: 1, duration: 0.5, stagger: { each: 0.09, from: 'random' }, ease: 'power1.in' }, 1.6)
      // then the light spreads from Kappiness across the river, home by home, up into the hills
      .to('.vl-win', { opacity: (i, el) => +(el.getAttribute('opacity') || 1), duration: 0.6, stagger: { each: 0.07, from: 'end' }, ease: 'power1.in' }, 2.3)
    // the name: carried in by the opening, or (when it doesn't play) surfacing on its own
    if (!hadOpening.current) tl.to('.nh-name', { opacity: 1, y: 0, duration: 1.6, ease: 'power3.out' }, 0.5)
    tl.to('.nh-cue', { opacity: 1, duration: 1.2, ease: 'power2.out' }, 2.6)
    // once a visit, when the lights have spread: a quiet line saying the homes can be opened
    let hinted = false
    try { hinted = sessionStorage.getItem('nadi:hint') === '1' } catch { /* no storage */ }
    if (!hinted) {
      tl.fromTo('.nh-hint', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' }, '-=0.6')
        .to('.nh-hint', { opacity: 0, y: -6, duration: 1.2, ease: 'power2.in', onComplete: () => { try { sessionStorage.setItem('nadi:hint', '1') } catch { /* no storage */ } } }, '+=5')
    }

    // scroll away: the far world sinks slower than the near — and the name lifts out
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      .fromTo('.nh-s0', { yPercent: 0 }, { yPercent: 22, ease: 'none' }, 0)
      .fromTo('.nh-s1', { yPercent: 0 }, { yPercent: 16, ease: 'none' }, 0)
      .fromTo('.nh-s2', { yPercent: 0 }, { yPercent: 11, ease: 'none' }, 0)
      .fromTo('.nh-s3', { yPercent: 0 }, { yPercent: 6, ease: 'none' }, 0)
      .to('.nh-title', { yPercent: -40, opacity: 0.15, ease: 'none' }, 0)
      .to(['.nh-cue', '.nh-hint'], { opacity: 0, ease: 'none', duration: 0.12 }, 0)

    if (window.matchMedia('(pointer: fine)').matches) {
      const qs = ['.nh-l0', '.nh-l1', '.nh-l2', '.nh-l3', '.nh-l4'].map((c) => gsap.quickTo(c, 'x', { duration: 1.4, ease: 'power3.out' }))
      const qb = gsap.quickTo('.nh-l2b', 'x', { duration: 1.4, ease: 'power3.out' })
      const tx = gsap.quickTo('.nh-title-in', 'x', { duration: 1.2, ease: 'power3.out' })
      const ty = gsap.quickTo('.nh-title-in', 'y', { duration: 1.2, ease: 'power3.out' })
      const move = (e) => {
        const dx = e.clientX / window.innerWidth - 0.5, dy = e.clientY / window.innerHeight - 0.5
        qs.forEach((q, i) => q(-dx * DEPTH[i] * 2)); qb(-dx * DEPTH[2] * 2)
        tx(dx * 14); ty(dy * 10)
      }
      window.addEventListener('pointermove', move, { passive: true })
      return () => window.removeEventListener('pointermove', move)
    }
    // touch screens have no pointer to follow: the layers breathe slowly instead, near ones furthest,
    // so the paper world still has its depth on tablets and phones
    ;['.nh-l1', '.nh-l2', '.nh-l3', '.nh-l4'].forEach((c, i) => {
      // portrait layers span the screen exactly, so there they swell a touch from the ground instead of sliding
      const v = portraitRef.current ? { scale: 1 + (i + 1) * 0.005, transformOrigin: '50% 100%' } : { x: (i + 1) * 3 }
      gsap.to(c, { ...v, duration: 7 + i, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2.4 })
    })
  }, [show])

  // layers are oversized so parallax never shows an edge; ground stays on the bottom
  // phones have no pointer parallax, so their layers span the screen exactly and everyone stays in frame
  const L = `pointer-events-none absolute ${portrait ? 'inset-x-0' : '-left-12 -right-12'} -top-32 bottom-0 will-change-transform`
  // phones: a scene of their own (hero/PhoneScene.jsx), in the same animated layers

  return (
    <>
    {opening && <Opening onReveal={onReveal} onDone={onDone} getTarget={getTarget} />}
    <section id="top" ref={ref} aria-label="NADI Foundation" onClick={onClick}
      className={`nh relative h-[100svh] ${portrait ? 'min-h-[560px]' : 'min-h-[420px]'} overflow-hidden bg-[#1C3557] ${off ? 'is-off' : ''}`}>
      <SceneDefs />
      <Portrait.Provider value={portrait}>
      <div className="nh-s0 pointer-events-none absolute inset-0"><div className={`nh-l0 ${L}`}>{portrait ? <PhoneSky /> : <Sky />}</div></div>
      <div className="nh-s1 pointer-events-none absolute inset-0"><div className={`nh-l1 ${L}`}>{portrait ? <PhoneHills /> : <FarHills />}</div></div>
      <div className="nh-s2 pointer-events-none absolute inset-0"><div className={`nh-l2 ${L}`}>
        {portrait ? <PhoneLand /> : <Banks />}
      </div></div>

      {/* the name, written across the sky, and what NADI works for beneath it */}
      <div className="nh-title absolute inset-x-0 top-[19svh] z-[3] flex justify-center px-[4vw] sm:top-[7svh]">
        <div className="nh-title-in flex flex-col items-center">
          <h1 className="nh-name [filter:drop-shadow(0_4px_18px_rgba(20,24,48,.28))]">
            <span className="sr-only">NADI Foundation</span>
            <ScriptName />
          </h1>
          <div className="nh-meta -mt-[1svh] flex flex-col items-center">
            <span className="block h-px w-[min(40vw,260px)] bg-white/55" />
            <Tagline className="mt-3 text-white [text-shadow:0_2px_14px_rgba(20,24,48,.4)] sm:mt-4" />
            {portrait && <Hint touch={touch} className="mt-[6svh]" />}
            <Focus className="mt-3 text-white/70 [text-shadow:0_1px_10px_rgba(20,24,48,.35)] max-sm:hidden [@media(max-height:700px)]:hidden" dot="text-[#F3D08A]" />
          </div>
        </div>
      </div>

      {/* the places in the scene, as links for keyboards and screen readers (the scene itself is a picture) */}
      <nav aria-label="NADI's initiatives" className="sr-only focus-within:not-sr-only focus-within:absolute focus-within:bottom-4 focus-within:left-4 focus-within:z-[5] focus-within:rounded focus-within:bg-[#F7F5EF] focus-within:p-3">
        <ul className="flex flex-wrap gap-3 text-sm text-[#183D31]">
          {Object.entries(PROJECT_LABELS).map(([slug, p]) => <li key={slug}><Link to={`/work/${slug}`}>{p.name}: {p.focus}</Link></li>)}
        </ul>
      </nav>

      {/* the one palm that stands in front of the name */}
      {!portrait && <div className="nh-s2 pointer-events-none absolute inset-0"><div className={`nh-l2b ${L}`}><Banks front /></div></div>}

      <div className="nh-s3 pointer-events-none absolute inset-0"><div className={`nh-l3 ${L}`}>{portrait ? <PhoneRiver /> : <River />}</div></div>


      <div className={`nh-l4 z-[2] ${L}`}>
        {portrait ? <PhoneNear /> : <NearBank />}
      </div>
      </Portrait.Provider>

      {/* a quiet line, once, after the lights have spread: the homes open NADI's work (phones: under the tagline) */}
      {!portrait && <Hint touch={touch} className="absolute inset-x-0 bottom-[calc(30px+6svh)] z-[3]" />}
      {/* scroll: a thin line with a small light running down it */}
      <div aria-hidden="true" className={`nh-cue pointer-events-none absolute bottom-3 z-[3] ${portrait ? 'left-[16%]' : 'left-1/2'} flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-5`}>
        <span className="font-sans text-[9px] font-bold uppercase tracking-[0.34em] text-white/70 [text-shadow:0_1px_8px_rgba(20,24,48,.5)]">Scroll</span>
        <span className="relative block h-9 w-px overflow-hidden bg-white/30"><span className="nh-cue-dot absolute left-0 top-0 block h-3 w-px bg-white" /></span>
      </div>

      {/* paper grain over everything */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[4] opacity-[.22] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
    </section>
    </>
  )
}
