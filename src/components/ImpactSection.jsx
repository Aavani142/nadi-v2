import { impact, photos } from '../data/nadi.js'
import { CountUp, ImageReveal, Reveal } from '../lib/Motion.jsx'
import { Img } from './ui.jsx'
import PaperSeam from './PaperSeam.jsx'
import { Folio } from './thread/ThreadHead.jsx'

/**
 * Impact, told in sentences rather than a grid of numbers: each figure sits in the line that says who
 * did what, set as a heavy block of type on signal yellow. Two sentences for the report's two contexts
 * (organisation profile; Youth for Action at a glance), never summed or mixed. Every number and its
 * wording come from the Annual Report 2025–2026 (see impact in data/nadi.js).
 */
function N({ s }) {
  return (
    <span className="display mx-[0.06em] inline-block bg-[#E9D47E] px-[0.14em] align-baseline text-[1.32em] leading-[0.96] text-[#183D31]">
      <CountUp to={s.v} suffix={s.s} duration={2} />
    </span>
  )
}

const find = (items, re) => items.find((i) => re.test(i.l))

export default function ImpactSection() {
  const P = impact.profile.items
  const Y = impact.yfa.items
  const [ben, vol, staff] = [find(P, /benef/i), find(P, /volunt/i), find(P, /staff/i)]
  const [youth, hours, visits, campaigns, programmes, issues] = [/youth (&|and) vol/i, /hours/i, /visits/i, /campaign/i, /programmes/i, /issues/i].map((re) => find(Y, re))

  return (
    <section id="impact" aria-label="Impact" className="g-saffron relative overflow-hidden pt-24 sm:pt-32 lg:pt-40">
      <div className="frame pb-20 lg:pb-28">
        <Folio label={impact.profile.context} />
        <Reveal as="p" className="mt-8 max-w-[22ch] text-[clamp(1.5rem,3.4vw,2.6rem)] font-bold leading-[1.2] tracking-[-0.02em] text-heading [font-variation-settings:'wdth'_88]">
          NADI has reached <N s={ben} /> beneficiaries, with <N s={vol} /> active volunteers and a staff of <N s={staff} />.
        </Reveal>
      </div>

      <PaperSeam to="#183D31" seed={19} />
      {/* Youth for Action: the volunteers' photograph holds one side; the figures are set as a ledger on the other */}
      <div className="g-ink relative">
        <div className="frame grid items-center gap-12 pb-20 pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20">
          {/* two small prints, pinned slightly askew — never a screen-filling photograph */}
          <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
            <div className="relative aspect-[5/4.4]">
              <ImageReveal className="paper-edge absolute left-0 top-0 aspect-[4/3] w-[78%] rotate-[-2.5deg]">
                <div className="paper-edge h-full w-full overflow-hidden"><Img photo={photos.volunteersMural} sizes="(min-width:1024px) 30vw, 80vw" /></div>
              </ImageReveal>
              <ImageReveal className="paper-edge absolute bottom-0 right-0 aspect-[4/3] w-[56%] rotate-[3deg]">
                <div className="paper-edge h-full w-full overflow-hidden"><Img photo={photos.campus} sizes="(min-width:1024px) 22vw, 56vw" /></div>
              </ImageReveal>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Folio label={impact.yfa.context} className="!text-[#E9D47E]" />
            <Reveal as="p" className="mt-6 text-white">
              <span className="display block text-[clamp(3rem,5.6vw,4.8rem)] leading-[0.9] text-[#E9D47E]"><CountUp to={youth.v} suffix={youth.s} duration={2} /></span>
              <span className="mt-2 block text-[clamp(1.1rem,1.5vw,1.35rem)] font-extrabold leading-tight">youth and volunteers engaged</span>
            </Reveal>
            <dl className="mt-8 border-t border-white/25">
              {[hours, visits, campaigns, programmes, issues].map((x, k) => (
                <Reveal key={x.l} delay={k * 0.05} className="flex items-baseline justify-between gap-6 border-b border-white/25 py-3">
                  <dt className="max-w-[30ch] text-[15px] leading-snug text-white/85">{x.l}</dt>
                  <dd className="display shrink-0 text-[clamp(1.5rem,2.1vw,1.9rem)] leading-none tabular-nums text-white"><CountUp to={x.v} suffix={x.s} duration={1.6} /></dd>
                </Reveal>
              ))}
            </dl>
            <p className="mt-6 max-w-md text-[13px] leading-relaxed text-white/70">
              {impact.yfa.note}. Kappiness and EKATVA figures appear with each initiative. Source: NADI Foundation Annual Report 2025–2026.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
