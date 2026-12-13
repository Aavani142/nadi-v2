import { useRef } from 'react'
import { photos } from '../../data/nadi.js'
import { gsap, useGsap, ScrollTrigger } from '../../lib/gsap.js'

/**
 * Moments from the year, pegged on two lines like prints left to dry in a darkroom.
 * The line draws in, the prints drop onto it and settle like pendulums, and scrolling makes them sway.
 * Prints are small and the whole section fits on one screen. Under reduced motion everything is simply shown.
 */
const LINES = [
  [
    [photos.volunteersMural, 'Youth for Action volunteers'], [photos.kappinessReading, 'The reading corner, Kappiness'],
    [photos.prabodhiniClass, 'A Prabodhini classroom'], [photos.ekatvaConvocation, 'EKATVA convocation, Ernakulam'],
    [photos.sandSculpture, 'National Girl Child Day'], [photos.navTaskForce, 'Navajeevana Youth Task Force'],
    [photos.digitalLiteracy, 'Digital literacy training'],
  ],
  [
    [photos.learningPlay, 'Learning through play'], [photos.ekatvaDriving, 'EKATVA driving skill development'],
    [photos.kappinessGarden, 'The garden at Kappiness'], [photos.campus, 'Youth gathering on campus'],
    [photos.hivDay, 'HIV/AIDS awareness day'], [photos.ekatvaBeautician, 'Beautician skill development'],
    [photos.mindfulness, 'A mindfulness session'],
  ],
]
const SAG = 34 // px the line dips at its middle
const TILT = [-3, 2, -1.5, 2.5, -2, 1.5, -2.5]

function Line({ list, r }) {
  const n = list.length
  return (
    <div className="cl-scroller relative -mx-5 overflow-hidden sm:-mx-8 lg:mx-0 lg:overflow-visible">
    <div className={`cl-track relative h-[calc(27vw*1.25+84px)] w-[230vw] px-[4vw] sm:h-[calc(19vw*1.25+90px)] sm:w-[165vw] lg:h-[clamp(176px,26svh,232px)] lg:w-auto lg:px-0 ${r ? 'cl-rev' : ''}`}>
      <svg aria-hidden="true" className="absolute inset-x-0 top-0 h-[60px] w-full overflow-visible" viewBox="0 0 1000 60" preserveAspectRatio="none">
        <path className="cl-line" d={`M -10 6 Q 500 ${6 + SAG * 2} 1010 6`} fill="none" stroke="rgba(247,245,239,.45)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      </svg>
      <ul className="absolute inset-0">
        {list.map(([p, cap], i) => {
          const t = (i + 0.5 + (r ? 0.35 : 0)) / (n + (r ? 0.35 : 0))
          const y = 6 + SAG * 4 * t * (1 - t) // follows the curve of the line
          return (
            <li key={cap} className="absolute -translate-x-1/2"
              style={{ left: `${(i + 0.5) / n * 100}%`, top: `${y - 6}px` }}>
              <div className="cl-wind origin-top">
              <figure tabIndex={0} className="cl-print group relative block w-[27vw] sm:w-[19vw] lg:w-[clamp(80px,8.6vw,140px)] origin-top outline-none" style={{ '--tilt': `${TILT[(i + r * 3) % TILT.length]}deg`, rotate: 'var(--tilt)' }}>
                <span aria-hidden="true" className="absolute left-1/2 top-[-6px] z-10 h-4 w-2 -translate-x-1/2 rounded-[2px] bg-[#C9A86A] shadow-[0_1px_2px_rgba(0,0,0,.4)]" />
                <span className="block bg-[#F7F5EF] p-1.5 pb-2 shadow-[0_14px_24px_-12px_rgba(0,0,0,.6)] transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-rotate-[var(--tilt)] group-hover:scale-[1.12] group-focus-visible:scale-[1.12] group-focus-visible:ring-2 group-focus-visible:ring-[#E9D47E]">
                  <span className="block aspect-[4/5] overflow-hidden bg-[#0f2a22]">
                    <img src={(p.srcSet ? p.src.replace('.webp', '-sm.webp') : p.src)} alt={p.alt} loading="lazy" decoding="async" className="cl-img h-full w-full object-cover" />
                  </span>
                  <figcaption className="mt-1.5 line-clamp-1 font-serif text-[11px] italic leading-tight text-[#183D31]/80 sm:text-[12px]">{cap}</figcaption>
                </span>
              </figure>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
    </div>
  )
}

export default function PhotoRiver({ title = ['Kerala,', 'in motion.'], kicker = 'Moments from the year', className = '' }) {
  const ref = useRef(null)
  useGsap(ref, () => {
    const prints = gsap.utils.toArray('.cl-print', ref.current)
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true } })
    tl.from('.pr-word', { yPercent: 110, duration: 1.1, stagger: 0.1, ease: 'expo.out' })
      .from('.cl-line', { drawSVG: '0%', duration: 1.2, stagger: 0.2, ease: 'power2.inOut' }, 0.1)
      // each print drops onto the line and swings to rest
      .from(prints, { y: -90, autoAlpha: 0, rotate: (i) => (i % 2 ? 24 : -24), duration: 1.6, ease: 'elastic.out(0.8,0.45)', stagger: { each: 0.06, from: 'random' } }, 0.5)
      // and develops from a pale blank into the photograph
      .from('.cl-img', { filter: 'brightness(2.2) sepia(.6) blur(3px)', duration: 1.8, ease: 'power2.out', stagger: { each: 0.06, from: 'random' } }, 0.7)

    // phones and tablets: each line is wider than the screen and slides past as the page scrolls,
    // the two lines in opposite directions, so every print comes by
    if (!window.matchMedia('(min-width:1024px)').matches) {
      gsap.utils.toArray('.cl-track', ref.current).forEach((track) => {
        const far = () => -(track.offsetWidth - track.parentElement.clientWidth)
        const rev = track.classList.contains('cl-rev')
        gsap.fromTo(track, { x: () => (rev ? far() : 0) }, { x: () => (rev ? 0 : far()), ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } })
      })
    }

    // scrolling makes the prints sway, then they settle back
    const sway = prints.map((el) => gsap.quickTo(el, 'rotate', { duration: 0.5, ease: 'power3.out' }))
    let settle
    ScrollTrigger.create({
      trigger: ref.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        if (tl.isActive()) return
        const v = gsap.utils.clamp(-9, 9, self.getVelocity() / 260)
        sway.forEach((s, i) => s(v * (0.6 + (i % 3) * 0.2)))
        clearTimeout(settle)
        settle = setTimeout(() => prints.forEach((el) => gsap.to(el, { rotate: 0, duration: 1.6, ease: 'sine.inOut' })), 120)
      },
    })

    // wind: every few seconds a breeze crosses the lines from the left. Each print lifts and turns a
    // little on its peg as the gust reaches it, then eases back. Small angles, no bounce.
    const winds = gsap.utils.toArray('.cl-wind', ref.current)
    gsap.set(winds, { transformPerspective: 700 })
    let visible = false, next
    const gust = () => {
      if (visible && !tl.isActive()) {
        const strength = gsap.utils.random(0.7, 1.15)
        const w = ref.current.offsetWidth || 1
        winds.forEach((el) => {
          if (!el.offsetParent) return
          const x = el.getBoundingClientRect().left / w // 0 at the left edge, 1 at the right
          const a = strength * gsap.utils.random(2.2, 3.6)
          gsap.timeline({ delay: x * 1.4 })
            .to(el, { rotate: a, rotationY: a * 5, y: -2, duration: 0.9, ease: 'sine.out' })
            .to(el, { rotate: -a * 0.4, rotationY: -a * 1.5, y: 0, duration: 1.2, ease: 'sine.inOut' })
            .to(el, { rotate: 0, rotationY: 0, duration: 1.8, ease: 'sine.inOut' })
        })
      }
      next = gsap.delayedCall(gsap.utils.random(4.5, 7.5), gust)
    }
    ScrollTrigger.create({ trigger: ref.current, start: 'top 80%', end: 'bottom 20%', onToggle: (self) => { visible = self.isActive } })
    next = gsap.delayedCall(3.2, gust)
    return () => { clearTimeout(settle); next && next.kill() }
  })
  return (
    <section ref={ref} aria-label={title.join(' ')} className={`g-ink relative overflow-hidden py-14 sm:py-16 ${className}`}>
      <div className="frame flex flex-wrap items-end justify-between gap-4">
        <h2 className="display fs-h2 leading-[0.9] text-heading">
          <span className="block overflow-hidden"><span className="pr-word block">{title[0]}</span></span>
          <span className="block overflow-hidden pb-[0.1em]"><span className="pr-word accent block">{title[1]}</span></span>
        </h2>
        <p className="max-w-[22rem] text-[15px] leading-relaxed text-fg/75">{kicker}, from each of NADI’s five projects. Hover or tap a print.</p>
      </div>
      <div className="frame mt-8 grid gap-6 sm:mt-10">
        {LINES.map((list, r) => <Line key={r} list={list} r={r} />)}
      </div>
    </section>
  )
}
