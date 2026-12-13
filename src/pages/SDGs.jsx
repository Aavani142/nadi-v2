import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SDGS, VERIFIED, SDG_CONTRIBUTION } from '../data/sdg.js'
import { PROJECTS } from '../data/projects.js'
import { gsap, useGsap } from '../lib/gsap.js'
import SDGExperience from '../components/sdg/SDGExperience.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'

/**
 * The global goals page, in three movements:
 *  1. Opening (one screen): the claim, beside all 17 official goal tiles. NADI's goals are shown in full
 *     colour; the rest stay pale until pointed at.
 *  2. By initiative: each of the five projects with the goals it is documented against, and what it
 *     does towards each.
 *  3. The wheel, to explore any of the 17.
 * Content: mappings from the pamphlet and Annual Report 2025–2026 (data/sdg.js).
 */

const OURS = new Set(VERIFIED.map((i) => SDGS[i].n))

function Mosaic() {
  return (
    <ul className="sg-mosaic grid grid-cols-6 gap-1.5 sm:gap-2" aria-label="The 17 Sustainable Development Goals">
      {SDGS.map((g) => {
        const ours = OURS.has(g.n)
        return (
          <li key={g.n} className="sg-tile group relative aspect-square" data-ours={ours || undefined}>
            <img src={g.icon} alt={`Goal ${g.n}: ${g.name}`} loading="eager"
              className={`h-full w-full rounded-[6px] transition-[filter,opacity,transform] duration-500 ${ours ? 'shadow-[0_10px_20px_-12px_rgba(0,0,0,.5)] group-hover:-translate-y-1' : 'opacity-25 grayscale group-hover:opacity-100 group-hover:grayscale-0'}`} />
            {ours && <span aria-hidden="true" className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#F7F5EF] bg-[#006EB5]" />}
          </li>
        )
      })}
      {/* the eighteenth square: NADI's count */}
      <li className="sg-tile grid aspect-square place-items-center rounded-[6px] bg-[#006EB5] p-2 text-center text-white">
        <span><span className="block font-display text-[clamp(1.8rem,3.4vw,3rem)] leading-none">{OURS.size}</span><span className="mt-1 block text-[clamp(8px,0.8vw,11px)] font-bold uppercase leading-tight tracking-[0.08em]">NADI goals</span></span>
      </li>
    </ul>
  )
}

function ByInitiative() {
  return (
    <section aria-labelledby="sg-by" className="bg-[#F7F5EF] py-[clamp(56px,9svh,96px)]">
      <div className="frame">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <h2 id="sg-by" className="scroll-mt-28 display fs-h2 leading-[0.95] text-heading lg:col-span-7">Five initiatives, <span className="accent text-[#006EB5]">one map of goals.</span></h2>
          <p className="max-w-[44ch] text-[15.5px] leading-[1.6] text-fg/75 lg:col-span-5">Each project, and the goals it is documented as contributing to in NADI’s pamphlet and Annual Report. Point at a goal to read what the project does towards it.</p>
        </div>

        <ol className="mt-10 border-b border-heading/15">
          {PROJECTS.map((p) => {
            const goals = SDGS.filter((g) => g.initiatives.includes(p.key))
            const say = SDG_CONTRIBUTION[p.key] || {}
            return (
              <li key={p.slug} className="sg-row grid gap-5 border-t border-heading/15 py-6 lg:grid-cols-12 lg:items-center lg:gap-8">
                <Link to={`/work/${p.slug}`} className="group flex items-center gap-4 lg:col-span-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white ring-1 ring-heading/10"><img src={p.logo} alt="" className="h-9 w-9 object-contain" /></span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 font-display text-[1.6rem] leading-none text-heading">{p.name}<ArrowUpRight size={18} className="opacity-40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" /></span>
                    <span className="mt-1 block text-[13.5px] font-semibold text-fg/60">{p.focus}</span>
                  </span>
                </Link>
                <ul className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] lg:col-span-8 lg:flex-wrap lg:overflow-visible">
                  {goals.map((g) => (
                    <li key={g.n} className="group relative w-[clamp(132px,15vw,200px)] shrink-0">
                      <div className="flex items-start gap-3 rounded-[10px] bg-white p-2 pr-3 shadow-[0_8px_20px_-14px_rgba(0,0,0,.35)] ring-1 ring-heading/5 transition-transform duration-300 group-hover:-translate-y-1">
                        <img src={g.icon} alt="" className="h-14 w-14 shrink-0 rounded-[6px]" />
                        <span className="pt-0.5 text-[12.5px] font-bold leading-snug text-heading">{g.name}</span>
                      </div>
                      {say[g.n] && (
                        <p role="tooltip" className="pointer-events-none absolute left-0 top-full z-20 mt-2 w-[min(280px,80vw)] rounded-[8px] p-3 text-[13px] leading-snug text-white opacity-0 shadow-xl transition-opacity duration-300 group-hover:opacity-100" style={{ background: g.color }}>{say[g.n]}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default function SDGs() {
  const ref = useRef(null)
  useGsap(ref, () => {
    gsap.timeline({ delay: 0.15, defaults: { ease: 'expo.out' } })
      .from('.sg-in', { y: 28, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0)
      .from('.sg-tile', { scale: 0.6, autoAlpha: 0, duration: 0.7, stagger: { each: 0.035, from: 'random' } }, 0.2)
      .from('.sg-tile[data-ours]', { y: -14, duration: 0.6, stagger: 0.06, ease: 'back.out(2.4)' }, 1.1)
    gsap.from('.sg-row', { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '#sg-by', start: 'top 80%', once: true } })
  })

  return (
    <main id="main" ref={ref}>
      <SeamDefs />
      {/* opening: one screen */}
      <section aria-labelledby="sg-title" className="g-ivory relative overflow-hidden lg:min-h-[100svh]">
        {/* the 17 official colours as a thin band at the top */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1.5">{SDGS.map((g) => <span key={g.n} className="flex-1" style={{ background: g.color }} />)}</div>
        <div className="frame grid items-center gap-10 pb-14 pt-[clamp(108px,15svh,150px)] lg:min-h-[100svh] lg:grid-cols-12 lg:gap-12 lg:pb-10">
          <div className="lg:col-span-5">
            <p className="sg-in eyebrow text-accent">The global goals</p>
            <h1 id="sg-title" className="sg-in display mt-4 text-[clamp(2.6rem,5vw,4.8rem)] leading-[0.95] text-heading">
              Local work, <span className="accent text-[#006EB5]">global goals.</span>
            </h1>
            <p className="sg-in mt-6 max-w-[44ch] text-[16px] leading-[1.65] text-fg/75">
              NADI’s five initiatives contribute to {OURS.size} of the 17 United Nations Sustainable Development Goals, from good health and quality education to gender equality and reduced inequalities.
            </p>
            <div className="sg-in mt-8 flex flex-wrap gap-3">
              <a href="#sg-by" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#006EB5] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#004A80]">See them by initiative</a>
              <a href="#sdgs" className="inline-flex min-h-[48px] items-center rounded-full border border-heading/25 px-6 text-[15px] font-bold text-heading transition-colors hover:bg-heading hover:text-white">Explore all 17</a>
            </div>
            <p className="sg-in mt-8 flex items-center gap-2 text-[12.5px] text-fg/55"><span className="h-2.5 w-2.5 rounded-full bg-[#006EB5]" aria-hidden="true" />Marked goals: documented in NADI’s pamphlet and Annual Report 2025–2026.</p>
          </div>
          <div className="lg:col-span-7"><Mosaic /></div>
        </div>
      </section>

      <PaperSeam to="#F7F5EF" seed={9} />
      <ByInitiative />
      <SDGExperience n="03" />
    </main>
  )
}
