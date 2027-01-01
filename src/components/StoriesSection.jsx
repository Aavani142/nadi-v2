// Stories: featured field stories, press coverage and NADI's public social channels.
import { ArrowUpRight, Instagram } from 'lucide-react'
import { stories, press, instagramPosts, contact, initiatives } from '../data/nadi.js'
import { useRef } from 'react'
import { Reveal } from '../lib/Motion.jsx'
import { gsap, useGsap } from '../lib/gsap.js'
import { Eyebrow, Img, PillLink } from './ui.jsx'
import { Folio } from './thread/ThreadHead.jsx'
import PressReview from './press/PressReview.jsx'

/** A clipping pinned to the board: a print, its tag, a headline and a few lines. */
const TILT = [-2.2, 1.6, -1, 2.4, -1.8]
function Clipping({ s, k }) {
  return (
    <li className="st-card w-[78vw] max-w-[340px] shrink-0 snap-center sm:w-auto sm:max-w-none" style={{ '--t': `${TILT[k % TILT.length]}deg` }}>
      <article className="relative h-full bg-[#FBFAF6] p-3 pb-6 shadow-[0_22px_40px_-26px_rgba(40,28,16,.55)] transition-transform duration-500 ease-out [transform:rotate(var(--t))] hover:[transform:rotate(0deg)_translateY(-6px)]">
        <span aria-hidden="true" className="absolute -top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rotate-[-3deg] bg-[#E9D47E]/70 shadow-sm" />
        <div className="aspect-[4/3] overflow-hidden"><Img photo={s.photo} sizes="(min-width:1024px) 26vw, (min-width:640px) 44vw, 78vw" /></div>
        <p className="eyebrow mt-4 px-1 text-accent">{s.tag}</p>
        <h3 className="display mt-2 px-1 text-[clamp(1.35rem,1.8vw,1.7rem)] leading-[1] text-heading">{s.title}</h3>
        <p className="mt-3 px-1 text-[14.5px] leading-[1.6] text-fg/75">{s.text}</p>
      </article>
    </li>
  )
}

function Social() {
  const handles = [
    { h: '@nadi.india', href: 'https://www.instagram.com/nadi.india/', d: 'NADI Foundation' },
    { h: '@kappi_ness', href: initiatives.kappiness.instagram, d: 'Kappiness' },
    { h: '@youth_4_action', href: initiatives.yfa.instagram, d: 'Youth for Action' },
    { h: '@navajeevana_', href: initiatives.navajeevana.instagram, d: 'Navajeevana' },
  ]
  return (
    <div className="frame mt-28 grid gap-14 border-t border-fg/10 pt-16 lg:mt-40 lg:grid-cols-12 lg:gap-8 lg:pt-20">
      <div className="lg:col-span-5">
        <Eyebrow>Follow the work</Eyebrow>
        <ul className="mt-8">
          {handles.map((x) => (
            <li key={x.h}>
              <a href={x.href} target="_blank" rel="noopener noreferrer" className="group flex items-baseline justify-between gap-4 border-b border-fg/10 py-4">
                <span className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-bold tracking-[-0.04em] transition-colors group-hover:text-accent">{x.h}</span>
                <span className="flex items-center gap-2 text-[12.5px] text-fg/50">{x.d}<ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </a>
            </li>
          ))}
          <li>
            <a href={contact.socials[2].href} target="_blank" rel="noopener noreferrer" className="group flex items-baseline justify-between gap-4 border-b border-fg/10 py-4">
              <span className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-bold tracking-[-0.04em] transition-colors group-hover:text-accent">Facebook</span>
              <span className="flex items-center gap-2 text-[12.5px] text-fg/50">{contact.socials[2].handle}<ArrowUpRight size={15} /></span>
            </a>
          </li>
        </ul>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <p className="eyebrow flex items-center gap-2 text-fg/50"><Instagram size={14} /> Recent public posts</p>
        <ol className="mt-6 grid gap-2 sm:grid-cols-2">
          {instagramPosts.map((p, k) => (
            <Reveal as="li" key={p.url} delay={k * 0.04}>
              <a href={p.url} target="_blank" rel="noopener noreferrer"
                className="group relative flex h-full items-center justify-between gap-4 overflow-hidden border border-heading/20 bg-paper px-5 py-4 transition-colors duration-300 hover:bg-heading hover:text-ivory">
                <span>
                  <span className="block text-[14px] font-semibold">@{p.account}</span>
                  <span className="mt-0.5 block text-[12.5px] opacity-60">{p.type} · {p.date}</span>
                </span>
                <ArrowUpRight size={18} className="shrink-0 opacity-50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </a>
            </Reveal>
          ))}
        </ol>
        <p className="mt-4 text-[12.5px] text-fg/60">Opens the original post on Instagram.</p>
      </div>
    </div>
  )
}

/**
 * Home: the year in one screen. The heading and the lead story's words on the left; on the right the
 * lead photograph, with the other stories pinned beneath it as small clippings (laptops; phones and
 * tablets keep to the lead story, the rest are on /stories).
 */
function StoriesScreen() {
  const f = stories.featured
  const ref = useRef(null)
  useGsap(ref, () => {
    gsap.fromTo('.st-img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.st-lead', start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.from('.st-card', { y: 40, autoAlpha: 0, rotate: (i) => (i % 2 ? 4 : -4), duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.st-board', start: 'top 92%', once: true } })
  })
  return (
    <section ref={ref} id="stories" className="g-ivory relative flex min-h-[100svh] items-center py-[clamp(40px,7svh,88px)]">
      <div className="frame grid w-full gap-x-12 gap-y-7 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 lg:row-start-1 lg:self-end">
          <Folio label="Stories from the field" />
          <h2 className="display mt-3 text-[clamp(2.3rem,4.4vw,4.4rem)] leading-[0.92] text-heading">What the year<br />looked like.</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-fg/75">Moments from the programmes: on the beach, in classrooms, in training halls and on the road.</p>
        </div>

        <div className="st-lead lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <div className="relative">
            <div className="paper-lift">
              <div className="paper-edge relative aspect-[16/10] overflow-hidden sm:aspect-[16/9] lg:aspect-auto lg:h-[min(42svh,500px)]">
                <div className="st-img absolute inset-x-0 -inset-y-[7%]"><Img photo={f.photo} sizes="(min-width:1024px) 56vw, 100vw" /></div>
              </div>
            </div>
            <span aria-hidden="true" className="absolute -top-3 left-[12%] h-6 w-24 rotate-[-4deg] bg-[#E9D47E]/70 shadow-sm" />
          </div>
          <ul className="st-board mt-7 hidden grid-cols-3 gap-6 lg:grid">
            {stories.grid.slice(0, 3).map((s, k) => (
              <li key={s.title} className="st-card" style={{ '--t': `${TILT[k % TILT.length] * 0.6}deg` }}>
                <article className="relative bg-[#FBFAF6] p-2.5 pb-4 shadow-[0_18px_32px_-22px_rgba(40,28,16,.55)] transition-transform duration-500 ease-out [transform:rotate(var(--t))] hover:[transform:rotate(0deg)_translateY(-4px)]">
                  <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-4 w-14 -translate-x-1/2 rotate-[-3deg] bg-[#E9D47E]/70 shadow-sm" />
                  <div className="aspect-[3/2] overflow-hidden"><Img photo={s.photo} sizes="18vw" /></div>
                  <p className="eyebrow mt-3 truncate px-0.5 !text-[10px] text-accent">{s.tag}</p>
                  <h3 className="display mt-1 px-0.5 text-[clamp(1rem,1.25vw,1.25rem)] leading-[1.05] text-heading">{s.title}</h3>
                </article>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 lg:row-start-2 lg:self-start">
          <p className="eyebrow text-accent">{f.tag}</p>
          <h3 className="display mt-2 text-[clamp(1.8rem,2.7vw,2.7rem)] leading-[0.95] text-heading">{f.title}</h3>
          <p className="mt-3 line-clamp-3 font-serif text-[clamp(1.05rem,1.3vw,1.25rem)] italic leading-[1.4] text-fg/85 lg:line-clamp-4">{f.text}</p>
          <div className="mt-6"><PillLink to="/stories" variant="ink">More stories, press &amp; updates</PillLink></div>
        </div>
      </div>
    </section>
  )
}

export default function StoriesSection({ full = false }) {
  const f = stories.featured
  const ref = useRef(null)
  useGsap(ref, () => {
    if (!full) return
    // the lead photograph drifts inside its torn sheet; the clippings are laid down one after another
    gsap.fromTo('.st-img', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.st-lead', start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.from('.st-card', { y: 70, autoAlpha: 0, rotate: (i) => (i % 2 ? 6 : -6), duration: 1.1, stagger: 0.09, ease: 'expo.out', scrollTrigger: { trigger: '.st-board', start: 'top 82%', once: true } })
  })
  if (!full) return <><StoriesScreen /><PressReview /></>
  return (
    <section ref={ref} id="stories" className="g-ivory relative pb-28 pt-20 sm:pt-28 lg:pb-36 lg:pt-32">
      <div className="frame">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Folio label="Stories from the field" />
            <h2 className="display mt-4 text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.9] text-heading">What the year<br />looked like.</h2>
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-fg/75 lg:col-span-4 lg:col-start-9 lg:pb-3">Moments from the programmes: on the beach, in classrooms, in training halls and on the road.</p>
        </div>

        {/* the lead story: a torn sheet of photograph, its words set beside it on the paper */}
        <article className="st-lead mt-12 grid items-center gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="relative lg:col-span-8">
            <div className="paper-lift">
              <div className="paper-edge relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
                <div className="st-img absolute inset-x-0 -inset-y-[9%]"><Img photo={f.photo} sizes="(min-width:1024px) 62vw, 100vw" /></div>
              </div>
            </div>
            <span aria-hidden="true" className="absolute -top-3 left-[12%] h-6 w-24 rotate-[-4deg] bg-[#E9D47E]/70 shadow-sm" />
          </div>
          <div className="lg:col-span-4">
            <p className="eyebrow text-accent">{f.tag}</p>
            <h3 className="display mt-3 text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[0.92] text-heading">{f.title}</h3>
            <p className="mt-5 font-serif text-[clamp(1.2rem,1.5vw,1.45rem)] italic leading-[1.4] text-fg/85">{f.text}</p>
          </div>
        </article>
      </div>

      {/* the other stories, pinned up as clippings — a swipeable row on phones */}
      <ul className="st-board frame mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-12 pt-4 sm:grid sm:pb-6 sm:snap-none sm:grid-cols-2 sm:gap-8 sm:overflow-visible lg:mt-24 lg:grid-cols-3 lg:gap-10 lg:[&>li:nth-child(3n+2)]:mt-12">
        {stories.grid.map((s, k) => <Clipping key={s.title} s={s} k={k} />)}
      </ul>

      <PressReview />
      <Social />
    </section>
  )
}
