import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownRight } from 'lucide-react'
import { gsap, useGsap, SplitText } from '../lib/gsap.js'
import { Img } from './ui.jsx'
import PaperSeam from './PaperSeam.jsx'
import { initiatives, leadership, photos } from '../data/nadi.js'
import { network } from '../data/network.js'

/**
 * One opening per inner page, each with its own form, so no two pages feel alike:
 *   Work      → an index of the five initiatives; hovering a name develops its photograph
 *   Network   → the collaborators' names running past in two opposing bands
 *   Research  → a ruled field-notebook page with photographs taped in
 *   Stories   → a newspaper front page
 *   Gallery   → a photographer's contact sheet
 *   Team      → the founders, dealt out as polaroids
 *   Donate    → a coral appeal with a turning seal
 * Shared: breadcrumbs, the serif title, the introduction. All copy and images come from the data files.
 */

function Crumbs({ crumbs, eyebrow, tone = 'text-fg/60', accent = 'text-accent', hover = 'hover:text-heading' }) {
  return (
    <div className="pg-in flex flex-wrap items-center gap-x-5 gap-y-2">
      <nav aria-label="Breadcrumb">
        <ol className={`folio flex flex-wrap items-center gap-2 ${tone}`}>
          <li><Link to="/" className={hover}>Home</Link></li>
          {crumbs.map((c) => <li key={c} className="flex items-center gap-2"><span aria-hidden="true">/</span><span aria-current="page" className={accent}>{c}</span></li>)}
        </ol>
      </nav>
      {eyebrow && <p className={`folio ${tone}`}>{eyebrow}</p>}
    </div>
  )
}

function Title({ title, className = '', accent = 'text-accent' }) {
  return (
    <h1 id="pg-title" className={`display fs-hero leading-[1] ${className}`}>
      <span className="block overflow-hidden pb-[0.06em]"><span className="pg-word block">{title[0]}</span></span>
      {title[1] && <span className="block overflow-hidden pb-[0.12em]"><span className={`pg-word accent block ${accent}`}>{title[1]}</span></span>}
    </h1>
  )
}

/** shared entrance: words rise, small things fade up — then each head adds its own moment */
function useEntrance(ref, extra) {
  useGsap(ref, () => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
    tl.from('.pg-word', { yPercent: 110, duration: 1.2, stagger: 0.08 }, 0)
      .from('.pg-in', { y: 18, autoAlpha: 0, duration: 1, stagger: 0.07 }, 0.25)
    extra?.(tl)
  })
}

function Shell({ id = 'top', innerRef, className, next, seed, children }) {
  return (
    <>
      <section id={id} ref={innerRef} aria-labelledby="pg-title" className={`relative overflow-hidden ${className}`}>{children}</section>
      <PaperSeam to={next} seed={seed} />
    </>
  )
}

/* ─────────────── Work · an index of the initiatives ─────────────── */
const WORK = [
  { id: 'kappiness', key: 'kappiness', photo: photos.kappinessGarden },
  { id: 'prabodhini', key: 'prabodhini', photo: photos.prabodhiniGroup },
  { id: 'youth-for-action', key: 'yfa', photo: photos.volunteersMural },
  { id: 'ekatva', key: 'ekatva', photo: photos.ekatvaConvocation },
  { id: 'navajeevana', key: 'navajeevana', photo: photos.navTaskForce },
]

export function WorkHead({ crumbs, eyebrow, title, intro, next = '#F7F5EF' }) {
  const ref = useRef(null)
  useEntrance(ref, (tl) => {
    tl.from('.wk-rule', { scaleX: 0, transformOrigin: 'left', duration: 1.2, stagger: 0.08, ease: 'expo.inOut' }, 0.3)
      .from('.wk-name', { yPercent: 100, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.45)
  })
  return (
    <Shell innerRef={ref} next={next} seed={33} className="g-ivory pb-[clamp(48px,6vw,88px)] pt-[clamp(104px,14svh,150px)]">
      <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Crumbs crumbs={crumbs} eyebrow={eyebrow} />
          <Title title={title} className="mt-6 text-heading" />
          <p className="pg-in mt-6 max-w-[38rem] text-[16.5px] leading-[1.65] text-fg/80 sm:text-[17.5px]">{intro}</p>
        </div>
        <ol className="lg:col-span-7 lg:col-start-6 lg:pt-4" aria-label="The five initiatives">
          {WORK.map((w, i) => {
            const it = initiatives[w.key]
            return (
              <li key={w.id} className="relative">
                <span className="wk-rule block h-px bg-heading/20" aria-hidden="true" />
                <Link to={`/work/${w.id}`} data-cursor="View"
                  className="group grid grid-cols-[64px_1fr_auto] items-center gap-4 py-3 sm:grid-cols-[92px_1fr_auto] sm:gap-6">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[4px]">
                    <span className="absolute inset-0 block transition-[clip-path,filter,transform] duration-700 ease-[cubic-bezier(.76,0,.24,1)] [clip-path:inset(0_0_0_0)] group-hover:scale-110 sm:grayscale sm:[clip-path:inset(18%_18%_18%_18%)] sm:group-hover:grayscale-0 sm:group-hover:[clip-path:inset(0_0_0_0)]">
                      <Img photo={w.photo} sizes="92px" />
                    </span>
                  </span>
                  <span className="min-w-0 overflow-hidden">
                    <span className="wk-name block">
                      <span className="display block text-[clamp(1.5rem,2.6vw,2.3rem)] leading-[1.05] text-heading transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:text-accent">{it.name}</span>
                      <span className="mt-1 block truncate text-[13px] font-semibold text-fg/60">{it.focus || it.theme}</span>
                    </span>
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-heading/20 text-heading transition-colors group-hover:border-heading group-hover:bg-heading group-hover:text-[#F7F5EF]">
                    <ArrowDownRight size={16} aria-hidden="true" />
                  </span>
                  <span className="sr-only">Read about {it.name}, initiative {i + 1} of 5</span>
                </Link>
              </li>
            )
          })}
          <li aria-hidden="true"><span className="wk-rule block h-px bg-heading/20" /></li>
        </ol>
      </div>
    </Shell>
  )
}

/* ─────────────── Network · names running past ─────────────── */
export const SECTOR_TONE = { public: '#E9D47E', institutions: '#A8D8D0', media: '#E99A91' }
export function NetworkHead({ crumbs, eyebrow, title, intro, next = '#F7F5EF' }) {
  const ref = useRef(null)
  useEntrance(ref, (tl) => {
    tl.from('.nw-bar > *', { scaleX: 0, transformOrigin: 'left', duration: 1.2, stagger: 0.12, ease: 'expo.inOut' }, 0.4)
      .from('.nw-key > *', { y: 14, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.7)
  })
  const total = network.reduce((a, g) => a + g.names.length, 0)
  return (
    <Shell innerRef={ref} next={next} seed={34} className="bg-[#164B72] pb-[clamp(48px,6vw,88px)] pt-[clamp(104px,14svh,150px)] text-[#F7F5EF]">
      <div className="frame grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-6">
          <Crumbs crumbs={crumbs} eyebrow={eyebrow} tone="text-[#F7F5EF]/65" accent="text-[#E9D47E]" hover="hover:text-white" />
          <Title title={title} className="mt-6" accent="text-[#E9D47E]" />
          <p className="pg-in mt-6 max-w-[40ch] text-[16.5px] leading-[1.65] text-[#F7F5EF]/80">{intro}</p>
        </div>
        {/* the network at a glance: how the collaborators named in the report divide */}
        <div className="pg-in rounded-[22px] bg-[#F7F5EF] p-6 text-[#183D31] sm:p-8 lg:col-span-5 lg:col-start-8">
          <p className="flex items-baseline gap-3"><span className="display text-[clamp(3rem,5vw,4.2rem)] leading-none">{total}</span><span className="text-[14px] font-semibold leading-snug text-[#183D31]/70">collaborators named in the<br />Annual Report 2025–2026</span></p>
          <div className="nw-bar mt-6 flex h-4 overflow-hidden rounded-full" aria-hidden="true">
            {network.map((g) => <span key={g.id} style={{ width: `${(g.names.length / total) * 100}%`, background: SECTOR_TONE[g.id] }} />)}
          </div>
          <ul className="nw-key mt-5 grid gap-3">
            {network.map((g) => (
              <li key={g.id}>
                <a href={`#sector-${g.id}`} className="group flex items-center justify-between gap-4 border-b border-[#183D31]/12 pb-3">
                  <span className="flex items-center gap-3"><span className="h-3 w-3 shrink-0 rounded-full" style={{ background: SECTOR_TONE[g.id] }} /><span className="text-[15px] font-bold group-hover:underline">{g.title}</span></span>
                  <span className="display text-[1.5rem] leading-none tabular-nums">{g.names.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  )
}

/* ─────────────── Research · a field notebook ─────────────── */
function Taped({ photo, caption, rotate, className }) {
  return (
    <figure className={`rs-photo ${className}`} style={{ rotate: `${rotate}deg` }}>
      <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-[-4deg] bg-[#E9D47E]/80 shadow-sm" />
      <div className="bg-[#FBFAF6] p-2 pb-8 shadow-[0_12px_24px_rgba(24,61,49,.22)]">
        <div className="aspect-[4/3] overflow-hidden"><Img photo={photo} sizes="(min-width:1024px) 22vw, 60vw" /></div>
        <figcaption className="absolute inset-x-3 bottom-2 truncate text-[12px] font-semibold text-[#183D31]/75">{caption}</figcaption>
      </div>
    </figure>
  )
}

export function ResearchHead({ crumbs, eyebrow, title, intro, next = '#F7F5EF' }) {
  const ref = useRef(null)
  useEntrance(ref, (tl) => {
    tl.from('.rs-lines', { backgroundSize: '100% 0px', duration: 1.4, ease: 'power2.out' }, 0)
      .from('.rs-margin', { scaleY: 0, transformOrigin: 'top', duration: 1.2, ease: 'expo.inOut' }, 0.1)
      .from('.rs-photo', { y: -60, autoAlpha: 0, rotate: '+=10', duration: 1.1, stagger: 0.15, ease: 'back.out(1.4)' }, 0.5)
  })
  return (
    <Shell innerRef={ref} next={next} seed={35} className="bg-[#A8D8D0] pb-[clamp(56px,7vw,96px)] pt-[clamp(104px,14svh,150px)] text-[#183D31]">
      {/* ruled paper + margin line */}
      <div aria-hidden="true" className="rs-lines pointer-events-none absolute inset-0 [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_35px,rgba(24,61,49,.14)_35px,rgba(24,61,49,.14)_36px)] [background-size:100%_100%]" />
      <span aria-hidden="true" className="rs-margin pointer-events-none absolute inset-y-0 left-[clamp(12px,5vw,72px)] w-px bg-[#A84E42]/45" />
      <div className="frame relative grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <Crumbs crumbs={crumbs} eyebrow={eyebrow} tone="text-[#183D31]/70" accent="text-[#A84E42]" hover="hover:text-[#183D31]" />
          <Title title={title} className="mt-6 text-[#183D31]" accent="text-[#164B72]" />
          <p className="pg-in mt-6 max-w-[36rem] text-[16.5px] leading-[1.65] text-[#183D31]/85 sm:text-[17.5px]">{intro}</p>
        </div>
        <div className="relative mx-auto h-[clamp(280px,70vw,380px)] w-full max-w-[480px] lg:col-span-5 lg:col-start-8 lg:h-[420px] lg:max-w-none">
          <Taped photo={photos.communityVisit} caption="Community visit" rotate={-4} className="absolute left-0 top-0 w-[60%]" />
          <Taped photo={photos.navCaregivers} caption="Community session" rotate={3} className="absolute right-0 top-[22%] w-[54%]" />
          <Taped photo={photos.digitalLiteracy} caption="Skill training" rotate={-1.5} className="absolute bottom-0 left-[16%] w-[50%]" />
        </div>
      </div>
    </Shell>
  )
}

/* ─────────────── Stories · a front page ─────────────── */
export function StoriesHead({ crumbs, eyebrow, title, intro, next = '#F7F5EF' }) {
  const ref = useRef(null)
  // A print run: the rules are ruled, the headline is hand-set letter by letter and pressed,
  // the dateline types out, and an ink roller prints each photograph down the page.
  useGsap(ref, () => {
    const q = gsap.utils.selector(ref.current)
    const head = SplitText.create(q('.st-word'), { type: 'chars', charsClass: 'st-char' })
    const line = SplitText.create(q('.st-dateline span'), { type: 'chars' })
    gsap.set(q('.st-head'), { perspective: 700 })
    const tl = gsap.timeline({ delay: 0.15 })
    tl.from(q('.st-rule'), { scaleX: 0, transformOrigin: 'left center', duration: 1, stagger: 0.08, ease: 'expo.inOut' }, 0)
      .from(head.chars, { yPercent: -70, rotationX: -95, autoAlpha: 0, transformOrigin: '50% 0%', duration: 0.6, ease: 'power3.out', stagger: { each: 0.03, from: 'random' } }, 0.3)
      .fromTo(q('.st-head'), { scale: 1.035 }, { scale: 1, duration: 0.35, ease: 'power4.in' }, '>-0.15')
      .from(line.chars, { autoAlpha: 0, duration: 0.01, stagger: 0.018 }, '<')
      .from(q('.st-intro'), { autoAlpha: 0, y: 14, duration: 0.8, ease: 'expo.out' }, '<0.1')
    q('.st-col').forEach((col, k) => {
      const img = col.querySelector('img'), roller = col.querySelector('.st-roller'), box = col.querySelector('.st-plate')
      const at = 1.25 + k * 0.28
      tl.fromTo(box, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' }, at)
        .fromTo(roller, { top: '0%', autoAlpha: 1 }, { top: '100%', duration: 1, ease: 'power2.inOut' }, at)
        .to(roller, { autoAlpha: 0, duration: 0.25 }, at + 1)
        .fromTo(img, { filter: 'grayscale(1) contrast(1.7) brightness(1.15)' }, { filter: 'grayscale(0.25) contrast(1) brightness(1)', duration: 1.4, ease: 'power2.out' }, at + 0.6)
        .from(col.querySelector('figcaption'), { autoAlpha: 0, y: 8, duration: 0.6, ease: 'power2.out' }, at + 0.8)
      // after printing, the photograph drifts a little inside its frame as the page scrolls
      gsap.fromTo(img, { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: 'none', scrollTrigger: { trigger: col, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  })
  const cols = [
    [photos.sandSculpture, 'National Girl Child Day'],
    [photos.hivDay, 'HIV/AIDS awareness day'],
    [photos.ekatvaOrientation, 'EKATVA orientation'],
  ]
  return (
    <Shell innerRef={ref} next={next} seed={36} className="bg-[#ECE6D6] pb-[clamp(48px,6vw,88px)] pt-[clamp(100px,13svh,140px)] text-[#212D34]">
      <div className="frame">
        <Crumbs crumbs={crumbs} eyebrow={eyebrow} />
        <div className="st-rule mt-6 h-[3px] bg-[#212D34]" />
        <div className="st-rule mt-1 h-px bg-[#212D34]" />
        <h1 id="pg-title" className="st-head display fs-hero mt-6 text-center leading-[1] text-[#212D34]">
          <span className="st-word block pb-[0.06em]">{title[0]}</span>
          {title[1] && <span className="st-word accent block pb-[0.12em] text-[#A84E42]">{title[1]}</span>}
        </h1>
        <div className="st-rule mt-4 h-px bg-[#212D34]" />
        <p className="st-dateline folio flex flex-wrap justify-between gap-2 py-2 text-[#212D34]/70"><span>Thiruvananthapuram</span><span>NADI Foundation</span><span>Kerala</span></p>
        <div className="st-rule h-[3px] bg-[#212D34]" />
        <div className="mt-8 grid gap-6 sm:grid-cols-3 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:gap-0 lg:divide-x lg:divide-[#212D34]/25">
          <p className="st-intro text-[16.5px] leading-[1.65] first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-[3.4rem] first-letter:leading-[0.8] first-letter:text-[#A84E42] sm:col-span-3 lg:col-span-1 lg:pr-8">{intro}</p>
          {cols.map(([p, cap]) => (
            <figure key={cap} className="st-col lg:px-8">
              <div className="relative">
                <div className="st-plate aspect-[4/3] overflow-hidden"><Img photo={p} sizes="(min-width:640px) 28vw, 92vw" /></div>
                <span aria-hidden="true" className="st-roller pointer-events-none invisible absolute -inset-x-1.5 top-0 h-2.5 -translate-y-1/2 rounded-full bg-[#212D34] shadow-[0_6px_10px_rgba(33,45,52,.35)]" />
              </div>
              <figcaption className="mt-2 text-[12.5px] font-semibold text-[#212D34]/70">{cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Shell>
  )
}

/* ─────────────── Gallery · a contact sheet ─────────────── */
const SHEET = [
  photos.kappinessGarden, photos.ekatvaConvocation, photos.girlChildVolunteers, photos.prabodhiniClass,
  photos.kappinessReading, photos.navCaregivers, photos.campus, photos.ekatvaDriving,
  photos.mindfulness, photos.sandSculpture, photos.learningPlay, photos.ekatvaBeautician,
]
export function GalleryHead({ crumbs, eyebrow, title, intro, next = '#F7F5EF' }) {
  const ref = useRef(null)
  useEntrance(ref, (tl) => {
    tl.from('.gl-frame', { autoAlpha: 0, scale: 0.9, duration: 0.8, stagger: { each: 0.06, from: 'random' } }, 0.3)
      .fromTo('.gl-frame img', { filter: 'grayscale(1) brightness(1.6)' }, { filter: 'grayscale(0) brightness(1)', duration: 1.4, stagger: { each: 0.06, from: 'random' } }, 0.4)
  })
  return (
    <Shell innerRef={ref} next={next} seed={37} className="bg-[#183D31] pb-[clamp(48px,6vw,88px)] pt-[clamp(104px,14svh,150px)] text-[#F7F5EF]">
      <div className="frame grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <Crumbs crumbs={crumbs} eyebrow={eyebrow} tone="text-[#F7F5EF]/65" accent="text-[#E9D47E]" hover="hover:text-white" />
          <Title title={title} className="mt-6" accent="text-[#E9D47E]" />
          <p className="pg-in mt-6 max-w-[34rem] text-[16.5px] leading-[1.65] text-[#F7F5EF]/80">{intro}</p>
        </div>
        <div className="lg:col-span-8">
          <div className="rounded-[6px] bg-[#10291F] p-3 sm:p-4">
            <div aria-hidden="true" className="h-2.5 [background-image:repeating-linear-gradient(to_right,#F7F5EF33_0,#F7F5EF33_10px,transparent_10px,transparent_22px)]" />
            <ul className="my-3 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
              {SHEET.map((p, i) => (
                <li key={p.src} className="gl-frame group relative">
                  <div className="aspect-[4/3] overflow-hidden"><Img photo={p} sizes="(min-width:1024px) 14vw, 30vw" className="transition duration-500 group-hover:scale-105" /></div>
                  <span aria-hidden="true" className="mt-1 block font-mono text-[10px] text-[#E9D47E]/70">{String(i + 1).padStart(2, '0')}A</span>
                </li>
              ))}
            </ul>
            <div aria-hidden="true" className="h-2.5 [background-image:repeating-linear-gradient(to_right,#F7F5EF33_0,#F7F5EF33_10px,transparent_10px,transparent_22px)]" />
          </div>
        </div>
      </div>
    </Shell>
  )
}

/* ─────────────── Team · polaroids ─────────────── */
export function TeamHead({ crumbs, eyebrow, title, intro, next = '#F7F5EF' }) {
  const ref = useRef(null)
  useEntrance(ref, (tl) => tl.from('.tm-card', { x: (i) => (1 - i) * 120, y: 60, rotate: 0, autoAlpha: 0, duration: 1.2, stagger: 0.14, ease: 'back.out(1.3)' }, 0.4))
  const people = [leadership.director, ...leadership.cofounders]
  const tilt = [-5, 2, 6]
  return (
    <Shell innerRef={ref} next={next} seed={38} className="bg-[#B8C5B2] pb-[clamp(56px,7vw,96px)] pt-[clamp(104px,14svh,150px)] text-[#183D31]">
      <div className="frame grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <Crumbs crumbs={crumbs} eyebrow={eyebrow} tone="text-[#183D31]/70" accent="text-[#A84E42]" hover="hover:text-[#183D31]" />
          <Title title={title} className="mt-6 text-[#183D31]" accent="text-[#164B72]" />
          <p className="pg-in mt-6 max-w-[34rem] text-[16.5px] leading-[1.65] text-[#183D31]/85">{intro}</p>
        </div>
        <ul className="flex justify-center gap-[3%] lg:col-span-7">
          {people.map((p, i) => (
            <li key={p.name} className={`tm-card w-[32%] max-w-[220px] ${i === 1 ? 'mt-10' : ''}`} style={{ rotate: `${tilt[i]}deg`, zIndex: 3 - i }}>
              <figure className="bg-[#FBFAF6] p-2 pb-3 shadow-[0_14px_30px_rgba(24,61,49,.28)] transition-transform duration-500 hover:-translate-y-2 hover:rotate-0 sm:p-3 sm:pb-4">
                <div className="aspect-[4/5] overflow-hidden"><Img photo={p.photo} sizes="(min-width:1024px) 16vw, 32vw" /></div>
                <figcaption className="mt-2 sm:mt-3">
                  <span className="display block text-[clamp(.95rem,1.6vw,1.3rem)] leading-tight">{p.name}</span>
                  <span className="block text-[11px] font-semibold text-[#183D31]/65 sm:text-[12px]">{p.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  )
}

/* ─────────────── Donate · a coral appeal with a turning seal ─────────────── */
export function DonateHead({ crumbs, eyebrow, title, intro, children, next = '#F7F5EF' }) {
  const ref = useRef(null)
  useEntrance(ref, (tl) => {
    tl.from('.dn-photo', { clipPath: 'circle(0% at 50% 50%)', duration: 1.6, ease: 'expo.inOut' }, 0.2)
      .from('.dn-photo img', { scale: 1.3, duration: 2 }, 0.2)
      .from('.dn-seal', { autoAlpha: 0, scale: 0.6, duration: 1, ease: 'back.out(1.6)' }, 0.9)
    gsap.to('.dn-seal-text', { rotate: 360, duration: 30, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
  })
  return (
    <Shell innerRef={ref} next={next} seed={39} className="bg-[#E99A91] pb-[clamp(56px,7vw,96px)] pt-[clamp(104px,14svh,150px)] text-[#183D31]">
      <div className="frame grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Crumbs crumbs={crumbs} eyebrow={eyebrow} tone="text-[#183D31]/75" accent="text-[#164B72]" hover="hover:text-[#183D31]" />
          <Title title={title} className="mt-6 text-[#183D31]" accent="text-[#164B72]" />
          <p className="pg-in mt-6 max-w-[36rem] text-[16.5px] leading-[1.65] text-[#183D31]/85 sm:text-[17.5px]">{intro}</p>
          {children && <div className="pg-in mt-7">{children}</div>}
        </div>
        <div className="relative mx-auto w-[min(78vw,360px)] lg:col-span-4 lg:col-start-9 lg:w-full lg:max-w-[380px]">
          <div className="dn-photo aspect-square overflow-hidden rounded-full [clip-path:circle(50%_at_50%_50%)]"><Img photo={photos.learningPlay} sizes="380px" /></div>
          <svg aria-hidden="true" viewBox="0 0 200 200" className="dn-seal absolute -bottom-4 -left-4 h-[42%] w-[42%] drop-shadow-md">
            <circle cx="100" cy="100" r="98" fill="#E9D47E" />
            <defs><path id="dn-ring" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" /></defs>
            <g className="dn-seal-text"><text fill="#183D31" fontSize="17" fontWeight="800" letterSpacing="3.4" fontFamily="Manrope, sans-serif">
              <textPath href="#dn-ring">12A &amp; 80G CERTIFIED · NADI FOUNDATION ·</textPath></text></g>
            <circle cx="100" cy="100" r="28" fill="#183D31" />
          </svg>
        </div>
      </div>
    </Shell>
  )
}
