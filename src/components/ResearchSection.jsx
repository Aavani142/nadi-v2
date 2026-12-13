import { research } from '../data/network.js'
import { photos } from '../data/nadi.js'
import { CountUp, ImageReveal, Reveal } from '../lib/Motion.jsx'
import { Img } from './ui.jsx'
import { Doodled, Doodle } from './Doodle.jsx'
import PaperBackdrop from './PaperBackdrop.jsx'
import ThreadHead from './thread/ThreadHead.jsx'

/** Research & field learning — how NADI's youth study community realities first-hand. */
export default function ResearchSection({ n }) {
  return (
    <section id="research" aria-label="Research" className="g-blue relative overflow-hidden pb-16 pt-14 sm:pt-16 lg:pb-24 lg:pt-20">
      <PaperBackdrop tone="dark" seed={4} />
      <div className="frame relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <Reveal className="lg:col-span-6">
          <p className="flex items-center gap-2.5 font-serif text-[17px] italic text-[#E9D47E]"><span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-[#E9D47E]" />Field research</p>
          <p className="mt-4 max-w-[34ch] font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.15] text-ivory">{research.lede}</p>
        </Reveal>
        <Reveal className="grid gap-2 border-t border-white/15 pt-8 sm:grid-cols-[auto_1fr] sm:items-end sm:gap-8 lg:col-span-6">
          <p className="display text-[clamp(4rem,16vw,7rem)] leading-[0.85] text-accent"><CountUp to={research.stat.v} suffix={research.stat.s} /></p>
          <div className="pb-2">
            <p className="eyebrow text-accent">{research.stat.context}</p>
            <p className="mt-2 text-[15px] text-ivory/80">{research.stat.l}</p>
          </div>
        </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="grid grid-cols-5 gap-3 lg:col-span-5">
            <ImageReveal className="col-span-3 aspect-[3/4] rounded-[20px]"><Img photo={photos.communityVisit} sizes="(min-width:1024px) 22vw, 56vw" /></ImageReveal>
            <div className="col-span-2 flex flex-col gap-3 pt-12">
              <ImageReveal className="aspect-square rounded-[18px]" delay={0.1}><Img photo={photos.capacity} sizes="(min-width:1024px) 14vw, 36vw" /></ImageReveal>
              <ImageReveal className="aspect-[4/5] rounded-[18px]" delay={0.2}><Img photo={photos.digitalLiteracy} sizes="(min-width:1024px) 14vw, 36vw" /></ImageReveal>
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {research.points.map((p, k) => (
              <Reveal as="li" key={p.k} delay={k * 0.08} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-white/15 py-6">
                <span className="text-[12px] font-semibold tabular-nums text-accent">0{k + 1}</span>
                <div>
                  <p className="font-display text-[1.6rem] font-bold leading-tight tracking-[-0.03em]">{p.k}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ivory/70">{p.v}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        {/* Publications — renders real entries from data/network.js; shows an honest empty state until then */}
        <div className="mt-20 border-t border-white/15 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="display text-[clamp(1.8rem,3vw,2.6rem)]">Publications</p>
            <p className="eyebrow text-accent">{research.publications.length ? `${research.publications.length} published` : 'Coming soon'}</p>
          </div>
          {research.publications.length ? (
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {research.publications.map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="group block h-full rounded-[18px] border border-white/15 p-6 transition-colors hover:bg-white hover:text-navy">
                    <p className="eyebrow opacity-70">{r.type} · {r.publishedOn}</p>
                    <p className="mt-3 font-display text-[1.4rem] font-bold leading-tight tracking-[-0.02em]">{r.title}</p>
                    <p className="mt-1 text-[13.5px] opacity-70">{r.authors}</p>
                    <p className="mt-3 text-[14.5px] leading-relaxed opacity-80">{r.summary}</p>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-ivory/70">
              NADI's research reports and papers will be published here as they are released. For research collaborations, write to <a href="mailto:nadifoundationkerala@gmail.com" className="link-u text-white">nadifoundationkerala@gmail.com</a>.
            </p>
          )}
        </div>
        <p className="mt-8 text-[12.5px] text-ivory/70">Source: Youth for Action chapter, Annual Report 2025–2026; NADI Foundation pamphlet.</p>
      </div>
    </section>
  )
}
