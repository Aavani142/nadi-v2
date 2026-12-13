import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { gsap, useGsap } from '../../lib/gsap.js'
import { Img, PillLink, SdgChips, StepPath } from '../ui.jsx'
import KeralaMapSVG from '../keralamap/KeralaMapSVG.jsx'
import { PROJECTS } from '../../data/projects.js'
import { contact, ctas, focusAreas, frameworks, impact, initiatives, photos, press, sdgColors, sdgNames, stories } from '../../data/nadi.js'
import { network, partners } from '../../data/network.js'
import { LOCATIONS } from '../../data/mapStories.js'
import { EVENTS, STATUS_LABEL, resolveStatus } from '../../data/events.js'
import { dateParts } from '../events/eventUtils.jsx'

/**
 * Sections that belong to one inner page each — plain, readable layouts (lists, tables, directories,
 * timelines) rather than the landing's showpieces. Motion is limited to a soft fade as things arrive.
 * Every fact comes from the data files.
 */

/* ── shared, quiet pieces ── */
/** Marks an element for the section's soft fade-in (a ScrollTrigger, so a fast scroll past it still reveals it). */
function Reveal({ as: Tag = 'div', className = '', children }) {
  return <Tag data-fade className={className}>{children}</Tag>
}

export function Block({ id, ground = 'ivory', className = '', children, label }) {
  const ref = useRef(null)
  useGsap(ref, () => {
    gsap.utils.toArray(ref.current.querySelectorAll('[data-fade]')).forEach((el) => {
      gsap.from(el, { y: 18, autoAlpha: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } })
    })
  })
  const g = {
    ivory: 'g-ivory', white: 'bg-white text-fg', sage: 'bg-[#B8C5B2] text-[#183D31]', forest: 'bg-[#183D31] text-[#F7F5EF]',
    blue: 'bg-[#164B72] text-[#F7F5EF]', paper: 'bg-[#EFEBE0] text-fg', aqua: 'bg-[#A8D8D0] text-[#183D31]',
  }[ground]
  return <section ref={ref} id={id} aria-labelledby={label} className={`relative py-[clamp(56px,8vw,104px)] ${g} ${className}`}>{children}</section>
}

export function Head({ id, kicker, title, intro, dark = false, className = '' }) {
  return (
    <Reveal className={`grid gap-5 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="lg:col-span-7">
        {kicker && <p className={`flex items-center gap-2.5 font-serif text-[17px] italic ${dark ? 'text-[#E9D47E]' : 'text-accent'}`}><span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-current opacity-70" />{kicker}</p>}
        <h2 id={id} className={`display fs-h2 mt-3 leading-[1.02] ${dark ? '' : 'text-heading'}`}>{title}</h2>
      </div>
      {intro && <p className={`max-w-[46ch] text-[16px] leading-[1.65] lg:col-span-5 ${dark ? 'text-[#F7F5EF]/75' : 'text-fg/75'}`}>{intro}</p>}
    </Reveal>
  )
}

const fmtEvent = (e) => dateParts(e.date)?.full || e.dateLabel || ''

/* ═══════════════════════════ OUR WORK ═══════════════════════════ */

/** The five projects as a directory: one row each, with a small photograph, the essentials and a link. */
export function ProjectDirectory() {
  return (
    <Block id="projects" label="projects-title">
      <div className="frame">
        <Head id="projects-title" kicker="Projects" title="Five projects, one page each" intro="Each project has its own page with its full story, photographs, events and Instagram." />
        <ul className="mt-12 border-t border-heading/15">
          {PROJECTS.map((p) => (
            <Reveal as="li" key={p.slug} className="border-b border-heading/15">
              <Link to={`/work/${p.slug}`} className="group grid gap-5 py-7 sm:grid-cols-[180px_1fr] lg:grid-cols-[220px_1fr_260px] lg:gap-8">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[14px]">
                  <Img photo={p.photos[0][0]} sizes="(min-width:1024px) 220px, (min-width:640px) 180px, 92vw" className="transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-0 top-0 h-full w-1.5" style={{ background: p.ground }} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 items-center rounded-[8px] border border-heading/10 bg-white px-1.5"><img src={p.logo} alt="" className="h-7 w-auto" /></span>
                    <h3 className="display text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none text-heading transition-colors group-hover:text-accent">{p.name}</h3>
                  </div>
                  <p className="mt-2 text-[14.5px] font-semibold text-fg/70">{p.focus}</p>
                  <p className="mt-3 line-clamp-3 max-w-[62ch] text-[15.5px] leading-[1.65] text-fg/80">{p.lede}</p>
                </div>
                <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-1">
                  {p.place && <p className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-fg/70"><MapPin size={14} aria-hidden="true" />{p.place}</p>}
                  {p.stats?.[0] && <p className="text-[13.5px] leading-snug text-fg/75"><span className="display text-[1.6rem] text-heading">{p.stats[0].v}{p.stats[0].s}</span> {p.stats[0].l}</p>}
                  <SdgChips list={p.sdgs} />
                  <span className="mt-auto inline-flex items-center gap-2 text-[14px] font-bold text-heading">View project <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </Block>
  )
}

/** The three areas as a plain three-column overview. */
export function AreasOverview() {
  const bar = { 'mental-health': '#E99A91', education: '#E9D47E', community: '#A8D8D0' }
  return (
    <Block id="areas" ground="paper" label="areas-title">
      <div className="frame">
        <Head id="areas-title" kicker="Focus areas" title="Three areas of work" />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {focusAreas.map((a, k) => (
            <Reveal as="li" key={a.id} className="flex flex-col rounded-[18px] bg-white p-6">
              <span className="h-1.5 w-12 rounded-full" style={{ background: bar[a.id] }} aria-hidden="true" />
              <h3 className="display mt-5 text-[1.7rem] leading-tight text-heading">{a.title}</h3>
              {a.sub && <p className="mt-1 text-[13px] font-bold text-accent">{a.sub}</p>}
              <p className="mt-3 text-[15px] leading-[1.65] text-fg/80">{a.text}</p>
              <p className="eyebrow mt-6 text-fg/55">Projects</p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {a.initiatives.map((key) => {
                  const p = PROJECTS.find((x) => x.key === key)
                  return <li key={key}><Link to={`/work/${p.slug}`} className="text-[14.5px] font-bold text-heading underline decoration-heading/25 underline-offset-4 hover:decoration-heading">{initiatives[key].name}</Link></li>
                })}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </Block>
  )
}

/** Where NADI works: a still map and a table of places. */
export function PlacesTable() {
  return (
    <Block id="where" ground="forest" label="where-title">
      <div className="frame grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Head id="where-title" kicker="Where we work" title="Four districts of Kerala" dark className="!block" />
          <KeralaMapSVG locations={LOCATIONS} labels={false} compact className="mx-auto mt-8 block h-[clamp(240px,40vw,380px)] w-auto" />
          <Link to={{ pathname: '/', hash: '#places' }} className="mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-[#E9D47E] hover:text-white">Explore the interactive map <ArrowRight size={15} /></Link>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <table className="w-full text-left text-[14.5px]">
            <caption className="sr-only">Places where NADI Foundation works</caption>
            <thead><tr className="border-b border-[#F7F5EF]/25 text-[12px] font-bold uppercase tracking-[0.12em] text-[#F7F5EF]/60"><th className="py-3 pr-4 font-bold">Place</th><th className="py-3 pr-4 font-bold">District</th><th className="hidden py-3 font-bold sm:table-cell">What happens there</th></tr></thead>
            <tbody>
              {LOCATIONS.map((l) => (
                <tr key={l.id} className="border-b border-[#F7F5EF]/15 align-top">
                  <td className="py-4 pr-4 font-bold">{l.name}{l.hq && <span className="ml-2 rounded-full bg-[#E9D47E] px-2 py-0.5 text-[11px] text-[#183D31]">HQ</span>}</td>
                  <td className="py-4 pr-4 text-[#F7F5EF]/75">{l.district}</td>
                  <td className="hidden py-4 leading-snug text-[#F7F5EF]/75 sm:table-cell">{l.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Block>
  )
}

/** Which Sustainable Development Goals each project works towards, as a matrix. */
export function GoalsMatrix() {
  const goals = [...new Set(PROJECTS.flatMap((p) => p.sdgs))].sort((a, b) => a - b)
  const [hot, setHot] = useState({ r: -1, c: -1 })
  const ref = useRef(null)
  useGsap(ref, () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 78%', once: true } })
    tl.from(ref.current.querySelectorAll('.gm-tile'), { y: -24, rotate: (i) => (i % 2 ? 6 : -6), autoAlpha: 0, duration: 0.8, ease: 'expo.out', stagger: 0.05 })
      .from(ref.current.querySelectorAll('.gm-row'), { autoAlpha: 0, x: -16, duration: 0.6, ease: 'power2.out', stagger: 0.08 }, 0.3)
      .from(ref.current.querySelectorAll('.gm-dot'), { scale: 0, duration: 0.5, ease: 'back.out(2.4)', stagger: 0.04 }, 0.6)
  })
  const off = () => setHot({ r: -1, c: -1 })
  return (
    <Block id="goals" label="goals-title">
      <div className="frame">
        <Head id="goals-title" kicker="Global goals" title="Projects and the SDGs" intro="The Sustainable Development Goals printed beside each project in NADI's pamphlet. Point at a goal or a project to follow its line." />
        <div ref={ref} className="-mx-5 mt-6 overflow-x-auto overscroll-x-contain pb-2 pl-0 pt-6 [scrollbar-width:thin] sm:mx-0" onMouseLeave={off}>
          <table className="w-full min-w-[620px] border-separate sm:min-w-[880px] border-spacing-0 text-left text-[14px]">
            <thead>
              <tr>
                <th className="sticky left-0 z-20 w-[118px] bg-[#F7F5EF] pb-4 pl-5 pr-3 align-bottom text-[13px] font-semibold text-fg/55 sm:w-[200px] sm:pl-0 sm:pr-4">Project</th>
                {goals.map((g, c) => {
                  const n = PROJECTS.filter((p) => p.sdgs.includes(g)).length
                  return (
                    <th key={g} scope="col" className="w-[10.5%] px-1.5 pb-4 align-bottom" onMouseEnter={() => setHot({ r: -1, c })}>
                      <span className="gm-tile block"><span className={`mx-auto flex aspect-square w-full max-w-[112px] flex-col justify-between p-1.5 text-left sm:p-2.5 text-white transition-transform duration-300 ${hot.c === c ? '-translate-y-1.5' : ''}`}
                        style={{ background: sdgColors[g], opacity: hot.c >= 0 && hot.c !== c ? 0.45 : 1 }}>
                        <span className="flex items-baseline gap-1 leading-none"><span className="text-[9.5px] font-bold opacity-85">SDG</span><span className="font-display text-[1.4rem] leading-none sm:text-[1.9rem]">{g}</span></span>
                        <span className="text-[9px] font-semibold leading-[1.15] sm:text-[11px]">{sdgNames[g]}</span>
                      </span></span>
                      <span className="mt-2 block text-center text-[11.5px] font-semibold text-fg/55">{n} {n === 1 ? 'project' : 'projects'}</span>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {PROJECTS.map((p, r) => (
                <tr key={p.slug} className="gm-row" onMouseEnter={() => setHot({ r, c: -1 })}>
                  <th scope="row" className={`sticky left-0 z-10 border-t border-heading/12 bg-[#F7F5EF] py-3.5 pl-5 pr-3 shadow-[8px_0_12px_-10px_rgba(33,45,52,.35)] transition-colors sm:pl-0 sm:pr-4 sm:shadow-none ${hot.r === r ? 'bg-[#EDEDE8]' : ''}`}>
                    <Link to={`/work/${p.slug}`} className="inline-flex items-center gap-2 text-[13px] font-bold leading-tight text-heading hover:text-accent sm:text-[14px]">
                      <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: p.ground, boxShadow: 'inset 0 0 0 1px rgba(33,45,52,.25)' }} />{p.name}
                    </Link>
                  </th>
                  {goals.map((g, c) => {
                    const yes = p.sdgs.includes(g)
                    const on = hot.r === r || hot.c === c
                    return (
                      <td key={g} className="border-t border-heading/12 py-3.5 text-center transition-colors" onMouseEnter={() => setHot({ r, c })}
                        style={{ background: hot.c === c ? `${sdgColors[g]}14` : hot.r === r ? 'rgba(22,75,114,.05)' : undefined }}>
                        {yes
                          ? <span className="gm-dot mx-auto block w-fit"><span className={`block h-4 w-4 transition-transform duration-300 ${on ? 'scale-125' : ''}`} style={{ background: sdgColors[g] }} title={`${p.name} · SDG ${g}`}><span className="sr-only">Yes</span></span></span>
                          : <span className="mx-auto block h-px w-3 bg-fg/20"><span className="sr-only">No</span></span>}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link to="/sdgs" className="mt-8 inline-flex items-center gap-2 text-[14px] font-bold text-heading hover:text-accent">More about the goals <ArrowRight size={15} /></Link>
      </div>
    </Block>
  )
}

/* ═══════════════════════════ RESEARCH ═══════════════════════════ */

export function ResearchMethod() {
  const y = initiatives.yfa
  return (
    <Block id="method" label="method-title">
      <div className="frame">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="flex items-center gap-2.5 font-serif text-[17px] italic text-accent"><span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-current opacity-70" />How it works</p>
            <h2 id="method-title" className="display fs-h2 mt-3 leading-[1.02] text-heading">From learning to impact</h2>
            <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.65] text-fg/75">{y.body}</p>
          </Reveal>
          <div className="lg:col-span-7">
            <StepPath steps={y.flow} label="Youth for Action learning journey" className="!max-w-[680px] lg:ml-auto" />
            <p className="mt-4 text-[12.5px] text-fg/55 lg:text-right">Youth for Action learning journey, Annual Report 2025–2026.</p>
          </div>
        </div>
      </div>
    </Block>
  )
}

export function YfaFigures() {
  return (
    <Block id="figures" ground="paper" label="figures-title">
      <div className="frame">
        <Head id="figures-title" kicker={impact.yfa.context} title="The year in figures" intro={`${impact.yfa.note}. Source: NADI Foundation Annual Report 2025–2026.`} />
        <dl className="mt-10 grid grid-cols-2 border-l border-t border-heading/15 lg:grid-cols-3">
          {impact.yfa.items.map((x) => (
            <Reveal key={x.l} className="border-b border-r border-heading/15 p-5 sm:p-7">
              <dd className="display text-[clamp(2rem,4vw,3rem)] leading-none text-heading">{x.v.toLocaleString('en-IN')}{x.s}</dd>
              <dt className="mt-2 text-[14px] leading-snug text-fg/75">{x.l}</dt>
            </Reveal>
          ))}
        </dl>
      </div>
    </Block>
  )
}

export function FieldLog() {
  const list = EVENTS.filter((e) => e.category === 'research' || e.initiative === 'yfa')
  return (
    <Block id="field-log" label="log-title">
      <div className="frame">
        <Head id="log-title" kicker="Field log" title="Recent field activity" />
        <ul className="mt-10 border-t border-heading/15">
          {list.map((e) => (
            <Reveal as="li" key={e.id} className="grid gap-2 border-b border-heading/15 py-5 sm:grid-cols-[160px_1fr_auto] sm:gap-6">
              <p className="text-[13px] font-bold text-accent">{fmtEvent(e)}<span className="block font-semibold text-fg/55">{STATUS_LABEL[resolveStatus(e)]}</span></p>
              <div>
                <h3 className="text-[17px] font-extrabold leading-snug text-heading">{e.title}</h3>
                <p className="mt-1 max-w-[70ch] text-[14.5px] leading-relaxed text-fg/75">{e.description}</p>
              </div>
              {e.instagram && <a href={e.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 self-start text-[13.5px] font-bold text-heading hover:text-accent">Instagram <ArrowUpRight size={14} /></a>}
            </Reveal>
          ))}
        </ul>
      </div>
    </Block>
  )
}

/* ═══════════════════════════ NETWORK ═══════════════════════════ */

/** One band per group of collaborators, like the sections of an annual report: the group's name and count
 *  held at the side, its members listed beside it, and the logos the report prints, where they exist. */
const TONE = { public: '#E9D47E', institutions: '#A8D8D0', media: '#E99A91' }
export function SectorBands() {
  const logoOf = Object.fromEntries(partners.filter((p) => p.name).map((p) => [p.name, p.logo]))
  return (
    <Block id="sectors" label="sectors-title">
      <div className="frame">
        <Head id="sectors-title" kicker="Directory" title="Who we work with" intro="Listed under the Annual Report's own headings. Logos are shown where the report prints them." />
        <div className="mt-12 grid gap-6">
          {network.map((g) => {
            const names = [...g.names].sort((a, b) => a.localeCompare(b))
            const withLogo = names.filter((n) => logoOf[n])
            return (
              <Reveal key={g.id}>
                <article id={`sector-${g.id}`} className="scroll-mt-24 overflow-hidden rounded-[22px] bg-white lg:grid lg:grid-cols-[300px_1fr]">
                  <header className="p-6 sm:p-8" style={{ background: TONE[g.id] }}>
                    <p className="display text-[clamp(3rem,5vw,4rem)] leading-none text-[#183D31]">{names.length}</p>
                    <h3 className="mt-3 display text-[1.6rem] leading-tight text-[#183D31]">{g.title}</h3>
                    <p className="mt-2 text-[14px] leading-snug text-[#183D31]/75">{g.note}</p>
                  </header>
                  <div className="p-6 sm:p-8">
                    {withLogo.length > 0 && (
                      <ul className="mb-6 flex flex-wrap gap-2" aria-label={`${g.title}: logos`}>
                        {withLogo.map((n) => (
                          <li key={n} title={n} className="grid h-14 w-20 place-items-center rounded-[10px] border border-heading/10 bg-white p-1.5">
                            <img src={logoOf[n]} alt={n} loading="lazy" className="max-h-10 max-w-full object-contain grayscale transition hover:grayscale-0" />
                          </li>
                        ))}
                      </ul>
                    )}
                    <ul className="columns-1 gap-8 sm:columns-2 xl:columns-3">
                      {names.map((n) => (
                        <li key={n} className="flex break-inside-avoid items-center gap-2.5 border-b border-heading/10 py-2 text-[14.5px] font-semibold text-heading">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: TONE[g.id] === '#E9D47E' ? '#B89A2E' : TONE[g.id] }} aria-hidden="true" />{n}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Block>
  )
}

export function PartnerWays() {
  const list = frameworks.filter((f) => f.cta === 'partner')
  return (
    <Block id="partner" ground="blue" label="partner-title">
      <div className="frame">
        <Head id="partner-title" kicker="Partner with us" title="Ways to work together" dark />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {list.map((f) => (
            <li key={f.k} className="grid grid-cols-[96px_1fr] gap-5 rounded-[18px] border border-[#F7F5EF]/20 p-5">
              <div className="aspect-square overflow-hidden rounded-[12px]"><Img photo={f.photo} sizes="96px" /></div>
              <div>
                <h3 className="display text-[1.45rem] leading-tight">{f.k}</h3>
                <p className="mt-1 text-[12.5px] font-bold text-[#E9D47E]">{f.for}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#F7F5EF]/75">{f.text}</p>
                <a href={ctas.partner.href} className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-bold hover:text-[#E9D47E]"><Mail size={15} />Write to us</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

/* ═══════════════════════════ STORIES ═══════════════════════════ */

export function StoryIndex() {
  const all = [stories.featured, ...stories.grid]
  return (
    <Block id="journal" label="journal-title">
      <div className="frame">
        <Head id="journal-title" kicker="Journal" title="Stories from the field" />
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {all.map((s, k) => (
            <Reveal as="li" key={s.title}>
              <article>
                <div className="aspect-[3/2] overflow-hidden rounded-[14px]"><Img photo={s.photo} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" /></div>
                <p className="mt-4 text-[12.5px] font-bold text-accent">{s.tag}</p>
                <h3 className="display mt-1 text-[1.5rem] leading-tight text-heading">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-fg/75">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </Block>
  )
}

export function PressList() {
  return (
    <Block id="press" ground="paper" label="press-title">
      <div className="frame grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Head id="press-title" kicker="Press" title="Covered by" className="!block" />
          <ul className="mt-6 border-t border-heading/15">
            {press.outlets.map((o) => <li key={o} className="border-b border-heading/15 py-3 font-display text-[1.25rem] text-heading">{o}</li>)}
          </ul>
          <p className="mt-3 text-[12.5px] text-fg/55">Annual Report 2025–2026, pp. 33–35.</p>
        </div>
        <ul className="grid grid-cols-2 gap-4 lg:col-span-7 lg:col-start-6">
          {press.clippings.map((c) => (
            <Reveal as="li" key={c.src}>
              <div className="aspect-[4/5] overflow-hidden rounded-[10px] bg-white p-2"><Img photo={c} sizes="(min-width:1024px) 26vw, 45vw" className="rounded-[6px] object-top" /></div>
              <p className="mt-2 text-[13px] font-semibold leading-snug text-fg/70">{c.alt}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Block>
  )
}

export function EventsTimeline() {
  const order = { upcoming: 0, ongoing: 1, completed: 2 }
  const list = [...EVENTS].map((e) => ({ ...e, st: resolveStatus(e) })).sort((a, b) => (order[a.st] ?? 3) - (order[b.st] ?? 3) || (b.date || '').localeCompare(a.date || ''))
  return (
    <Block id="events" label="events-title">
      <div className="frame">
        <Head id="events-title" kicker="Events" title="Timeline" intro="Field research, trainings, webinars, dialogues and milestones, as NADI has posted them." />
        <ol className="relative mt-12 border-l-2 border-heading/15 pl-6 sm:pl-10">
          {list.map((e) => (
            <Reveal as="li" key={e.id} className="relative pb-10 last:pb-0">
              <span className={`absolute -left-[33px] top-1.5 h-4 w-4 rounded-full border-4 border-[#F7F5EF] sm:-left-[49px] ${e.st === 'completed' ? 'bg-fg/35' : 'bg-accent'}`} aria-hidden="true" />
              <div className="grid gap-4 md:grid-cols-[1fr_200px] md:gap-8">
                <div>
                  <p className="text-[13px] font-bold text-accent">{fmtEvent(e)} · {STATUS_LABEL[e.st]}</p>
                  <h3 className="display mt-1 text-[1.45rem] leading-tight text-heading">{e.title}</h3>
                  <p className="mt-2 max-w-[66ch] text-[15px] leading-[1.65] text-fg/75">{e.description}</p>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px] font-semibold text-fg/60">
                    {e.location && <span className="inline-flex items-center gap-1"><MapPin size={13} />{e.location}</span>}
                    {e.instagram && <a href={e.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-heading hover:text-accent">Instagram post <ArrowUpRight size={13} /></a>}
                  </div>
                </div>
                {e.image && <div className="aspect-[4/3] overflow-hidden rounded-[12px] md:order-none"><Img photo={e.image} sizes="200px" /></div>}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Block>
  )
}

/* ═══════════════════════════ GALLERY ═══════════════════════════ */

export function AlbumsByProject() {
  return (
    <Block id="albums" ground="paper" label="albums-title">
      <div className="frame">
        <Head id="albums-title" kicker="Albums" title="Photographs by project" />
        <div className="mt-10 grid gap-10">
          {PROJECTS.map((p) => (
            <Reveal key={p.slug}>
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-heading/15 pb-3">
                <h3 className="display text-[1.6rem] leading-none text-heading">{p.name} <span className="font-sans text-[13px] font-semibold text-fg/55">{p.photos.length} photographs</span></h3>
                <Link to={`/work/${p.slug}`} className="inline-flex items-center gap-1.5 text-[14px] font-bold text-heading hover:text-accent">Project page <ArrowRight size={15} /></Link>
              </div>
              <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                {p.photos.map(([ph, cap]) => (
                  <li key={ph.src}>
                    <figure>
                      <div className="aspect-square overflow-hidden rounded-[10px]"><Img photo={ph} sizes="(min-width:1024px) 12vw, 30vw" /></div>
                      <figcaption className="mt-1 truncate text-[11.5px] text-fg/60">{cap}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Block>
  )
}

/* ═══════════════════════════ TEAM ═══════════════════════════ */

export function TeamFacts() {
  const [beneficiaries, volunteers, staff] = impact.profile.items
  const rows = [staff, volunteers, beneficiaries]
  return (
    <Block id="numbers" label="numbers-title">
      <div className="frame">
        <Head id="numbers-title" kicker={impact.profile.context} title="The size of the team" intro="Figures from the organisation profile in the Annual Report 2025–2026." />
        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {rows.map((x, k) => (
            <Reveal key={x.l} className="rounded-[18px] bg-white p-6">
              <dd className="display text-[clamp(2.6rem,5vw,3.8rem)] leading-none text-heading">{x.v.toLocaleString('en-IN')}{x.s}</dd>
              <dt className="mt-2 border-t border-heading/15 pt-3 text-[15px] font-semibold text-fg/75">{x.l}</dt>
            </Reveal>
          ))}
        </dl>
      </div>
    </Block>
  )
}

export function JoinTeam() {
  const v = frameworks.find((f) => f.cta === 'volunteer')
  return (
    <Block id="join" ground="sage" label="join-title">
      <div className="frame grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow text-[#A84E42]">{v.for}</p>
          <h2 id="join-title" className="display fs-h2 mt-3 leading-[1.02]">Join the team</h2>
          <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.65] text-[#183D31]/85">{v.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <PillLink href={ctas.volunteer.href} variant="forest">Volunteer with NADI</PillLink>
            <PillLink href={`tel:+91${contact.phone}`} variant="ghost-ink"><Phone size={15} className="mr-1 inline" />{contact.phoneDisplay}</PillLink>
          </div>
        </div>
        <ul className="grid grid-cols-3 gap-3 lg:col-span-5 lg:col-start-8">
          {[photos.volunteersMural, photos.girlChildVolunteers, photos.navTaskForce].map((p) => (
            <li key={p.src} className="aspect-[3/4] overflow-hidden rounded-[14px]"><Img photo={p} sizes="(min-width:1024px) 12vw, 30vw" /></li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
