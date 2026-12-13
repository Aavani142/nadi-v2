import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { focusAreas, initiatives, leadership as L, org, photos, contact } from '../data/nadi.js'
import { research } from '../data/network.js'
import { projectPath } from '../data/projects.js'
import { gsap, useGsap, ScrollTrigger } from '../lib/gsap.js'
import { aboutReveals, blinds } from '../lib/aboutMotion.js'
import { scrollToHash } from '../lib/SmoothScroll.jsx'
import { Img, PillLink } from '../components/ui.jsx'
import AnnualReportsSection from '../components/reports/AnnualReportsSection.jsx'
import { CHAPTERS } from '../components/VisionMissionScroll.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'

const IVORY = '#F7F5EF', PAPER = '#EFEBE0', OCHRE = '#E9D47E', BLUE = '#164B72'

/** A short label: a small diamond and the section's name, set in the serif italic. */
const Label = ({ children, className = 'text-accent' }) => (
  <p className={`flex items-center gap-2.5 font-serif text-[17px] italic ${className}`}><span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-current opacity-70" />{children}</p>
)
const Heading = ({ id, a, b, className = '', accent = 'text-accent' }) => (
  <h2 id={id} data-reveal-lines className={`display fs-h2 leading-[0.9] ${className}`}>
    <span className="block overflow-hidden pb-[0.05em]"><span data-line className="block">{a}</span></span>
    <span className="block overflow-hidden pb-[0.08em]"><span data-line className={`accent block ${accent}`}>{b}</span></span>
  </h2>
)

// How NADI works — each point paraphrases a documented statement (pamphlet / Annual Report 2025–2026)
const APPROACH = [
  { k: 'Grassroots, measured', v: org.approach, tab: '#E99A91' },
  { k: 'Youth-led', v: initiatives.yfa.lede, tab: '#A8D8D0' },
  { k: 'Learning from the field', v: research.lede, tab: '#164B72' },
  { k: 'In partnership', v: 'NADI is affiliated with the Ministry of Youth Affairs and Sports, and works alongside government bodies, universities, colleges, health partners and the media — EKATVA, for example, is implemented in collaboration with HLL Lifecare Limited.', tab: '#183D31' },
]

// ── Focus areas as a connection graph ──
// Links come straight from focusAreas[].initiatives: Ekatva and Navajeevana connect to both mental
// health and community development; Prabodhini to education alone.
const AREA_TONE = { 'mental-health': '#E99A91', education: '#E9D47E', community: '#A8D8D0' }
const AREA_ORDER = ['mental-health', 'community', 'education']
const PROJ_ORDER = ['kappiness', 'ekatva', 'navajeevana', 'yfa', 'prabodhini']
const GH = 440 // graph height in px (wide screens)
const slot = (i, n) => ((i + 0.5) / n) * GH

function AreaGraph() {
  const [hot, setHot] = useState(null) // an area id or a project key
  const areas = AREA_ORDER.map((id) => focusAreas.find((a) => a.id === id))
  const links = areas.flatMap((a, ai) => a.initiatives.map((k) => ({ a: a.id, k, y1: slot(ai, areas.length), y2: slot(PROJ_ORDER.indexOf(k), PROJ_ORDER.length) })))
  const lit = (l) => !hot || hot === l.a || hot === l.k
  const nodeLit = (id) => !hot || hot === id || links.some((l) => (l.a === hot && l.k === id) || (l.k === hot && l.a === id))
  return (
    <div className="ag relative hidden md:grid md:grid-cols-[200px_minmax(0,1fr)_236px]" style={{ height: GH }} onMouseLeave={() => setHot(null)}>
      {/* areas */}
      <ul className="relative">
        {areas.map((a, i) => (
          <li key={a.id} className="ag-node absolute inset-x-0 -translate-y-1/2 transition-opacity duration-300" style={{ top: slot(i, areas.length), opacity: nodeLit(a.id) ? 1 : 0.35 }}>
            <button type="button" onMouseEnter={() => setHot(a.id)} onFocus={() => setHot(a.id)} onBlur={() => setHot(null)}
              className="block w-full border-l-[6px] bg-[#FFFDF8] px-4 py-3 text-left shadow-[0_10px_24px_-16px_rgba(24,61,49,.45)]" style={{ borderColor: AREA_TONE[a.id] }}>
              <span className="block font-display text-[1.3rem] leading-tight text-heading">{a.title}</span>
              <span className="mt-0.5 block text-[12.5px] font-semibold text-fg/60">{a.initiatives.length} {a.initiatives.length === 1 ? 'project' : 'projects'}</span>
            </button>
          </li>
        ))}
      </ul>
      {/* ribbons */}
      <svg aria-hidden="true" className="h-full w-full" viewBox={`0 0 100 ${GH}`} preserveAspectRatio="none">
        {links.map((l) => (
          <path key={l.a + l.k} className="ag-link transition-[stroke-opacity] duration-300" d={`M0 ${l.y1} C 50 ${l.y1}, 50 ${l.y2}, 100 ${l.y2}`}
            fill="none" stroke={AREA_TONE[l.a]} strokeWidth="14" strokeOpacity={lit(l) ? 0.9 : 0.15} strokeLinecap="butt" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {/* projects */}
      <ul className="relative">
        {PROJ_ORDER.map((k, i) => (
          <li key={k} className="ag-node absolute inset-x-0 -translate-y-1/2 transition-opacity duration-300" style={{ top: slot(i, PROJ_ORDER.length), opacity: nodeLit(k) ? 1 : 0.35 }}>
            <Link to={projectPath(k)} onMouseEnter={() => setHot(k)} onFocus={() => setHot(k)} onBlur={() => setHot(null)}
              className="group flex items-center gap-3 bg-[#FFFDF8] py-2 pl-2 pr-3 shadow-[0_10px_24px_-16px_rgba(24,61,49,.45)]">
              <span className="grid h-10 w-12 shrink-0 place-items-center bg-white"><img src={initiatives[k].logo} alt="" className="max-h-8 max-w-[44px] object-contain" /></span>
              <span className="min-w-0 flex-1 truncate text-[14.5px] font-bold text-heading">{initiatives[k].name}</span>
              <ArrowUpRight size={15} aria-hidden="true" className="text-heading transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const { hash } = useLocation()

  useEffect(() => { document.title = 'About — NADI Foundation' }, [])
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => { ScrollTrigger.refresh(); scrollToHash(hash, { immediate: true }) }, 200)
    return () => clearTimeout(t)
  }, [hash])

  useGsap(ref, () => {
    const cleanups = []
    // the record card is laid down, then stamped
    // wide screens see the card at once; on phones and tablets it sits below the fold, so it waits until it is in view
    const stacked = !window.matchMedia('(min-width:1024px)').matches
    gsap.timeline(stacked ? { scrollTrigger: { trigger: '.ab-card', start: 'top 75%', once: true } } : { delay: 0.2 })
      .from('.ab-card', { y: 50, rotate: 4, autoAlpha: 0, duration: 1.1, ease: 'expo.out' })
      .from('.ab-pin', { y: -40, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: 'expo.out' }, 0.2)
      .from('.ab-row', { autoAlpha: 0, x: -10, duration: 0.5, stagger: 0.05, ease: 'power2.out' }, 0.5)
      .from('.ab-stamp', { scale: 2.2, rotate: -40, autoAlpha: 0, duration: 0.45, ease: 'power4.in' }, 1)
      .to('.ab-card', { keyframes: [{ y: 3, duration: 0.06 }, { y: 0, duration: 0.25 }] }, 1.45)
    gsap.from('.ab-vm', { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '#vm-title', start: 'top 85%', once: true } })
    // the graph: nodes settle, then the ribbons draw from each area to its projects
    gsap.timeline({ scrollTrigger: { trigger: '.ag', start: 'top 75%', once: true } })
      .from('.ag-node', { autoAlpha: 0, x: (i) => (i < 3 ? -24 : 24), duration: 0.8, ease: 'expo.out', stagger: 0.06 })
      .from('.ag-link', { drawSVG: '0%', duration: 1.1, ease: 'power2.inOut', stagger: 0.08 }, 0.4)
    // approach: the statement brightens word by word as it is read, the key phrases get marked
    // with a highlighter, then the four notes are laid down one after another
    gsap.fromTo('.ab-ap-word', { opacity: 0.22 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.ab-ap-text', start: 'top 80%', end: 'bottom 55%', scrub: true } })
    gsap.fromTo('.ab-hl', { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.inOut', stagger: 0.12, scrollTrigger: { trigger: '.ab-ap-text', start: 'top 45%', once: true } })
    gsap.timeline({ scrollTrigger: { trigger: '.ab-note', start: 'top 85%', once: true } })
      .from('.ab-note', { y: 90, rotate: (i) => [-5, 4, -3, 5][i], autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.12 })
      .from('.ab-tab', { scaleX: 0, duration: 0.5, ease: 'power3.out', stagger: 0.12 }, 0.45)
    // the director's letter: the portrait opens in slats, the letter lines in from the side
    cleanups.push(blinds(ref.current.querySelector('.ab-dir-photo'), { slats: 6, vertical: false, trigger: '#director' }))
    gsap.from('.ab-letter', { y: 40, rotate: -1.5, autoAlpha: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '#director', start: 'top 70%', once: true } })
    // founders: arches rise one after another
    gsap.from('.ab-arch', { yPercent: 18, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '#founders', start: 'top 70%', once: true } })
    cleanups.push(aboutReveals(ref.current))
    return () => cleanups.forEach((c) => c && c())
  })

  const approachWords = org.approach.split(' ')
  const HL = new Set(['grassroots', 'transparency,', 'accountability', 'long-term', 'impact.'])

  return (
    <main id="main" ref={ref} className="relative">
      <SeamDefs />

      {/* A · Opening: who NADI is, beside its record card */}
      <section aria-labelledby="about-title" className="g-ivory relative overflow-hidden pb-16 pt-[clamp(108px,15svh,150px)] lg:pb-20">
        <div className="frame grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Label>About us</Label>
            <h1 id="about-title" className="display mt-4 text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.92] text-heading">
              Youth-driven.<br /><span className="accent text-accent">Rooted in Kerala.</span>
            </h1>
            <p className="mt-7 max-w-[40rem] text-[clamp(1.1rem,1.5vw,1.3rem)] leading-relaxed text-heading">{org.whoWeAre}</p>
            <p className="mt-5 max-w-[40rem] text-[15.5px] leading-relaxed text-fg/70">
              Since its establishment on 10 September 2022, NADI has worked across Thiruvananthapuram, Wayanad, Ernakulam and Pathanamthitta — with children in tribal communities, young people and students, transgender persons seeking livelihoods, family caregivers and frontline health workers.
            </p>
          </div>

          <div className="relative mx-auto mb-12 w-full max-w-[520px] sm:mb-0 lg:col-span-6 lg:mr-0">
            {/* two prints pinned behind the card */}
            <div aria-hidden="true" className="ab-pin absolute -left-4 -top-8 hidden w-[34%] -rotate-6 bg-white p-1.5 shadow-[0_12px_24px_-10px_rgba(33,45,52,.4)] sm:block"><div className="aspect-[4/3] overflow-hidden"><Img photo={photos.teamNight} sizes="180px" /></div></div>
            <div aria-hidden="true" className="ab-pin absolute -bottom-8 -right-3 hidden w-[30%] rotate-[5deg] bg-white p-1.5 shadow-[0_12px_24px_-10px_rgba(33,45,52,.4)] sm:block"><div className="aspect-[4/3] overflow-hidden"><Img photo={photos.volunteersMural} sizes="160px" /></div></div>

            <div className="ab-card relative z-10 bg-[#FFFDF8] p-2 shadow-[0_30px_60px_-30px_rgba(22,75,114,.45)] sm:mx-8 sm:my-6">
              <div className="border-2 border-double border-[#164B72]/40 px-5 py-6 sm:px-7">
                <div className="flex items-start justify-between gap-4 border-b border-[#164B72]/25 pb-4">
                  <div>
                    <p className="font-display text-[1.5rem] leading-none text-heading">NADI Foundation</p>
                    <p className="mt-1.5 text-[12.5px] text-fg/60">On record, from the pamphlet and Annual Report 2025–2026</p>
                  </div>
                </div>
                <dl className="mt-3">
                  {org.facts.map((f) => (
                    <div key={f.k} className="ab-row flex items-baseline gap-2 py-[7px] text-[13.5px]">
                      <dt className="shrink-0 text-fg/60">{f.k}</dt>
                      <span aria-hidden="true" className="min-w-4 flex-1 translate-y-[-3px] border-b border-dotted border-fg/30" />
                      <dd className="max-w-[62%] text-right font-semibold leading-snug text-heading">{f.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              {/* the seal */}
              <svg aria-hidden="true" viewBox="0 0 120 120" className="ab-stamp absolute -bottom-[72px] -left-2 h-[96px] w-[96px] -rotate-12 text-[#A84E42] opacity-90 sm:-bottom-10 sm:-left-12 sm:h-[108px] sm:w-[108px]">
                <defs><path id="ab-seal" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
                <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <text fill="currentColor" style={{ fontSize: 10.5, letterSpacing: 2.2, fontWeight: 700 }}><textPath href="#ab-seal">ISO 9001:2015 CERTIFIED · 12A &amp; 80G ·</textPath></text>
                <text x="60" y="57" textAnchor="middle" fill="currentColor" style={{ fontSize: 15, fontWeight: 800 }}>EST.</text>
                <text x="60" y="73" textAnchor="middle" fill="currentColor" style={{ fontSize: 15, fontWeight: 800 }}>2022</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* B · Vision, mission, commitment: three panels on one screen */}
      <PaperSeam to="#183D31" seed={21} />
      <section aria-labelledby="vm-title" className="relative bg-[#183D31] py-16 text-[#F7F5EF] lg:py-20">
        <h2 id="vm-title" className="sr-only">Vision, mission and commitment</h2>
        <ol className="frame grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#F7F5EF]/15">
          {CHAPTERS.map((c, i) => (
            <li key={c.key} className="ab-vm flex flex-col md:px-8 md:first:pl-0 md:last:pr-0">
              <div className="flex items-center gap-4">
                <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full ring-4" style={{ '--tw-ring-color': ['#E99A91', '#E9D47E', '#A8D8D0'][i] }}><Img photo={c.photo} sizes="72px" /></div>
                <Label className="text-[#E9D47E]">{c.label}</Label>
              </div>
              <p className="mt-6 font-display text-[clamp(1.5rem,2.3vw,2.1rem)] leading-[1.1]">{c.statement}</p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#F7F5EF]/70">{c.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* C · Focus areas, as a connection graph */}
      <PaperSeam to={PAPER} seed={23} />
      <section aria-labelledby="areas-title" className="relative bg-[#EFEBE0] py-16 lg:py-20">
        <div className="frame grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-4">
            <Label>Our three core focus areas</Label>
            <Heading id="areas-title" a="Who carries" b="each area." className="mt-4 text-heading" />
            <p data-reveal className="mt-6 max-w-[30rem] text-[15.5px] leading-relaxed text-fg/75">
              Five projects across three areas. Ekatva and Navajeevana work on mental health and community development together; Prabodhini focuses on tribal education. Point at an area or a project to trace its connections.
            </p>
            <Link to="/work" className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-[14px] font-bold text-heading underline decoration-[#E99A91] decoration-2 underline-offset-4">All five projects <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="lg:col-span-8">
            <AreaGraph />
            {/* phones: the same membership, as three short lists */}
            <ul className="grid gap-3 md:hidden">
              {focusAreas.map((a) => (
                <li key={a.id} className="p-4" style={{ background: AREA_TONE[a.id] }}>
                  <p className="font-display text-[1.35rem] leading-none text-[#183D31]">{a.title}</p>
                  <p className="mt-3 flex flex-wrap gap-2">
                    {a.initiatives.map((k) => <Link key={k} to={projectPath(k)} className="inline-flex min-h-[36px] items-center bg-[#F7F5EF] px-3 text-[13px] font-bold text-[#164B72]">{initiatives[k].name}</Link>)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ol className="frame mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {focusAreas.map((a) => (
            <li key={a.id} data-reveal className="flex gap-4 border-t-[3px] pt-4" style={{ borderColor: AREA_TONE[a.id] }}>
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full"><Img photo={a.photo} sizes="64px" /></div>
              <div>
                <h3 className="font-display text-[1.3rem] leading-tight text-heading">{a.title}{a.sub && <span className="block font-serif text-[0.75em] italic text-fg/60">{a.sub}</span>}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-fg/75">{a.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* D · Approach, on ochre: a statement and four index cards */}
      <PaperSeam to={OCHRE} seed={24} />
      <section aria-labelledby="approach-title" className="relative bg-[#E9D47E] py-16 text-[#183D31] lg:py-20">
        <div className="frame">
          <Label className="text-[#164B72]">Our approach</Label>
          <h2 id="approach-title" className="sr-only">Our approach</h2>
          <p className="ab-ap-text mt-5 max-w-5xl font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.18] text-[#183D31]">
            {approachWords.map((w, i) => HL.has(w)
              ? <span key={i} className="ab-ap-word relative inline-block"><span aria-hidden="true" className="ab-hl absolute inset-x-[-0.12em] bottom-[0.08em] top-[0.45em] -z-0 origin-left bg-[#F7F5EF]/75" /><span className="relative">{w}</span>{' '}</span>
              : <span key={i} className="ab-ap-word">{w} </span>)}
          </p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {APPROACH.map((p, i) => (
              <li key={p.k} className={`ab-note ${i % 2 ? 'lg:mt-6' : ''}`}>
               <div className="relative h-full bg-[#FFFDF8] p-5 pt-7 shadow-[0_14px_30px_-18px_rgba(24,61,49,.5)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1.5 hover:rotate-[-0.6deg] hover:shadow-[0_26px_40px_-20px_rgba(24,61,49,.55)]">
                <span aria-hidden="true" className="ab-tab absolute left-5 top-0 h-3 w-14 origin-left -translate-y-1/2" style={{ background: p.tab }} />
                <h3 className="font-display text-[1.35rem] leading-tight text-heading">{p.k}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-fg/75">{p.v}</p>
              </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* E · The director's message, set as a letter */}
      <PaperSeam to={IVORY} seed={26} />
      <section id="director" aria-labelledby="dir-title" className="g-ivory relative py-16 lg:py-20">
        <div className="frame">
          <Label>Director’s message</Label>
          <h2 id="dir-title" className="sr-only">A message from the Director</h2>
          <article className="ab-letter relative mx-auto mt-8 max-w-[860px] bg-[#FFFDF8] px-6 pb-10 pt-10 shadow-[0_30px_60px_-34px_rgba(33,45,52,.5)] sm:px-12 sm:pt-12"
            style={{ backgroundImage: 'repeating-linear-gradient(transparent 0 31px, rgba(22,75,114,.09) 31px 32px)', backgroundPosition: '0 14px' }}>
            <span aria-hidden="true" className="absolute inset-y-0 left-8 hidden w-px bg-[#E99A91]/60 sm:block" />
            {/* portrait, clipped to the corner */}
            <figure className="float-right mb-4 ml-6 w-[34%] max-w-[210px] rotate-[3deg] bg-white p-1.5 pb-3 shadow-[0_14px_28px_-14px_rgba(33,45,52,.5)] sm:-mr-16 sm:-mt-16">
              <span aria-hidden="true" className="absolute -top-3 left-6 h-8 w-3 rounded-full border-[3px] border-[#8A9AA3]" />
              <div className="ab-dir-photo aspect-[4/5] overflow-hidden bg-surface"><Img photo={L.director.photo} sizes="210px" className="object-top" /></div>
            </figure>
            <blockquote>
              <p className="font-serif text-[clamp(1.4rem,2.4vw,2.1rem)] leading-[1.25] text-heading">“{L.quote}”</p>
              <div className="mt-7 space-y-4 text-[16px] leading-[2] text-fg/85">
                <p>“{L.message}”</p>
                <p>“{org.commitment}”</p>
              </div>
              <footer className="mt-8 clear-both">
                <p className="font-display text-[1.9rem] italic leading-none text-heading">{L.director.name}</p>
                <p className="mt-2 text-[13.5px] font-semibold text-accent">{L.director.role}, NADI Foundation</p>
                <p className="mt-5 text-[12.5px] text-fg/55">Excerpts from the Director’s Message, NADI Foundation Annual Report 2025–2026. The full message will be published here once NADI shares the approved text.</p>
              </footer>
            </blockquote>
          </article>
        </div>
      </section>

      {/* F · Founders, in arches */}
      <PaperSeam to={BLUE} seed={27} />
      <section id="founders" aria-labelledby="founders-title" className="g-blue relative py-16 text-ivory lg:py-20">
        <div className="frame grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <Label className="text-[#E9D47E]">Founders</Label>
            <Heading id="founders-title" a="Meet the" b="founders." className="mt-4" accent="text-[#E9D47E]" />
            <p data-reveal className="mt-6 max-w-[26rem] text-[13px] text-ivory/70">Names and roles as published in the NADI Foundation Annual Report 2025–2026.</p>
          </div>
          <ul className="grid grid-cols-3 gap-3 sm:gap-6 lg:col-span-8">
            {[L.director, ...L.cofounders].map((p, i) => (
              <li key={p.name} className="ab-arch">
                <figure className="group">
                  <div className="aspect-[3/4] overflow-hidden rounded-t-full p-2 pb-0" style={{ background: ['#E99A91', '#E9D47E', '#A8D8D0'][i] }}>
                    <div className="h-full overflow-hidden rounded-t-full">
                      <Img photo={p.photo} sizes="(min-width:1024px) 22vw, 30vw" className="object-top transition-transform duration-700 group-hover:scale-105" />
                    </div>
                  </div>
                  <figcaption className="mt-3">
                    <p className="font-display text-[clamp(1rem,1.8vw,1.6rem)] leading-tight">{p.name}</p>
                    <p className="mt-1 text-[12.5px] font-semibold text-[#E9D47E]">{p.role}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* G · Annual reports & publications */}
      <PaperSeam to={IVORY} seed={29} />
      <AnnualReportsSection />

      {/* H · Closing */}
      <PaperSeam to={BLUE} seed={28} />
      <section aria-labelledby="cta-title" className="g-blue relative overflow-hidden py-16 text-ivory lg:py-20">
        <div className="frame grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="cta-title" data-reveal-lines className="display fs-h2 leading-[0.9] lg:col-span-8">
            <span className="block overflow-hidden pb-[0.05em]"><span data-line className="block">Be part of a more</span></span>
            <span className="block overflow-hidden pb-[0.08em]"><span data-line className="accent block text-[#F2E4A6]">inclusive future.</span></span>
          </h2>
          <div data-reveal className="lg:col-span-4">
            <p className="text-[15.5px] leading-relaxed text-ivory/80">Support NADI's work in mental health, education and community development. NADI Foundation is 12A &amp; 80G certified.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PillLink to="/donate" variant="ivory">Donate</PillLink>
              <PillLink href={`mailto:${contact.email}`} variant="ghost">Contact us</PillLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
