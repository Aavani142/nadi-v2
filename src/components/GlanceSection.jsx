import { org, impact } from '../data/nadi.js'
import { PROJECTS } from '../data/projects.js'
import { CountUp, Reveal } from '../lib/Motion.jsx'

/**
 * NADI AT A GLANCE — right after Vision, Mission and Commitment: who NADI is, in its own words, beside
 * the figures from its organisation profile and the facts of its standing (certification, registration,
 * affiliation). Every value comes from data/nadi.js; nothing here is new or rounded differently.
 */
const fact = (k) => org.facts.find((f) => f.k === k)?.v
const districts = (fact('Operational districts') || '').split('·').map((d) => d.trim()).filter(Boolean)

const FIGURES = [
  ...impact.profile.items.map((i) => ({ v: i.v, s: i.s, l: i.l })),
  { v: PROJECTS.length, s: '', l: 'Initiatives' },
  { v: districts.length, s: '', l: 'Operational districts', note: districts.join(' · ') },
]

const STANDING = [
  fact('Certification'),
  fact('Tax status'),
  'Affiliated with the Ministry of Youth Affairs and Sports',
  `Est. ${fact('Established')}`,
  `Reg. No. ${(fact('Registration') || '').split('Reg. No.')[1]?.trim()}`,
  `NGO Darpan ${fact('NGO Darpan')}`,
].filter(Boolean)

export default function GlanceSection() {
  return (
    <section id="glance" aria-labelledby="glance-title" className="g-ivory relative pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
      <div className="frame">
        <div className="grid gap-12 border-t border-heading/15 pt-10 lg:grid-cols-12 lg:gap-10 lg:pt-14">
          <div className="lg:col-span-5">
            <h2 id="glance-title" className="eyebrow flex items-center gap-3 !font-bold text-accent [font-family:'Manrope_Variable',Manrope,sans-serif]"><span aria-hidden="true" className="h-px w-[22px] bg-current opacity-70" />NADI at a glance</h2>
            <p className="hd mt-6 text-[clamp(1.6rem,2.4vw,2.25rem)] leading-[1.18] text-heading">
              {org.whoWeAre}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-x-8 self-end sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
            {FIGURES.map((f, k) => (
              <Reveal key={f.l} delay={k * 0.05} className="flex flex-col border-t border-heading/15 py-6">
                <dt className="order-2 mt-3 text-[13.5px] font-semibold text-fg/80">{f.l}</dt>
                <dd className="hd order-1 text-[clamp(2.8rem,4.6vw,4.4rem)] leading-[0.9] tabular-nums text-heading"><CountUp to={f.v} suffix={f.s} duration={1.8} /></dd>
                {f.note && <p className="order-3 mt-1 text-[12.5px] leading-snug text-fg/55">{f.note}</p>}
              </Reveal>
            ))}
          </dl>
        </div>

        <ul aria-label="Registration and certification" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-heading/15 pt-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-fg/60 lg:mt-14">
          {STANDING.map((s) => <li key={s} className="flex items-center gap-6 [&:not(:last-child)]:after:h-3 [&:not(:last-child)]:after:w-px [&:not(:last-child)]:after:bg-heading/20 [&:not(:last-child)]:after:content-['']">{s}</li>)}
        </ul>
      </div>
    </section>
  )
}
