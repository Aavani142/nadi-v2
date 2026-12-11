import { useRef } from 'react'
import { photos } from '../../data/nadi.js'
import { gsap, useGsap, ScrollTrigger } from '../../lib/gsap.js'

/**
 * Photo river — NADI's year as two streams of documentary photographs flowing past in opposite
 * directions, like the river the foundation is named for. Scrolling quickens the current. On desktop a
 * photograph lifts into full colour with its caption under the pointer; elsewhere they run in colour.
 * Two transform tweens, paused off screen; images are lazy and small (the -sm variants where available).
 */
const ROWS = [
  [
    [photos.volunteersMural, 'Youth for Action volunteers'], [photos.kappinessReading, 'The reading corner, Kappiness'],
    [photos.prabodhiniClass, 'A Prabodhini classroom'], [photos.ekatvaConvocation, 'EKATVA convocation, Ernakulam'],
    [photos.sandSculpture, 'National Girl Child Day'], [photos.navTaskForce, 'Navajeevana Youth Task Force'],
    [photos.digitalLiteracy, 'Digital literacy training'], [photos.teamNight, 'The NADI team'],
  ],
  [
    [photos.learningPlay, 'Learning through play'], [photos.ekatvaDriving, 'EKATVA driving skill development'],
    [photos.kappinessGarden, 'The garden at Kappiness'], [photos.campus, 'Youth gathering on campus'],
    [photos.hivDay, 'HIV/AIDS awareness day'], [photos.ekatvaBeautician, 'Beautician skill development'],
    [photos.mindfulness, 'A mindfulness session'], [photos.communityVisit, 'Community visit'],
  ],
]
const W = ['w-[62vw] sm:w-[34vw] lg:w-[26vw]', 'w-[44vw] sm:w-[24vw] lg:w-[17vw]', 'w-[54vw] sm:w-[30vw] lg:w-[22vw]']

function Row({ list, r }) {
  return (
    <div className="pr-row flex w-max gap-3 pr-3 will-change-transform sm:gap-4 sm:pr-4">
      {[0, 1].map((copy) => list.map(([p, cap], i) => (
        <figure key={`${copy}-${i}`} aria-hidden={copy === 1 || undefined} data-cursor="View"
          className={`pr-tile group relative h-[clamp(170px,30vw,330px)] shrink-0 overflow-hidden ${W[(i + r) % 3]}`}>
          <img src={(p.srcSet ? p.src.replace('.webp', '-sm.webp') : p.src)} alt={copy ? '' : p.alt} loading="lazy" decoding="async"
            className="h-full w-full object-cover transition-[transform,filter] duration-700 ease-out [@media(hover:hover)]:saturate-[.75] group-hover:scale-[1.06] group-hover:saturate-100" />
          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">{cap}</figcaption>
        </figure>
      )))}
    </div>
  )
}

export default function PhotoRiver({ title = ['Kerala,', 'in motion.'], kicker = 'Moments from the year', className = '' }) {
  const ref = useRef(null)
  useGsap(ref, () => {
    const rows = gsap.utils.toArray('.pr-row', ref.current)
    const loops = rows.map((row, i) => gsap.fromTo(row, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 70 + i * 10, ease: 'none', repeat: -1 }))
    let settle
    ScrollTrigger.create({
      trigger: ref.current, start: 'top bottom', end: 'bottom top',
      onToggle: (self) => loops.forEach((l) => (self.isActive ? l.resume() : l.pause())),
      onUpdate: (self) => {
        const boost = 1 + Math.min(6, Math.abs(self.getVelocity()) / 400)
        loops.forEach((l) => gsap.to(l, { timeScale: boost, duration: 0.25, overwrite: true }))
        clearTimeout(settle)
        settle = setTimeout(() => loops.forEach((l) => gsap.to(l, { timeScale: 1, duration: 1.4, ease: 'power2.out', overwrite: true })), 140)
      },
    })
    // the headline slides in against the current
    gsap.from('.pr-word', { yPercent: 110, duration: 1.3, stagger: 0.1, scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true } })
    return () => clearTimeout(settle)
  })
  return (
    <section ref={ref} aria-label={title.join(' ')} className={`g-ink relative overflow-hidden py-20 sm:py-28 ${className}`}>
      <div className="frame mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
        <h2 className="display text-[clamp(2.8rem,12vw,7rem)] leading-[0.9] text-heading lg:text-[clamp(3.4rem,7vw,7rem)]">
          <span className="block overflow-hidden"><span className="pr-word block">{title[0]}</span></span>
          <span className="block overflow-hidden pb-[0.1em]"><span className="pr-word accent block">{title[1]}</span></span>
        </h2>
        <p className="folio max-w-[16rem] text-accent">{kicker}</p>
      </div>
      <div className="grid gap-3 sm:gap-4">
        {ROWS.map((list, r) => <Row key={r} list={list} r={r} />)}
      </div>
    </section>
  )
}
