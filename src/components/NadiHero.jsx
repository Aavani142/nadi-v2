import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useRevealed, useMedia, prefersReducedMotion } from '../lib/intro.js'
import Dawn from './hero/Dawn.jsx'
import { org } from '../data/nadi.js'
import { gsap, useGsap } from '../lib/gsap.js'
import { SceneDefs, Sky, FarHills, Banks, River, NearBank, GRAIN, Portrait } from './hero/RiverScene.jsx'
import { PhoneSky, PhoneHills, PhoneLand, PhoneRiver, PhoneNear } from './hero/PhoneScene.jsx'
import { PROJECT_LABELS } from './hero/Places.jsx'

/**
 * Landing: a cut-paper Kerala backwater at golden hour — hills, palms, the river (nadi): Kappiness on
 * the near bank, and a hamlet on the far bank whose lights come on home by home. Every place is a
 * link: clicked, its lights come on and its story opens.
 *
 * Opening (hero/Dawn.jsx): on ivory paper NADI's mark gathers (waves, then the sun); the sheet tears
 * open onto the scene; the near bank rises in, the name surfaces and the lights come on.
 * Scrolling holds the scene for one screen: the near bank and the words drift away while the page
 * below rises over it like a sheet of paper.
 * Pointer moves each layer at its own depth. Loops pause off-screen.
 * Reduced motion: the finished scene, still.
 */

// the opening plays every time the site is loaded (reloads included), not again on in-site navigation
let openingPlayed = false

const DEPTH = [6, 10, 16, 20, 30] // pointer travel (px) per layer, far → near

/** A quiet line, once a visit, after the lights have spread: the lit homes open NADI's work. */
function Hint({ touch, className = '' }) {
  return (
    <p aria-hidden="true" style={{ opacity: 0 }}
      className={`nh-hint pointer-events-none px-6 text-center italic text-white/90 [font-family:'Instrument_Serif',Georgia,serif] text-[clamp(17px,1.6vw,23px)] [text-shadow:0_1px_12px_rgba(20,24,48,.55)] ${className}`}>
      Every lit home is a part of our work. <span className="whitespace-nowrap">{touch ? 'Tap' : 'Click'} one to step inside.</span>
    </p>
  )
}

export default function NadiHero() {
  const revealed = useRevealed()
  // the opening (the name written by hand, then the sheet tearing away) plays on every load of the site
  const [opening, setOpening] = useState(() => !prefersReducedMotion() && !openingPlayed)
  const [torn, setTorn] = useState(!opening)
  const onReveal = useCallback(() => { openingPlayed = true; setTorn(true) }, [])
  const hadOpening = useRef(opening)
  const onDone = useCallback(() => setOpening(false), [])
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

  // starting state, before the intro hands over. After the opening, the far scene is already in place
  // (the opening resolved onto it); only the near bank still has to rise.
  useGsap(ref, () => {
    if (hadOpening.current) {
      gsap.set('.nh-l4', { yPercent: 18 })
    } else {
      gsap.set('.nh-l0', { opacity: 0, scale: 1.08 })
      gsap.set(['.nh-l1', '.nh-l2', '.nh-l3', '.nh-l4'], { yPercent: (i) => 10 + i * 5 })
      gsap.set('.nh-l2b', { yPercent: 15 })
    }
    gsap.set('.nh-name', { opacity: 0, y: 24 })
    gsap.set('.nh-meta', { opacity: 0, y: 12 })
    gsap.set('.nh-cue', { opacity: 0 })
    gsap.set('.cs-win', { opacity: 0 })
    gsap.set('.vl-win', { opacity: 0 })
  })

  useGsap(ref, (self) => {
    if (!show) return
    const ctxAdd = (f) => { let made; self.add(() => { made = f() }); return made }
    // when the landing has finished arriving, the rest of the page may be built (pages/Home.jsx)
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => window.dispatchEvent(new Event('nadi:settled')) })
    const o = hadOpening.current ? 0.2 : 1 // after the opening the scene is already there
    if (!hadOpening.current) {
      tl.to('.nh-l0', { opacity: 1, scale: 1, duration: 1.8 }, 0)
        .to(['.nh-l1', '.nh-l2', '.nh-l3'], { yPercent: 0, duration: 1.9, stagger: 0.14 }, 0.15)
        .to('.nh-l2b', { yPercent: 0, duration: 1.9 }, 0.29)
    }
    // the near bank rises in, Kappiness with it
    tl.to('.nh-l4', { yPercent: 0, duration: 1.8 }, hadOpening.current ? 0.1 : 0.5)
      // the name surfaces in the sky, then what NADI is beneath it
      .to('.nh-name', { opacity: 1, y: 0, duration: 1.6, ease: 'power3.out' }, o + 0.2)
      .to('.nh-meta', { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, o + 0.8)
      // dusk: the lights come on, one by one, then spread from Kappiness across the river
      .to('.cs-win', { opacity: 1, duration: 0.5, stagger: { each: 0.09, from: 'random' }, ease: 'power1.in' }, o + 0.6)
      .to('.vl-win', { opacity: (i, el) => +(el.getAttribute('opacity') || 1), duration: 0.6, stagger: { each: 0.07, from: 'end' }, ease: 'power1.in' }, o + 1.2)
      .to('.nh-cue', { opacity: 1, duration: 1.2, ease: 'power2.out' }, o + 1.6)
    // once a visit, when the lights have spread: a quiet line saying the homes can be opened
    let hinted = false
    try { hinted = sessionStorage.getItem('nadi:hint') === '1' } catch { /* no storage */ }
    if (!hinted) {
      tl.fromTo('.nh-hint', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' }, '-=0.6')
        .to('.nh-hint', { opacity: 0, y: -6, duration: 1.2, ease: 'power2.in', onComplete: () => { try { sessionStorage.setItem('nadi:hint', '1') } catch { /* no storage */ } } }, '+=5')
    }

    // scrolling holds the scene for one screen: the near bank and the words drift away, while
    // the page below rises over it like a sheet of paper
    // (the page below — pages/Home.jsx — is laid over the last screen of this hold, so it rises over the
    // scene like a sheet of paper; its top corners are rounded and flatten as it arrives)
    // the sheet's corners and shadow, written straight onto that one element
    let sheet = null
    const rise = { r: 1 }
    const shape = () => {
      sheet = sheet?.isConnected ? sheet : document.querySelector('.nh-sheet')
      if (!sheet) return
      const r = rise.r, c = `${(r * 50).toFixed(2)}% ${(r * 18).toFixed(2)}vw`
      sheet.style.borderTopLeftRadius = c; sheet.style.borderTopRightRadius = c
      sheet.style.boxShadow = `0 -20px 40px -16px rgba(20,24,48,${(r * 0.45).toFixed(3)})`
    }
    const hold = () => gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=100%', pin: true, scrub: 0.6, anticipatePin: 1 } })
      .to('.nh-s0', { yPercent: 5, ease: 'none', duration: 1 }, 0)
      .to('.nh-s1', { yPercent: 8, ease: 'none', duration: 1 }, 0)
      .to('.nh-s2', { yPercent: 11, ease: 'none', duration: 1 }, 0)
      .to('.nh-s3', { yPercent: 14, ease: 'none', duration: 1 }, 0)
      .to('.nh-l4w', { yPercent: 30, ease: 'power1.in', duration: 0.6 }, 0)
      .to(['.nh-cue', '.nh-hint'], { opacity: 0, ease: 'none', duration: 0.05 }, 0)
      .to('.nh-head', { y: () => -window.innerHeight * 0.12, opacity: 0, ease: 'power1.in', duration: 0.45 }, 0)
      .fromTo(rise, { r: 1 }, { r: 0, ease: 'power1.in', duration: 1, onUpdate: shape }, 0)
    // set up a moment after the hand-over (it measures the page), in an idle gap — or at once if
    // someone starts scrolling first
    let held = null
    const makeHold = () => { if (!held) held = ctxAdd(hold) }
    // (after the near bank and the name have finished arriving, so its measuring never lands mid-move)
    let idle = 0
    const later = gsap.delayedCall(2.2, () => { idle = window.requestIdleCallback ? window.requestIdleCallback(makeHold, { timeout: 600 }) : setTimeout(makeHold, 50) })
    const early = () => makeHold()
    window.addEventListener('wheel', early, { once: true, passive: true })
    window.addEventListener('touchstart', early, { once: true, passive: true })
    window.addEventListener('keydown', early, { once: true })
    const unhold = () => {
      later.kill(); if (idle) window.cancelIdleCallback ? window.cancelIdleCallback(idle) : clearTimeout(idle)
      window.removeEventListener('wheel', early); window.removeEventListener('touchstart', early); window.removeEventListener('keydown', early)
    }

    if (window.matchMedia('(pointer: fine)').matches) {
      const qs = ['.nh-l0', '.nh-l1', '.nh-l2', '.nh-l3', '.nh-l4'].map((c) => gsap.quickTo(c, 'x', { duration: 1.4, ease: 'power3.out' }))
      const qb = gsap.quickTo('.nh-l2b', 'x', { duration: 1.4, ease: 'power3.out' })
      const tx = gsap.quickTo('.nh-head-in', 'x', { duration: 1.2, ease: 'power3.out' })
      const ty = gsap.quickTo('.nh-head-in', 'y', { duration: 1.2, ease: 'power3.out' })
      const move = (e) => {
        const dx = e.clientX / window.innerWidth - 0.5, dy = e.clientY / window.innerHeight - 0.5
        qs.forEach((q, i) => q(-dx * DEPTH[i] * 2)); qb(-dx * DEPTH[2] * 2)
        tx(dx * 14); ty(dy * 10)
      }
      window.addEventListener('pointermove', move, { passive: true })
      return () => { window.removeEventListener('pointermove', move); unhold() }
    }
    // touch screens have no pointer to follow: the layers breathe slowly instead, near ones furthest,
    // so the paper world still has its depth on tablets and phones
    ;['.nh-l1', '.nh-l2', '.nh-l3', '.nh-l4'].forEach((c, i) => {
      // portrait layers span the screen exactly, so there they swell a touch from the ground instead of sliding
      const v = portraitRef.current ? { scale: 1 + (i + 1) * 0.005, transformOrigin: '50% 100%' } : { x: (i + 1) * 3 }
      gsap.to(c, { ...v, duration: 7 + i, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2.4 })
    })
    return unhold
  }, [show])

  // layers are oversized so parallax never shows an edge; ground stays on the bottom
  // phones have no pointer parallax, so their layers span the screen exactly and everyone stays in frame
  // the scene's drawings are large and never change once drawn: made once per framing, so React
  // skips them entirely when the landing re-renders (as it does when the opening hands over)
  const art = useMemo(() => (portrait
    ? { sky: <PhoneSky />, hills: <PhoneHills />, land: <PhoneLand />, river: <PhoneRiver />, near: <PhoneNear /> }
    : { sky: <Sky />, hills: <FarHills />, land: <Banks />, front: <Banks front />, river: <River />, near: <NearBank /> }), [portrait])
  const L = `pointer-events-none absolute ${portrait ? 'inset-x-0' : '-left-12 -right-12'} -top-32 bottom-0 will-change-transform`
  // phones: a scene of their own (hero/PhoneScene.jsx), in the same animated layers

  return (
    <>
    {opening && <Dawn portrait={portrait} onReveal={onReveal} onDone={onDone} />}
    <section id="top" ref={ref} aria-label="NADI Foundation" onClick={onClick}
      className={`nh relative h-[100svh] ${portrait ? 'min-h-[560px]' : 'min-h-[420px]'} overflow-hidden bg-[#1C3557] ${off ? 'is-off' : ''}`}>
      <SceneDefs />
      <Portrait.Provider value={portrait}>
      <div className="nh-s0 pointer-events-none absolute inset-0"><div className={`nh-l0 ${L}`}>{art.sky}</div></div>
      <div className="nh-s1 pointer-events-none absolute inset-0"><div className={`nh-l1 ${L}`}>{art.hills}</div></div>
      <div className="nh-s2 pointer-events-none absolute inset-0"><div className={`nh-l2 ${L}`}>
        {art.land}
      </div></div>

      {/* a calmer sky behind the words, so the organisation reads first and the landscape supports it */}
      {/* (upright tablets: the palms' crowns reach up into the words, so the shade there is deeper and taller) */}
      <div aria-hidden="true" className={`nh-head pointer-events-none absolute inset-x-0 top-0 z-[2] ${portrait ? 'h-[62svh] sm:h-[70svh] bg-[radial-gradient(ellipse_62%_70%_at_50%_26%,rgba(22,34,62,.42),rgba(22,34,62,.16)_55%,transparent_78%)] sm:bg-[radial-gradient(ellipse_70%_62%_at_50%_34%,rgba(22,34,62,.55),rgba(22,34,62,.22)_58%,transparent_80%)]' : 'h-[62svh] bg-[radial-gradient(ellipse_62%_70%_at_50%_26%,rgba(22,34,62,.42),rgba(22,34,62,.16)_55%,transparent_78%)]'}`} />

      {/* the logo in the navigation already names NADI, so the sky carries what NADI stands for; the name
          stays as the page's heading for screen readers and search */}
      <div className="nh-head pointer-events-none absolute inset-x-0 top-[16svh] z-[3] flex justify-center px-[6vw] sm:top-[11svh] [@media(max-height:700px)_and_(min-width:640px)]:top-[15svh]">
        <div className="nh-head-in flex flex-col items-center">
          <h1 className="sr-only">NADI Foundation</h1>
          <p className="nh-name text-center font-normal leading-[0.98] tracking-[-0.015em] text-[#FBF6EC] [font-family:'Instrument_Serif',Georgia,serif] [text-shadow:0_2px_24px_rgba(16,24,44,.4)] text-[clamp(2.6rem,11.5vw,4.4rem)] sm:text-[clamp(3.4rem,6.4vw,6.4rem)] [@media(max-height:700px)_and_(min-width:640px)]:text-[clamp(2.8rem,8.6svh,4.6rem)]">
            A river of change,<br /><span className="italic text-[#F6DCC2]">shaped by young people.</span>
          </p>
          <div className="nh-meta flex flex-col items-center">
            <p className="mt-5 max-w-[40ch] text-center text-[15px] leading-[1.7] text-white/[.88] [text-shadow:0_1px_10px_rgba(20,24,48,.5)] sm:mt-5 sm:max-w-[54ch] sm:text-[16px] [@media(max-height:640px)]:hidden">
              {org.intro}
            </p>
            <div className="pointer-events-auto mt-7 flex flex-wrap justify-center gap-3 sm:mt-8 sm:gap-4" onClick={(e) => e.stopPropagation()}>
              <Link to="/#work" className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-[6px] bg-[#F7F5EF] px-6 text-[14px] font-semibold tracking-[0.01em] text-[#10304D] transition-colors hover:bg-white">
                Our work <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
              </Link>
              <Link to="/#support" className="inline-flex min-h-[48px] items-center gap-2 rounded-[6px] border border-white/70 px-6 text-[14px] font-semibold tracking-[0.01em] text-white [text-shadow:0_1px_8px_rgba(20,24,48,.45)] transition-colors hover:border-white hover:bg-white/10">
                Get involved
              </Link>
            </div>
            {portrait && <Hint touch={touch} className="mt-[4svh]" />}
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
      {!portrait && <div className="nh-s2 pointer-events-none absolute inset-0"><div className={`nh-l2b ${L}`}>{art.front}</div></div>}

      <div className="nh-s3 pointer-events-none absolute inset-0"><div className={`nh-l3 ${L}`}>{art.river}</div></div>


      <div className="nh-l4w pointer-events-none absolute inset-0 z-[2]"><div className={`nh-l4 ${L}`}>
        {art.near}
      </div></div>
      </Portrait.Provider>

      {/* a quiet line, once, after the lights have spread: the homes open NADI's work (phones: under the tagline) */}
      {!portrait && <Hint touch={touch} className="absolute inset-x-0 bottom-[calc(96px+3svh)] z-[3]" />}
      {/* scroll: a thin line with a small light running down it */}
      <div aria-hidden="true" className={`nh-cue pointer-events-none absolute bottom-4 z-[3] ${portrait ? 'left-[22%]' : 'left-1/2'} flex -translate-x-1/2 flex-col items-center gap-2.5 sm:bottom-6`}>
        <span className="pl-[0.3em] text-[10px] font-semibold uppercase tracking-[0.3em] text-white/85 [text-shadow:0_1px_8px_rgba(20,24,48,.6)]">Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-white/35"><span className="nh-cue-dot absolute left-0 top-0 block h-3 w-px bg-white" /></span>
      </div>

      {/* paper grain over everything */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[4] opacity-[.22] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
    </section>
    </>
  )
}
