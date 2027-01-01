import { Link } from 'react-router-dom'
import { useLayoutEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import Locator from './keralamap/Locator.jsx'
import { initiatives as I, photos } from '../data/nadi.js'
import { useMedia } from '../lib/intro.js'
import { scrollToY, scrollToHash } from '../lib/SmoothScroll.jsx'
import { CountUp, ImageReveal } from '../lib/Motion.jsx'
import { Eyebrow, Img, Lines, SdgChips, StepPath, EASE } from './ui.jsx'
import { gsap, useGsap, ScrollTrigger } from '../lib/gsap.js'
import { PROJECTS, projectPath } from '../data/projects.js'
import PaperSeam from './PaperSeam.jsx'
import ThreadHead from './thread/ThreadHead.jsx'

/** initiative data key → page anchor id (#work-<id>) */
export const INITIATIVE_IDS = { kappiness: 'kappiness', prabodhini: 'prabodhini', yfa: 'youth-for-action', ekatva: 'ekatva', navajeevana: 'navajeevana' }

const ORDER = [
  { id: 'kappiness', key: 'kappiness' },
  { id: 'prabodhini', key: 'prabodhini' },
  { id: 'youth-for-action', key: 'yfa' },
  { id: 'ekatva', key: 'ekatva' },
  { id: 'navajeevana', key: 'navajeevana' },
]

// ───────── shared pieces ─────────
function Index({ i, theme, className = '' }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span className="tabular-nums">{String(i + 1).padStart(2, '0')} / 05</span>
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />
      <span className="opacity-80">{theme}</span>
    </p>
  )
}
function Plaque({ src, alt, className = '', imgClass = 'h-12' }) {
  return (
    <div className={`inline-flex w-fit items-center rounded-2xl bg-white px-4 py-3 shadow-[0_10px_30px_-18px_rgba(0,0,0,.5)] ${className}`}>
      <img src={src} alt={alt} loading="lazy" className={`w-auto object-contain ${imgClass}`} />
    </div>
  )
}
/** Photo that reveals when its panel enters view. */
function Shot({ photo, className = '', sizes = '40vw', delay = 0, from = 'bottom' }) {
  return (
    <ImageReveal className={className} delay={delay} from={from}>
      <Img photo={photo} sizes={sizes} className="transition-transform duration-[1.2s] ease-out hover:scale-[1.04]" />
    </ImageReveal>
  )
}
const Title = ({ children, className }) => (
  <Lines as="h3" className={`display leading-[0.88] ${className}`} lines={[children]} />
)

/**
 * Quiet background detail for each initiative panel — a large outlined index numeral, fine contour rings
 * (NADI = river: ripples) and a dot grid, all in the panel's own colour at low strength. Sits behind
 * the content (the panel root is `isolate`, decor is z-[-1]) so it never covers text or photos.
 */
function Decor() {
  // the outlined numerals read as clutter at the new scale — panels are quiet now
  return null
}

// ───────── 01 Kappiness — espresso, caramel, amber ─────────
function Kappiness({ i }) {
  const p = I.kappiness
  return (
    <div className="relative isolate grid h-full gap-10 px-5 py-12 text-[#183D31] sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-10" style={{ background: '#EFEBE0' }}>
      <Decor n="01" color="#164B72" numeral={false} />
      <div className="flex flex-col lg:col-span-5">
        <Index i={i} theme={p.theme} className="text-[#164B72]" />
        <div className="mt-3 flex items-center gap-4">
          <Plaque src={p.logo} alt="Kappiness logo" className="bg-white" imgClass="h-16" />
        </div>
        <Title className="accent mt-4 fs-h3 text-[#164B72]">Kappiness</Title>
        <p className="eyebrow mt-3 text-[#183D31]/65">{p.focus}</p>
        <p className="mt-3 max-w-lg font-serif text-[clamp(1.05rem,1.25vw,1.25rem)] font-light leading-snug">{p.lede}</p>
        <p className="mt-3 mb-1 max-w-lg lg:mb-5 text-[14px] leading-relaxed text-[#183D31]/70">{p.body}</p>
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#183D31]/15 pt-4 sm:grid-cols-4 lg:mt-auto lg:grid-cols-4">
          {p.stats.map((s) => (
            <div key={s.l}>
              <dt className="sr-only">{s.l}</dt>
              <dd className="font-serif text-[2rem] font-light text-[#164B72]"><CountUp to={s.v} suffix={s.s} duration={1.6} /></dd>
              <dd className="mt-1 text-[12px] leading-snug text-[#183D31]/65">{s.l}</dd>
            </div>
          ))}
        </dl>
        <SdgChips size="sm" list={p.sdgs} className="mt-4" />
      </div>

      <div className="relative h-[115vw] max-h-[640px] lg:col-span-7 lg:h-full lg:max-h-none">
        <Shot photo={photos.kappinessGarden} sizes="(min-width:1024px) 30vw, 60vw" className="absolute bottom-0 right-0 top-[4%] w-[60%] rounded-t-full" />
        <Shot photo={photos.kappinessRoom} sizes="(min-width:1024px) 18vw, 40vw" delay={0.15} className="absolute left-[6%] top-0 w-[40%] rounded-[22px] aspect-[4/3]" from="left" />
        <div className="absolute bottom-[6%] left-0 w-[46%] p-2" style={{ background: '#E9D47E' }}>
          <Shot photo={photos.kappinessReading} sizes="(min-width:1024px) 20vw, 45vw" delay={0.3} className="aspect-square" />
        </div>
        <p className="absolute bottom-0 right-0 translate-y-full pt-3 text-[12px] text-[#183D31]/55 lg:translate-y-0 lg:pb-1 lg:pr-[62%] lg:text-right">Kappiness Mental Health Café &amp; Therapeutic Centre</p>
      </div>
    </div>
  )
}

// ───────── 02 Prabodhini — paper, forest, earth ─────────
function Prabodhini({ i }) {
  const p = I.prabodhini
  const polaroids = [
    { photo: photos.prabodhiniClass, r: 0 },
    { photo: photos.prabodhiniGroup2, r: 0 },
    { photo: photos.prabodhiniActivity, r: 0 },
  ]
  return (
    <div className="relative isolate grid h-full bg-[#E9D47E] text-[#183D31] lg:grid-cols-12">
      <Decor n="02" color="#164B72" numeral="right-[-1%] bottom-[-6%]" rings="right-[-20%] top-[-30%]" dots="right-[6%] top-[8%]" />
      <div className="relative h-[80vw] max-h-[560px] lg:col-span-6 lg:h-full lg:max-h-none">
        <Shot photo={photos.learningPlay} sizes="(min-width:1024px) 50vw, 100vw" from="left" className="absolute inset-0 rounded-b-[48px] lg:rounded-b-none lg:rounded-r-[220px]" />
      </div>
      <div className="flex flex-col px-5 py-12 sm:px-10 lg:col-span-6 lg:px-14 lg:py-10">
        <Index i={i} theme={p.theme} className="text-[#164B72]" />
        <div className="mt-4 flex items-center gap-4">
          <Plaque src={p.logo} alt="Prabodhini logo" imgClass="h-[72px]" className="px-2 py-1.5" />
          <Locator id="amboori" label={p.place} />
        </div>
        <Title className="mt-4 fs-h3 text-[#164B72]">Prabodhini</Title>
        <p className="mt-4 max-w-xl font-serif text-[clamp(1.05rem,1.25vw,1.25rem)] font-light leading-snug">{p.lede}</p>
        <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-[#1C2A33]/65">{p.body}</p>
        <div className="mt-8 grid items-end gap-8 sm:grid-cols-[1.15fr_1fr] lg:mt-auto lg:pt-8">
          {/* the learning path rises step by step, the way the programme describes it */}
          <div>
            <p className="text-[12.5px] font-semibold text-[#183D31]/70">How a Prabodhini session builds</p>
            <StepPath steps={p.flow} label="Learning approach" className="mt-2 !max-w-[340px]" />
            <SdgChips size="sm" list={p.sdgs} className="mt-5" />
          </div>
          <div className="relative mx-auto h-[190px] w-full max-w-[300px]">
            {[[photos.prabodhiniClass, 'left-0 top-0 w-[66%] -rotate-3'], [photos.prabodhiniActivity, 'right-0 bottom-0 w-[60%] rotate-2']].map(([ph, c], k) => (
              <motion.figure key={k} className={`absolute bg-paper p-1.5 pb-2 shadow-[0_10px_24px_-12px_rgba(24,61,49,.45)] ${c}`}
                initial={{ y: 24, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 + k * 0.15, ease: EASE }}>
                <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rotate-[-4deg] bg-[#F7F5EF]/70" />
                <div className="aspect-[4/3] overflow-hidden"><Img photo={ph} sizes="200px" /></div>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ───────── 03 Youth for Action — indigo, electric ─────────
function YouthForAction({ i }) {
  const p = I.yfa
  const mosaic = [
    { photo: photos.campus, c: 'col-span-4 row-span-3' },
    { photo: photos.girlChildVolunteers, c: 'col-span-2 row-span-3' },
    { photo: photos.hivDay, c: 'col-span-3 row-span-3' },
    { photo: photos.communityVisit, c: 'col-span-3 row-span-3' },
  ]
  return (
    <div className="relative isolate h-full overflow-hidden bg-[#164B72] text-white">
      <Decor n="03" color="#E9D47E" numeral={false} rings="left-[-18%] bottom-[-30%]" dots="left-[30%] bottom-[6%]" />
      <div className="relative grid h-full gap-10 px-5 py-12 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-10">
        <div className="flex flex-col lg:col-span-5">
          <Index i={i} theme={p.theme} className="text-[#E9D47E]" />
          <Plaque src={p.logo} alt="Youth for Action logo" imgClass="h-16" className="mt-4 px-2 py-1.5" />
          <Title className="mt-4 fs-h3">
            Youth for Action
          </Title>
          <p className="mt-4 max-w-lg font-serif text-[clamp(1.05rem,1.25vw,1.25rem)] font-light leading-snug text-white/90">{p.lede}</p>
          <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-white/60">{p.body}</p>
          <StepPath steps={p.flow} label="Approach" color="#E9D47E" className="mt-5 !max-w-[340px]" />
          <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-auto lg:pt-10">
            <SdgChips size="sm" list={p.sdgs} light />
            <a href="#impact" onClick={(e) => { e.preventDefault(); scrollToHash('#impact') }} className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-[#E9D47E] hover:text-white">
              Youth for Action in numbers <ArrowDownRight size={15} />
            </a>
          </div>
        </div>
        <div className="grid h-[110vw] max-h-[620px] grid-cols-6 grid-rows-6 gap-3 lg:col-span-7 lg:h-full lg:max-h-none">
          {mosaic.map((m, k) => (
            <Shot key={k} photo={m.photo} sizes="(min-width:1024px) 28vw, 60vw" delay={k * 0.1} className={`rounded-[20px] ${m.c}`} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ───────── 04 Ekatva — blush, wine, ink ─────────
function Ekatva({ i }) {
  const p = I.ekatva
  return (
    <div className="relative isolate flex h-full flex-col bg-[#F7F5EF] text-[#183D31]">
      <Decor n="04" color="#164B72" numeral="right-[-1%] bottom-[-8%]" rings="left-[-16%] bottom-[-40%]" dots="right-[30%] bottom-[10%]" />
      <div className="relative h-[52vw] max-h-[420px] shrink-0 lg:h-[38%] lg:max-h-none">
        <Shot photo={photos.ekatvaConvocation} sizes="100vw" from="right" className="absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-5 pb-4 pt-16 sm:px-10 lg:px-12">
          <p className="eyebrow text-white/90">{p.milestone}</p>
        </div>
      </div>
      <div className="grid flex-1 gap-10 px-5 py-10 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-10">
        <div className="lg:col-span-4">
          <Index i={i} theme={p.theme} className="text-[#164B72]" />
          <Title className="mt-5 fs-h3 uppercase">Ekatva</Title>
          <Plaque src={p.logo} alt="EKATVA logo" imgClass="h-[72px]" className="mt-5" />
        </div>
        <div className="lg:col-span-4">
          <p className="font-serif text-[clamp(1.05rem,1.25vw,1.25rem)] font-light leading-snug">{p.lede}</p>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[#183D31]/65">{p.body}</p>
          <SdgChips size="sm" list={p.sdgs} className="mt-5" />
        </div>
        <dl className="grid grid-cols-2 content-start gap-x-6 gap-y-6 lg:col-span-4">
          {p.stats.map((s) => (
            <div key={s.l} className="border-t border-[#164B72]/25 pt-3">
              <dt className="sr-only">{s.l}</dt>
              <dd className="font-serif text-[clamp(2.4rem,3.6vw,3.4rem)] font-light leading-none text-[#164B72]"><CountUp to={s.v} suffix={s.s} duration={1.4} /></dd>
              <dd className="mt-2 text-[12.5px] leading-snug text-[#183D31]/65">{s.l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

// ───────── 05 Navajeevana — forest green with the logo's yellow & blue ─────────
function Navajeevana({ i }) {
  const p = I.navajeevana
  return (
    <div className="relative isolate grid h-full gap-10 overflow-hidden bg-[#123D5E] px-5 py-12 text-[#F7F5EF] sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-10">
      <Decor n="05" color="#E9D47E" numeral="left-[30%] bottom-[-8%]" rings="right-[-20%] bottom-[-30%]" dots="left-[38%] top-[6%]" />
      <div className="flex flex-col lg:col-span-6">
        <Index i={i} theme={p.theme} className="text-[#E9D47E]" />
        <Plaque src={p.logo} alt="Navajeevana logo" imgClass="h-[72px]" className="mt-4 px-2 py-1.5" />
        <Title className="mt-4 fs-h3">Navajeevana</Title>
        <Locator id="wayanad" label="Thavinhal Panchayat" dark className="mt-5 self-start" />
        <p className="mt-4 max-w-xl font-serif text-[clamp(1.05rem,1.3vw,1.3rem)] font-light leading-snug">{p.lede}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-auto lg:pt-10">
          <SdgChips size="sm" list={p.sdgs} light />
          <a href={p.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-[#E9D47E] hover:text-white">
            Follow @navajeevana_ <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="relative h-[100vw] max-h-[560px] lg:col-span-6 lg:h-full lg:max-h-none">
        {/* ribbons in the Navajeevana logo's colours, flowing between the photographs */}
        <figure className="absolute right-0 top-[6%] w-[74%] max-w-[440px]">
          <Shot photo={photos.navTaskForce} sizes="440px" className="aspect-[3/2] rounded-[24px]" />
          <figcaption className="mt-2 text-right text-[12px] text-[#F7F5EF]/55">Youth Task Force training</figcaption>
        </figure>
        <figure className="absolute bottom-[4%] left-0 w-[70%] max-w-[420px]">
          <div className="bg-[#123D5E] p-2">
            <Shot photo={photos.navCaregivers} sizes="420px" delay={0.2} className="aspect-[3/2] rounded-[24px]" />
          </div>
          <figcaption className="mt-1 pl-2 text-[12px] text-[#F7F5EF]/55">A Navajeevana community session</figcaption>
        </figure>
      </div>
    </div>
  )
}

/** "Learn more" — the initiative's own official account, or NADI's account when it has none. No internal pages yet. */
function LearnMore({ k, name }) {
  return (
    <Link to={projectPath(k)} aria-label={`Learn more about ${name}`}
      className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-current/30 bg-[#F7F5EF] px-5 py-2 text-[13px] font-extrabold uppercase tracking-[0.04em] text-[#183D31] transition-colors hover:bg-[#183D31] hover:text-white">
      Learn more <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  )
}

const PANELS = { kappiness: Kappiness, prabodhini: Prabodhini, yfa: YouthForAction, ekatva: Ekatva, navajeevana: Navajeevana }

// each chapter's ground — the seam above it is cut from the same paper
const GROUND = { kappiness: '#EFEBE0', prabodhini: '#E9D47E', yfa: '#164B72', ekatva: '#F7F5EF', navajeevana: '#123D5E' }

/**
 * The five initiatives as five sheets of paper laid one after another, each in its own colour from the
 * landing's palette, joined by a cut edge. Plain document flow — no pinning, no scroll-driven scaling —
 * so it scrolls as lightly as text. Desktop gives each sheet a screen-height stage for its composition.
 */
function Chapters() {
  return (
    <div className="relative">
      {ORDER.map((o, i) => {
        const Comp = PANELS[o.key]
        return (
          <div key={o.id} className="relative">
            <PaperSeam to={GROUND[o.key]} seed={30 + i * 3} />
            <article id={`work-${o.id}`} className="relative flex scroll-mt-16 flex-col lg:min-h-[min(86svh,780px)]" style={{ background: GROUND[o.key] }}>
              <div className="relative mx-auto grid w-full max-w-[1440px] lg:flex-1"><Comp i={i} /></div>
              {/* in the flow, under the composition, so it never sits on the panel's own text or photos */}
              <div className="relative z-10 mx-auto flex w-full max-w-[1440px] justify-end px-5 pb-6 sm:px-10 lg:px-12 lg:pb-5">
                <LearnMore k={o.key} name={I[o.key].name} />
              </div>
            </article>
          </div>
        )
      })}
    </div>
  )
}

/** Scroll to an initiative by id — accounts for the sticky stack on desktop, where element rects lie. */
export function scrollToInitiative(id) {
  const i = ORDER.findIndex((o) => o.id === id)
  const stack = document.getElementById('work-stack')
  if (i < 0) return
  if (stack) scrollToHash(`#work-${id}`)
}

/**
 * The five projects as an index: number, name and logo, what each works on, where, and one photograph;
 * each row opens its project page. Read in order, like a contents page, before the chapters themselves.
 */
function Index5() {
  return (
    <ol aria-label="The five projects" className="mt-10 border-t border-heading/20 lg:mt-12">
      {PROJECTS.map((p, i) => (
        <li key={p.slug} className="border-b border-heading/15">
          <Link to={`/work/${p.slug}`} data-cursor="View"
            className="group grid grid-cols-[2rem_1fr_88px] items-center gap-x-4 gap-y-1 py-5 sm:grid-cols-[3rem_1.1fr_1.3fr_120px] sm:gap-x-6 lg:grid-cols-[3.5rem_1.05fr_1.25fr_0.9fr_150px_2.75rem] lg:py-6">
            <span className="self-start pt-2 text-[12px] font-semibold tabular-nums text-accent sm:self-center sm:pt-0">0{i + 1}</span>
            <span className="flex min-w-0 items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-[10px] bg-white ring-1 ring-heading/10 shadow-[0_6px_16px_-10px_rgba(0,0,0,.4)] sm:h-16 sm:w-16"><img src={p.logo} alt="" className="max-h-9 max-w-[40px] object-contain sm:max-h-12 sm:max-w-[54px]" /></span>
              <span className="hd text-[clamp(1.7rem,2.4vw,2.3rem)] leading-none text-heading transition-transform duration-500 ease-out group-hover:translate-x-1.5">{p.name}</span>
            </span>
            <span className="col-start-2 text-[14px] leading-snug text-fg/75 sm:col-start-3 sm:row-start-1">{p.focus}<span className="mt-1 block text-[12.5px] text-fg/50 lg:hidden">{p.place || p.theme}</span></span>
            <span className="hidden text-[13px] leading-snug text-fg/60 lg:block">{p.place || p.theme}</span>
            <span className="col-start-3 row-span-2 row-start-1 aspect-[4/3] overflow-hidden rounded-[4px] bg-surface sm:col-start-4 sm:row-span-1 lg:col-start-5">
              <Img photo={p.photos[0][0]} sizes="150px" className="transition-transform duration-700 group-hover:scale-105" />
            </span>
            <span aria-hidden="true" className="hidden h-10 w-10 place-items-center justify-self-end rounded-full border border-heading/25 text-heading transition-colors duration-300 group-hover:bg-heading group-hover:text-[#F7F5EF] lg:grid"><ArrowUpRight size={16} /></span>
          </Link>
        </li>
      ))}
    </ol>
  )
}

export default function InitiativesSection({ n = '04' }) {
  return (
    <section id="work" className="g-ivory relative">
      <div className="frame pb-14 pt-16 sm:pt-20 lg:pb-16 lg:pt-24">
        <ThreadHead n={n} label="Our work" motif="seedling" lines={['Five initiatives,', 'four districts.']}
          intro="From a mental health café in Thiruvananthapuram to tribal classrooms in Amboori and a care network in Wayanad, each initiative has its own people, place and character." />
        <Index5 />
      </div>

      <div id="work-stack"><Chapters /></div>
    </section>
  )
}
