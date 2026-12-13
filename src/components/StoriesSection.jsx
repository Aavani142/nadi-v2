// Stories: featured field stories, press coverage and NADI's public social channels.
import { ArrowUpRight, Instagram } from 'lucide-react'
import { stories, press, instagramPosts, contact, initiatives } from '../data/nadi.js'
import { ImageReveal, Reveal } from '../lib/Motion.jsx'
import { Eyebrow, Img, PillLink } from './ui.jsx'
import { Folio } from './thread/ThreadHead.jsx'
import PressReview from './press/PressReview.jsx'

/** A brief, as in a newspaper's news column: photograph · heading · text, under a rule. */
function Brief({ s }) {
  return (
    <Reveal as="li" className="grid gap-5 border-t border-heading/25 py-8 sm:grid-cols-12 sm:gap-8 lg:py-10">
      <div className="sm:col-span-4 lg:col-span-3">
        <ImageReveal className="aspect-[4/3]"><Img photo={s.photo} sizes="(min-width:1024px) 22vw, (min-width:640px) 30vw, 92vw" /></ImageReveal>
      </div>
      <div className="sm:col-span-8 lg:col-span-4">
        <p className="eyebrow text-accent">{s.tag}</p>
        <h3 className="display mt-2 text-[clamp(1.7rem,2.8vw,2.4rem)] leading-[0.92] text-heading">{s.title}</h3>
      </div>
      <p className="text-[16.5px] leading-[1.65] text-fg/80 sm:col-span-8 sm:col-start-5 lg:col-span-5 lg:col-start-8 lg:pt-6">{s.text}</p>
    </Reveal>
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

export default function StoriesSection({ full = false }) {
  const f = stories.featured
  return (
    <section id="stories" className="g-ivory relative pb-28 pt-24 sm:pt-32 lg:pb-40 lg:pt-40">
      <div className="frame">

        <Folio label="Stories from the field" />
        {/* the lead story: a wide photograph, then its headline at poster size beside the text */}
        <article className="mt-10">
          <ImageReveal className="aspect-[4/3] sm:aspect-[21/9]"><Img photo={f.photo} sizes="(min-width:1440px) 1344px, 100vw" /></ImageReveal>
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="eyebrow text-accent">{f.tag}</p>
              <h3 className="display mt-3 fs-h3 leading-[0.86] text-heading">{f.title}</h3>
            </div>
            <p className="text-[18px] leading-[1.65] text-fg/85 lg:col-span-5 lg:pt-10 lg:text-[19px]">{f.text}</p>
          </div>
        </article>
        <ul className="mt-16 border-b border-heading/25 lg:mt-24">
          {stories.grid.map((s) => <Brief key={s.title} s={s} />)}
        </ul>
      </div>

      <PressReview />
      {full ? <Social /> : (
        <div className="frame mt-20">
          <PillLink to="/stories" variant="ink">More stories, press &amp; updates</PillLink>
        </div>
      )}
    </section>
  )
}
