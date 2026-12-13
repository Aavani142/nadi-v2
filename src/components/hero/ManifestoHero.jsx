import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { org, impact, photos } from '../../data/nadi.js'
import { useRevealed, prefersReducedMotion } from '../../lib/intro.js'
import { gsap, useGsap } from '../../lib/gsap.js'
import { Img, PillLink } from '../ui.jsx'

/**
 * Landing, "the manifesto": NADI's line — a river of change, shaped by young people — set as a poster
 * across the blue, with real photographs of that work running inside the words themselves. A yellow
 * field carries the proof (people reached, the four districts) and the two ways in; a large photograph
 * bleeds off the edge under a straight diagonal cut, the same cut that joins every section below.
 *
 * Motion: one entrance — lines rise out of their masks, the photo windows wipe open, the yellow field
 * draws across, the photograph uncovers. After that the windows change picture slowly; the large photo
 * drifts with the pointer (desktop) and with scroll. Reduced motion: the finished composition, still.
 */

// pictures for the windows in the headline: people doing the work, from the Annual Report
const SLOT_A = [photos.girlChildVolunteers, photos.ekatvaConvocation, photos.campus]
const SLOT_B = [photos.prabodhiniGroup, photos.navTaskForce, photos.volunteersMural]

const DISTRICTS = ['Thiruvananthapuram', 'Wayanad', 'Ernakulam', 'Pathanamthitta']

/** A window set into a line of type: the height of the capitals, changing picture every few seconds. */
function Window({ set, offset = 0, still, className = '' }) {
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (still || hold) return
    let t = setTimeout(function tick() { setI((n) => (n + 1) % set.length); t = setTimeout(tick, 3600) }, 3600 + offset)
    return () => clearTimeout(t)
  }, [still, hold, offset, set.length])
  const p = set[i]
  return (
    <span
      className={`mh-win relative inline-block h-[0.74em] w-[1.42em] translate-y-[0.02em] overflow-hidden bg-[#1C5A85] align-baseline ${className}`}
      onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
      role="img" aria-label={p.alt}
    >
      <AnimatePresence initial={false}>
        <motion.span key={i} className="absolute inset-0"
          initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }} exit={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}>
          <Img photo={p} sizes="(min-width:1024px) 20vw, 40vw" alt="" className="scale-[1.06]" priority={i === 0} />
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function ManifestoHero() {
  const show = useRevealed()
  const ref = useRef(null)
  const still = typeof window !== 'undefined' && prefersReducedMotion()
  const reach = impact.profile.items[0] // 5,000+ beneficiaries reached [AR p5]

  // starting state, before the intro hands over
  useGsap(ref, () => {
    if (still) return
    gsap.set('.mh-word', { yPercent: 110 })
    gsap.set('.mh-win', { clipPath: 'inset(0 100% 0 0)' })
    gsap.set('.mh-field', { clipPath: 'inset(0 100% 0 0)' })
    gsap.set('.mh-field-in', { opacity: 0, y: 16 })
    gsap.set('.mh-photo', { clipPath: 'inset(100% 0 0 0)' })
    gsap.set('.mh-meta', { opacity: 0 })
  })

  useGsap(ref, () => {
    if (!show || still) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.to('.mh-meta', { opacity: 1, duration: 0.8 }, 0)
      .to('.mh-word', { yPercent: 0, duration: 1.3, stagger: 0.09 }, 0.05)
      .to('.mh-win', { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power4.inOut', stagger: 0.15 }, 0.55)
      .to('.mh-photo', { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power4.inOut' }, 0.5)
      .to('.mh-field', { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power4.inOut' }, 0.75)
      .to('.mh-field-in', { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 1.2)

    // the photograph sinks a little slower than the page as it leaves
    gsap.to('.mh-photo-img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.mh-type', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })

    // desktop: the photograph answers the pointer, gently
    if (!window.matchMedia('(pointer: fine)').matches) return
    const px = gsap.quickTo('.mh-photo-move', 'x', { duration: 1.2, ease: 'power3.out' })
    const py = gsap.quickTo('.mh-photo-move', 'y', { duration: 1.2, ease: 'power3.out' })
    const move = (e) => { px((e.clientX / window.innerWidth - 0.5) * -22); py((e.clientY / window.innerHeight - 0.5) * -14) }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [show])

  const Line = ({ children, className = '' }) => (
    <span className={`block overflow-hidden pb-[0.04em] ${className}`}><span className="mh-word block">{children}</span></span>
  )

  return (
    <section id="top" ref={ref} aria-labelledby="mh-title"
      className="relative overflow-hidden bg-[#164B72] text-white">
      <div className="frame relative z-10 pt-[clamp(92px,13svh,124px)]">
        <p className="mh-meta flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-extrabold uppercase tracking-[0.12em] text-white/85">
          <span className="h-[3px] w-8 bg-[#E9D47E]" aria-hidden="true" />
          NADI Foundation <span className="font-semibold normal-case tracking-normal text-white/70">Kerala, since 2022</span>
        </p>

        {/* the manifesto */}
        <h1 id="mh-title" className="mh-type display mt-5 text-[clamp(3rem,15.2vw,6.4rem)] leading-[0.86] sm:text-[clamp(4.6rem,12.4vw,8rem)] lg:text-[clamp(5.2rem,8.2vw,9.6rem)]">
          <span className="sr-only">A river of change, shaped by young people.</span>
          <span aria-hidden="true">
            {/* phones: five short lines; wider screens: three long ones */}
            <span className="sm:hidden">
              <Line>A river of</Line>
              <Line><Window set={SLOT_A} still={still} className="!w-[1.6em]" /> change,</Line>
              <Line>shaped by</Line>
              <Line>young <Window set={SLOT_B} offset={1800} still={still} className="!w-[1.7em]" /></Line>
              <Line>people.</Line>
            </span>
            <span className="max-sm:hidden">
              <Line>A river <Window set={SLOT_A} still={still} /> of change,</Line>
              <Line><Window set={SLOT_B} offset={1800} still={still} className="!w-[1.9em]" /> shaped by young</Line>
              <Line>people.</Line>
            </span>
          </span>
        </h1>
      </div>

      {/* proof and ways in on the yellow field; the photograph bleeds off the edge beside/below it */}
      <div className="relative z-10 mt-[clamp(28px,5svh,56px)] grid lg:grid-cols-12">
        <div className="mh-field bg-[#E9D47E] text-[#183D31] lg:col-span-5">
          <div className="px-[clamp(1.25rem,5vw,4.5rem)] py-8 lg:py-10 lg:pr-10">
            <p className="mh-field-in flex flex-wrap items-end gap-x-4 gap-y-2">
              <span className="display fs-figure leading-[0.8] tabular-nums">{reach.v.toLocaleString('en-IN')}{reach.s}</span>
              <span className="pb-1 text-[15px] font-extrabold leading-tight">people reached across<br />four districts</span>
            </p>
            <p className="mh-field-in mt-4 text-[13.5px] font-semibold leading-snug text-[#183D31]/80">{DISTRICTS.join(' · ')}</p>
            <p className="mh-field-in mt-5 max-w-[46ch] text-[16px] leading-[1.55]">{org.intro}</p>
            <div className="mh-field-in mt-7 flex flex-wrap gap-3">
              <PillLink to="/work" variant="ink">See our work</PillLink>
              <PillLink to="/donate" variant="ghost-ink" className="!border-[#183D31]/40">Donate</PillLink>
            </div>
          </div>
        </div>
        <figure className="relative ml-[14vw] lg:col-span-7 lg:ml-0">
          <div className="mh-photo relative h-[clamp(240px,58vw,460px)] overflow-hidden lg:h-full lg:min-h-[340px]">
            <div className="mh-photo-move absolute -inset-6">
              <div className="mh-photo-img absolute inset-0 -top-[8%]">
                <Img photo={photos.sandSculpture} sizes="(min-width:1024px) 60vw, 85vw" priority />
              </div>
            </div>
          </div>
          <figcaption className="absolute bottom-3 right-4 z-10 bg-[#183D31]/80 px-2.5 py-1 text-[12px] font-semibold text-white">Youth for Action, National Girl Child Day</figcaption>
        </figure>
      </div>
      {/* the diagonal cut into the next section is drawn by the PaperSeam that follows on the page */}
    </section>
  )
}
