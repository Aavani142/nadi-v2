import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { org } from '../../data/nadi.js'
import { PROJECTS } from '../../data/projects.js'
import { useRevealed } from '../../lib/intro.js'
import { gsap, useGsap } from '../../lib/gsap.js'
import { Img, PillLink } from '../ui.jsx'
import ProjectLineArt from '../motion/ProjectLineArt.jsx'

/**
 * Landing: NADI means river. The headline sits over a single ink line (the river) that flows across
 * the screen and, as it goes, draws each of the five initiatives in turn, the same drawings that open
 * their own pages, so the five read as one river of lives. When the drawing is done a small current
 * keeps travelling along it. Hovering a drawing lifts it and lays a photograph from that project above
 * it; each one opens its project.
 *
 * Phones: the five sit in a strip that swipes sideways. Reduced motion: everything is shown, still.
 */

// each drawing starts while the one before is still finishing, so the river keeps moving
const STARTS = [0.5, 1.7, 2.9, 4.1, 5.3]

export default function RiverHero() {
  const ref = useRef(null)
  const show = useRevealed()

  useGsap(ref, () => {
    gsap.set('.rh-in', { y: 26, autoAlpha: 0 })
    gsap.set('.rh-word', { yPercent: 110 })
    gsap.set('.rh-wave', { drawSVG: '0%' })
    gsap.set('.rh-label', { y: 12, autoAlpha: 0 })
    gsap.set('.rh-current', { autoAlpha: 0 })
  })
  useGsap(ref, () => {
    if (!show) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.to('.rh-word', { yPercent: 0, duration: 1.1, stagger: 0.07 }, 0)
      .to('.rh-wave', { drawSVG: '100%', duration: 1.2, ease: 'power2.inOut' }, 0.5)
      .to('.rh-in', { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08 }, 0.35)
    // each label arrives as its drawing begins
    gsap.utils.toArray('.rh-label').forEach((el, k) => {
      gsap.to(el, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out', delay: STARTS[k] + 0.6 })
    })
    // then the current: a small light that keeps travelling along the river
    gsap.to('.rh-current', { autoAlpha: 1, duration: 0.6, delay: STARTS[4] + 2.4 })
    gsap.fromTo('.rh-current', { left: '-2%' }, { left: '101%', duration: 9, ease: 'none', repeat: -1, delay: STARTS[4] + 2.4 })
  }, [show])

  const words = ['A', 'river', 'of', 'change,', 'shaped', 'by', 'young', 'people.']

  return (
    <section id="top" ref={ref} aria-labelledby="rh-title" className="g-ivory relative overflow-hidden">
      <div className="frame pt-[clamp(104px,14svh,140px)]">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 xl:col-span-9">
            <p className="rh-in eyebrow text-accent">NADI Foundation · Kerala</p>
            <h1 id="rh-title" className="display mt-4 text-[clamp(2.6rem,5.4vw,5.4rem)] leading-[1] text-heading">
              {words.map((w, k) => (
                <span key={k}>
                <span className="relative inline-block overflow-hidden pb-[0.1em] align-bottom">
                  <span className={`rh-word inline-block ${w === 'river' ? 'font-serif italic text-[#164B72]' : ''}`}>{w}</span>
                  {/* the word "river" gets its own flowing line underneath */}
                  {w === 'river' && (
                    <svg aria-hidden="true" viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[0.02em] h-[0.22em] w-full overflow-visible">
                      <path className="rh-wave" d="M2 12 C 30 2, 50 2, 72 11 S 118 20, 140 10 S 182 2, 198 9" fill="none" stroke="#E99A91" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                    </svg>
                  )}
                </span>
                {k < words.length - 1 && ' '}
                </span>
              ))}
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-3 xl:col-span-3">
            <p className="rh-in max-w-[42ch] text-[16px] leading-[1.6] text-fg/80">{org.intro}</p>
            <div className="rh-in mt-6 flex flex-wrap gap-3">
              <PillLink to="/work" variant="blue">See our work</PillLink>
              <PillLink to="/donate" variant="ghost-ink">Support NADI</PillLink>
            </div>
          </div>
        </div>
      </div>

      {/* the river: five drawings joined end to end by one ink line */}
      <div className="relative mt-[clamp(20px,4svh,44px)] pb-[clamp(28px,4svh,48px)]">
        <ul className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:overflow-visible [&::-webkit-scrollbar]:hidden" aria-label="Our five initiatives">
          {PROJECTS.map((p, k) => (
            <li key={p.slug} className="w-[78vw] shrink-0 snap-center sm:w-[44vw] lg:w-1/5">
              <Link to={`/work/${p.slug}`} className="group relative block focus-visible:outline-none" aria-label={`${p.name}: ${p.focus}`}>
                {/* a photograph from the project, laid down above its drawing on hover */}
                <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 z-10 hidden w-[34%] -translate-x-1/2 -translate-y-[78%] rotate-[-4deg] opacity-0 transition-all duration-500 group-hover:-translate-y-[92%] group-hover:rotate-[-2deg] group-hover:opacity-100 lg:block">
                  <span className="block drop-shadow-[0_12px_16px_rgba(0,0,0,.2)]">
                    <span className="paper-edge block bg-[#FBFAF6] p-[6%]">
                      <span className="paper-edge block aspect-[4/5] overflow-hidden"><Img photo={p.photos[0][0]} sizes="140px" /></span>
                    </span>
                  </span>
                </span>
                <span className="block transition-transform duration-500 group-hover:-translate-y-2">
                  {show && (
                    <ProjectLineArt slug={p.slug} color="#212D34" paper="#F7F5EF" delay={STARTS[k]} nib={false} className="block aspect-[620/290] h-auto w-full" />
                  )}
                  {!show && <span className="block aspect-[620/290] w-full" />}
                </span>
                <span className="rh-label flex items-start gap-3 px-[clamp(12px,1.6vw,24px)] pt-3">
                  <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full" style={{ background: p.dark ? p.ground : p.accent }} />
                  <span>
                    <span className="flex items-center gap-1 text-[15px] font-bold text-heading">
                      {p.name}
                      <ArrowUpRight size={15} className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                    </span>
                    <span className="mt-0.5 block font-serif text-[14px] italic leading-snug text-fg/65">{p.focus}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {/* the current that keeps travelling along the river once it is drawn (wide screens, where the river is whole) */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 hidden lg:block" style={{ top: 'calc((100vw / 5) * (271 / 620))' }}>
          <span className="rh-current absolute -translate-x-1/2 -translate-y-1/2">
            <span className="block h-2.5 w-2.5 rounded-full bg-[#164B72] shadow-[0_0_0_6px_rgba(22,75,114,.12),0_0_18px_4px_rgba(233,154,145,.55)]" />
          </span>
        </span>
      </div>
    </section>
  )
}
