import { useRef } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { focusAreas, initiatives } from '../data/nadi.js'
import { gsap, revealIn, useGsap } from '../lib/gsap.js'
import { scrollToInitiative, INITIATIVE_IDS } from './InitiativesSection.jsx'
import PaperBackdrop from './PaperBackdrop.jsx'
import { Folio } from './thread/ThreadHead.jsx'

/**
 * 03 · THREE CORE AREAS — told one at a time, down the page, with the thread drawing each one's sign
 * as you reach it: a brain for mental health, an open book for tribal education, people for community
 * development. Each area is a torn sheet of paper (its photograph) with its story beside it.
 * Phones: the drawing and the area's name side by side, then the photograph and the story.
 * Desktop: drawing · photograph · story, alternating sides down the page.
 */

function Chips({ area }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={`Initiatives in ${area.title}`}>
      {area.initiatives.map((key) => (
        <li key={key}>
          <a href={`#work-${INITIATIVE_IDS[key]}`} onClick={(e) => { e.preventDefault(); scrollToInitiative(INITIATIVE_IDS[key]) }}
            className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-heading/20 bg-paper px-4 text-[14px] font-semibold text-heading transition-colors hover:border-heading hover:bg-heading hover:text-ivory active:scale-[0.97]">
            {initiatives[key].name}
            <ArrowDownRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
        </li>
      ))}
    </ul>
  )
}

const CUT = ['cut-current', 'cut-stone', 'cut-bank']

function Area({ area, i }) {
  const flip = i % 2 === 1
  return (
    <article data-thread-row className="fa-row relative grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
      {/* phones: the drawing and the name, side by side */}
      <div className="flex items-end gap-5 lg:hidden">
        <span aria-hidden="true" className="display shrink-0 text-[clamp(5rem,26vw,8rem)] leading-[0.78]" style={{ color: 'transparent', WebkitTextStroke: '1.5px rgb(var(--c-accent))' }}>{area.n}</span>
        <div data-reveal>
          <p className="eyebrow text-accent">{area.n} {area.sub ? `· ${area.sub}` : ''}</p>
          <h3 className="display mt-2 text-[clamp(2rem,9vw,3.2rem)] leading-[0.92] text-heading">{area.title}</h3>
        </div>
      </div>

      {/* desktop: the drawing, on the outside edge */}
      <div className={`hidden lg:col-span-3 lg:flex lg:justify-center ${flip ? 'lg:order-3' : ''}`}>
        <span aria-hidden="true" data-parallax="40" className="display block text-[clamp(10rem,17vw,17rem)] leading-[0.8]" style={{ color: 'transparent', WebkitTextStroke: '1.5px rgb(var(--c-accent))' }}>{area.n}</span>
      </div>

      <figure className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
        <div data-reveal-img={flip ? 'right' : 'left'} className={`${CUT[i]} relative aspect-[4/3] overflow-hidden bg-surface lg:aspect-[5/4]`}>
          <img src={area.photo.src} srcSet={area.photo.srcSet} sizes="(min-width:1024px) 40vw, 92vw" alt={area.photo.alt} loading="lazy" decoding="async"
            className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <figcaption className="mt-3 text-[12.5px] text-fg/55">{area.caption}</figcaption>
      </figure>

      <div className={`lg:col-span-4 ${flip ? 'lg:order-1' : ''}`}>
        <div className="hidden lg:block" data-reveal>
          <p className="eyebrow text-accent">{area.n} {area.sub ? `· ${area.sub}` : ''}</p>
          <h3 className="display mt-3 text-[clamp(2.4rem,3.6vw,3.6rem)] leading-[0.92] text-heading">{area.title}</h3>
        </div>
        <p data-reveal className="text-[16px] leading-relaxed text-fg/75 lg:mt-5 lg:text-[17px]">{area.text}</p>
        <ul data-reveal className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-heading/60" aria-label="Focus">
          {area.keywords.map((k, j) => <li key={k} className="flex items-center gap-4">{j > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />}{k}</li>)}
        </ul>
        <div data-reveal className="mt-6"><Chips area={area} /></div>
      </div>
    </article>
  )
}

export default function FocusSection({ n = '03' }) {
  const ref = useRef(null)
  useGsap(ref, () => {
    gsap.from('.focus-line', { yPercent: 110, duration: 1.3, stagger: 0.1, scrollTrigger: { trigger: '.focus-head', start: 'top 80%', once: true } })
    revealIn(ref.current)
  })

  return (
    <section id="focus" ref={ref} aria-labelledby="focus-title" className="g-ivory relative pb-28 sm:pb-36">
      <PaperBackdrop tone="light" seed={5} />
      <div className="focus-head frame grid gap-6 pb-14 pt-24 sm:pt-32 lg:grid-cols-12 lg:items-end lg:pb-24 lg:pt-40">
        <div className="lg:col-span-8">
          <Folio n={n} label="What we work on" />
          <h2 id="focus-title" className="display mt-5 text-[clamp(2.9rem,12vw,7.2rem)] leading-[0.9] text-heading lg:text-[clamp(3rem,7vw,7.2rem)]">
            <span className="block overflow-hidden pb-[0.05em]"><span className="focus-line block">Three areas.</span></span>
            <span className="block overflow-hidden pb-[0.08em]"><span className="focus-line accent block">One collective purpose.</span></span>
          </h2>
        </div>
        <p data-reveal className="text-[16px] leading-relaxed text-fg/75 lg:col-span-4 lg:pb-3 lg:text-[17px]">
          NADI Foundation works towards meaningful social transformation through mental health, education and community development.
        </p>
      </div>

      <div className="frame grid gap-20 sm:gap-24 lg:gap-28">
        {focusAreas.map((a, i) => <Area key={a.id} area={a} i={i} />)}
      </div>
    </section>
  )
}
