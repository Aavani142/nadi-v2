import { useCallback, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useRevealed, useMedia, prefersReducedMotion } from '../lib/intro.js'
import { gsap, useGsap } from '../lib/gsap.js'
import Dawn from './hero/Dawn.jsx'
import SketchScene, { INK, SketchLight } from './hero/SketchScene.jsx'
import { GRAIN } from './hero/RiverScene.jsx'

/**
 * The landing as a page of a field sketchbook: NADI's name set tall and condensed on the left, and
 * NADI's own home, Kappiness at Vazhuthacaud, drawn in pen and watercolour beside a backwater on the
 * right (hero/SketchScene.jsx), with a few typewriter notes. The Day/Dusk switch lights Kappiness up;
 * the drawing of the house opens its page.
 *
 * Opens after the same logo-and-tear opening as the previous landing (Dawn). When the landing has
 * arrived it fires `nadi:settled`, so pages/Home.jsx can build the rest of the page.
 * The previous landing is components/NadiHero.jsx — pages/Home.jsx chooses between them (LANDING).
 */
const PAPER = '#F3EEE2'
const BLUE = '#006EB5'
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace"

let openingPlayed = false

/** a small typewriter note */
const Note = ({ className = '', children, style }) => (
  <div className={`sk-note text-[10px] uppercase leading-[1.55] tracking-[0.14em] text-[#2B2722]/75 sm:text-[10.5px] ${className}`} style={{ fontFamily: MONO, ...style }}>{children}</div>
)

export default function SketchHero() {
  const revealed = useRevealed()
  const [opening, setOpening] = useState(() => !prefersReducedMotion() && !openingPlayed)
  const [torn, setTorn] = useState(!opening)
  const hadOpening = useRef(opening)
  const onReveal = useCallback(() => { openingPlayed = true; setTorn(true) }, [])
  const onDone = useCallback(() => setOpening(false), [])
  const portrait = useMedia('(max-aspect-ratio: 9/10)', false)
  const narrow = useMedia('(max-width: 639px)', false)
  const [dusk, setDusk] = useState(false)
  const toggle = useCallback(() => setDusk((d) => !d), [])
  const ref = useRef(null)
  const navigate = useNavigate()
  const toHome = useCallback(() => navigate('/work/kappiness'), [navigate])
  const show = revealed && torn

  // starting state: the words wait; the drawing is already on the page when the sheet tears away
  useGsap(ref, () => {
    gsap.set('.sk-word', { yPercent: 105 })
    gsap.set('.sk-note', { autoAlpha: 0, y: 8 })
  })

  useGsap(ref, () => {
    if (!show) return
    const o = hadOpening.current ? 0.1 : 0.4
    gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => window.dispatchEvent(new Event('nadi:settled')) })
      .to('.sk-word', { yPercent: 0, duration: 1.3, stagger: 0.12 }, o)
      .to('.sk-note', { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.06, ease: 'power3.out' }, o + 0.6)
    // now and then a leaf falls from the tree by the path
    gsap.utils.toArray('.sk-fall').forEach((el, i) => {
      gsap.timeline({ repeat: -1, delay: 2.5 + i * 5, repeatDelay: 7 })
        .fromTo(el, { autoAlpha: 0, x: 0, y: 0, rotation: 0 }, { autoAlpha: 1, duration: 1.2, ease: 'none' }, 0)
        .to(el, { y: 300, rotation: 160 + i * 40, duration: 10, ease: 'none' }, 0)
        .to(el, { x: 28, duration: 2.5, ease: 'sine.inOut', yoyo: true, repeat: 3 }, 0)
        .to(el, { autoAlpha: 0, duration: 1.6, ease: 'none' }, 8.4)
    })
  }, [show])

  return (
    <>
      {opening && <Dawn portrait={portrait} onReveal={onReveal} onDone={onDone} />}
      <section id="top" ref={ref} aria-labelledby="sk-title"
        className={`relative isolate overflow-hidden text-[#2B2722] ${portrait ? '' : 'h-[100svh] min-h-[600px]'}`} style={{ background: PAPER }}>
        {/* print texture for the headline */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <filter id="sk-print" colorInterpolationFilters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="5" result="g" />
            <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -6 0 0 0 4.9" result="a" />
            <feComposite in="SourceGraphic" in2="a" operator="in" /></filter>
        </svg>

        {/* the drawing: right of the words on wide screens (beneath them on phones, further down) */}
        {!portrait && (
          <div className="absolute bottom-0 right-0 top-[9svh] w-[66vw] [mask-image:linear-gradient(to_right,transparent,#000_7%)]">
            <SketchScene />
            <SketchLight dusk={dusk} onHome={toHome} />
          </div>
        )}

        {/* the top line of notes, under the site's navigation */}
        <div className="pointer-events-none relative z-[2] flex items-center justify-between gap-4 px-[4vw] pt-[92px] lg:absolute lg:inset-x-0 lg:top-0">
          <Note className="flex items-center gap-2.5">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><circle cx="8" cy="8" r="4.5" /><path d="M8 0v4M8 12v4M0 8h4M12 8h4" /></svg>
            8°31′ N · 76°56′ E <span className="max-sm:hidden">· Thiruvananthapuram, Kerala</span>
          </Note>
          <Note className="flex items-center gap-5">
            <span className="max-sm:hidden">Field notes_2025–26</span>
            <button type="button" onClick={toggle} className="pointer-events-auto inline-flex items-center gap-2 uppercase hover:text-[#2B2722]">
              {dusk ? 'Dusk mode' : 'Day mode'}
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor" aria-hidden="true">{[2, 6, 10].flatMap((x) => [2, 6, 10].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="1" />))}</svg>
            </button>
          </Note>
        </div>

        {/* the name, tall, and what NADI is */}
        <div className={`relative z-[2] px-[4vw] ${portrait ? 'pt-8' : 'absolute left-0 top-[18svh]'}`}>
          <h1 id="sk-title" className="leading-[0.84] [font-family:Anton,Impact,sans-serif] uppercase [filter:url(#sk-print)]">
            <span className="block overflow-hidden"><span className="sk-word block text-[clamp(96px,min(15vw,25svh),300px)] tracking-[0.01em]" style={{ color: INK }}>NADI</span></span>
            <span className="block overflow-hidden"><span className="sk-word block text-[clamp(43px,min(6.7vw,11.2svh),134px)] tracking-[0.015em]" style={{ color: BLUE }}>FOUNDATION</span></span>
          </h1>
          <Note className="mt-5 normal-case tracking-[0.04em] text-[12px] sm:text-[13px]">
            A river of change,<br />shaped by young people.
          </Note>
          <Note className="mt-4 max-w-[30ch]">Mental health · Youth · Tribal education · Community</Note>
        </div>

        {portrait && (
          <div className={`relative mt-2 w-full ${narrow ? 'aspect-[58/82]' : 'aspect-[100/82]'}`}>
            <SketchScene narrow={narrow} />
            <SketchLight narrow={narrow} dusk={dusk} onHome={toHome} />
          </div>
        )}

        {/* scroll, down the left margin */}
        {!portrait && (
          <Note className="absolute bottom-[26svh] left-[1.2vw] z-[2] flex origin-bottom-left -rotate-90 items-center gap-3 whitespace-nowrap">
            Scroll to explore <span aria-hidden="true">→</span>
          </Note>
        )}

        {/* what the drawing is: NADI's own home */}
        <div className={portrait ? 'relative z-[2] px-[4vw] pb-10 pt-5' : 'absolute bottom-[7svh] left-[4vw] z-[2] w-[26vw] min-w-[230px]'}>
          <Note>
            <svg viewBox="0 0 80 6" className="mb-3 w-16" fill="none" stroke={INK} strokeWidth="1" aria-hidden="true"><path d="M1 3 H79" strokeDasharray="4 4" /></svg>
            <span style={{ color: BLUE }}>Pl. 01 — Kappiness, Vazhuthacaud</span><br />
            Our home: a café, a garden<br />and a place to be heard.
          </Note>
          <Link to="/work/kappiness" className="sk-note mt-3 inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.14em] text-[#2B2722] underline-offset-4 hover:underline" style={{ fontFamily: MONO }}>
            Step inside <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* paper grain over the page */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3] opacity-[.16] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
      </section>
    </>
  )
}
