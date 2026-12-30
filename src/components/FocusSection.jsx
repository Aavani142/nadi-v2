import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { focusAreas, initiatives, photos } from '../data/nadi.js'
import { gsap, useGsap, reducedMotion } from '../lib/gsap.js'
import { projectPath } from '../data/projects.js'
import { Img } from './ui.jsx'

/**
 * What NADI works on, as three large editorial rows on Nadi blue. Behind them, a field of fine
 * flowing lines drifts slowly, after the river the foundation is named for. Opening a row (pointer,
 * keyboard or touch) runs a coloured band under its title and slides open the work, its keywords,
 * three small prints and the projects that carry it. Phones show every row open.
 */
const LOOK = {
  'mental-health': { tone: '#E99A91', photos: [photos.kappinessRoom, photos.navCaregivers, photos.mindfulness] },
  education: { tone: '#E9D47E', photos: [photos.prabodhiniGroup, photos.prabodhiniClass, photos.learningPlay] },
  community: { tone: '#A8D8D0', photos: [photos.campus, photos.ekatvaBeautician, photos.sandSculpture] },
}

// the river field: gentle sine lines, drawn twice as wide as the screen so they can drift and loop
const LINES = Array.from({ length: 16 }, (_, i) => {
  const y = 30 + i * 38, amp = 10 + (i % 5) * 4, len = 2400, step = 40
  let d = `M0 ${y}`
  for (let x = step; x <= len; x += step) d += ` L${x} ${(y + Math.sin((x / 1200) * Math.PI * 4 + i * 0.7) * amp).toFixed(1)}`
  return d
})

function Row({ area, open, onOpen }) {
  const look = LOOK[area.id]
  return (
    <li className="fa-row border-t border-[#F7F5EF]/15 last:border-b">
      <button type="button" onClick={onOpen} onFocus={onOpen} aria-expanded={open} aria-controls={`fa-${area.id}`}
        className="group relative grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-x-5 py-5 text-left sm:gap-x-8 lg:py-5">
        <span className="font-serif text-[15px] italic tabular-nums" style={{ color: look.tone }}>{area.n}</span>
        <span className="display text-[clamp(1.9rem,3.8vw,3.4rem)] leading-[0.95] text-[#F7F5EF] transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover:translate-x-2">
          {area.title}{area.sub && <span className="ml-3 align-middle font-serif text-[0.32em] italic text-[#F7F5EF]/60">{area.sub}</span>}
        </span>
        <span className="hidden text-right text-[13px] font-semibold text-[#F7F5EF]/60 sm:block">{area.initiatives.length} {area.initiatives.length === 1 ? 'project' : 'projects'}</span>
        <span aria-hidden="true" className={`absolute bottom-0 left-0 h-[3px] w-full origin-left transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)] ${open ? 'scale-x-100' : 'scale-x-0'}`} style={{ background: look.tone }} />
      </button>

      <div id={`fa-${area.id}`} className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.65,0,.35,1)] max-lg:grid-rows-[1fr] ${open ? 'lg:grid-rows-[1fr]' : 'lg:grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-8 pb-8 pt-5 lg:grid-cols-12 lg:gap-10 lg:pb-6">
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-[16px] leading-[1.65] text-[#F7F5EF]/85">{area.text}</p>
              <p className="mt-4 font-serif text-[16px] italic" style={{ color: look.tone }}>{area.keywords.join(', ')}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Projects working on ${area.title}`}>
                {area.initiatives.map((key) => (
                  <li key={key}>
                    <Link to={projectPath(key)}
                      className="group/l inline-flex min-h-[42px] items-center gap-2 border border-[#F7F5EF]/25 py-1.5 pl-4 pr-3 text-[14px] font-bold text-[#F7F5EF] transition-colors hover:border-transparent hover:bg-[var(--t)] hover:text-[#183D31] focus-visible:bg-[var(--t)] focus-visible:text-[#183D31]"
                      style={{ '--t': look.tone }}>
                      {initiatives[key].name}
                      <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="grid grid-cols-3 gap-3 lg:col-span-6 lg:col-start-7" aria-hidden="true">
              {look.photos.map((p) => (
                <li key={p.src} className="fa-print">
                  <div className="aspect-[4/5] overflow-hidden rounded-[4px] lg:aspect-[16/10]"><Img photo={p} sizes="(min-width:1024px) 14vw, 30vw" className="transition-transform duration-[1.2s] ease-out hover:scale-105" /></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function FocusSection() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)

  useGsap(ref, () => {
    gsap.from('.focus-line', { yPercent: 110, duration: 1.3, stagger: 0.1, scrollTrigger: { trigger: '.focus-head', start: 'top 80%', once: true } })
    gsap.from('.fa-row', { y: 40, autoAlpha: 0, duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.fa-list', start: 'top 85%', once: true } })
    // the river field drifts; each line at its own pace
    gsap.utils.toArray('.fa-river path', ref.current).forEach((p, i) => {
      gsap.fromTo(p, { x: 0 }, { x: -1200, duration: 60 + (i % 4) * 14, ease: 'none', repeat: -1 })
    })
  })
  // the opened row's prints rise in, one after another (wide screens, where rows open and close)
  useGsap(ref, () => {
    if (reducedMotion() || !window.matchMedia('(min-width:1024px)').matches) return
    const prints = ref.current.querySelectorAll('.fa-row')[active]?.querySelectorAll('.fa-print')
    if (prints?.length) gsap.from(prints, { yPercent: 25, autoAlpha: 0, duration: 0.9, stagger: 0.08, delay: 0.2, ease: 'expo.out' })
  }, [active])

  return (
    <section id="focus" ref={ref} aria-labelledby="focus-title" className="relative isolate overflow-hidden bg-[#164B72] py-[clamp(56px,5.5vw,80px)] text-[#F7F5EF]">
      {/* background: the river field, with soft light pooled in two corners */}
      <svg aria-hidden="true" className="fa-river pointer-events-none absolute inset-y-0 left-0 -z-10 h-full w-[200%]" viewBox="0 0 2400 640" preserveAspectRatio="none">
        {LINES.map((d, i) => <path key={i} d={d} fill="none" stroke="#A8D8D0" strokeOpacity={0.07 + (i % 3) * 0.03} strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[30%] -z-10 h-[70%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(168,216,208,.18),transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[25%] -left-[10%] -z-10 h-[60%] w-[45%] rounded-full bg-[radial-gradient(closest-side,rgba(233,154,145,.12),transparent)]" />

      <div className="frame">
        <div className="focus-head grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="folio-label flex items-center gap-2.5 font-serif text-[17px] italic text-[#E9D47E]"><span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-[#E9D47E]" />What we work on</p>
            <h2 id="focus-title" className="display mt-4 text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.95]">
              <span className="block overflow-hidden pb-[0.05em]"><span className="focus-line block">Three areas,</span></span>
              <span className="block overflow-hidden pb-[0.08em]"><span className="focus-line accent block text-[#E9D47E]">five projects.</span></span>
            </h2>
          </div>
          <p className="max-w-[36ch] text-[15.5px] leading-[1.6] text-[#F7F5EF]/75 lg:col-span-4">Mental health, education and community development. Open an area to see the work and the projects that carry it.</p>
        </div>

        <ol className="fa-list mt-7 lg:mt-8">
          {focusAreas.map((a, i) => <Row key={a.id} area={a} open={active === i} onOpen={() => setActive(i)} />)}
        </ol>
      </div>
    </section>
  )
}
