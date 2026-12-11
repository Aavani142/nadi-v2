import { useRef } from 'react'
import { org, photos } from '../data/nadi.js'
import { gsap, useGsap } from '../lib/gsap.js'
import { Img } from './ui.jsx'
import PaperBackdrop from './PaperBackdrop.jsx'

/**
 * 02 · WHO WE ARE — Vision, Mission, Commitment. The section right after the landing, on the landing's
 * own paper. A pinned, scroll-driven sequence: for each chapter a photograph falls onto a pile like a
 * sheet of paper, the chapter's word rises into place, and its emblem is laid beside the pile —
 * an eye for the vision, a compass for the mission, two linked rings
 * for the commitment. All copy is NADI's own (pamphlet, Annual Report 2025–2026 Director's Message).
 */
export const CHAPTERS = [
  { key: 'vision', label: 'Vision', motif: 'eye', statement: org.vision + '.', body: org.intro, photo: photos.teamNight, r: -2.4 },
  {
    key: 'mission', label: 'Mission', motif: 'compass', statement: org.mission + '.', photo: photos.campus, r: 1.8,
    body: 'Building resilient community structures through professional, measurable development programmes — at the grassroots, held to standards of transparency, accountability and long-term impact.',
  },
  { key: 'commitment', label: 'Commitment', motif: 'knot', statement: `“${org.commitment}”`, body: "From the Director's Message, NADI Foundation Annual Report 2025–2026.", photo: photos.learningPlay, r: -1.2 },
]
const N = CHAPTERS.length
const pad = (n) => String(n).padStart(2, '0')

export default function VisionMissionScroll({ id }) {
  const ref = useRef(null)

  useGsap(ref, () => {
    const q = gsap.utils.selector(ref.current)
    const labels = q('.vm-label'), states = q('.vm-state'), bodies = q('.vm-body'), shots = q('.vm-shot'), nums = q('.vm-num'), motifs = q('.vm-emb')

    gsap.set(labels, { yPercent: (i) => (i ? 110 : 0) })
    gsap.set([...states, ...bodies, ...nums], { autoAlpha: (i, el) => (Number(el.dataset.i) ? 0 : 1) })
    gsap.set(shots, { autoAlpha: (i) => (i ? 0 : 1), rotate: (i) => CHAPTERS[i].r })
    gsap.set(motifs, { autoAlpha: (i) => (i ? 0 : 1) })

    // as the section rises into view: the first photograph and emblem are laid down
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'top top', scrub: 0.6 } })
      .from(motifs[0], { autoAlpha: 0, y: 30, rotate: -8, ease: 'power2.out', duration: 0.5 }, 0.2)
      .from(shots[0], { y: 80, rotate: CHAPTERS[0].r - 6, autoAlpha: 0, ease: 'power2.out', duration: 0.6 }, 0.1)
      .from(labels[0], { yPercent: 110, ease: 'power2.out', duration: 0.5 }, 0.3)

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.vm-pin', start: 'top top', end: () => `+=${window.innerHeight * (N - 0.4)}`, pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true },
    })
    for (let i = 1; i < N; i++) {
      const at = (i - 1) + 0.25
      // the old word leaves the slot completely before the next one rises, so two words never overlap
      tl.to(labels[i - 1], { yPercent: -110, duration: 0.26, ease: 'power2.in' }, at)
        .to(labels[i], { yPercent: 0, duration: 0.35, ease: 'power3.out' }, at + 0.27)
        .to([states[i - 1], bodies[i - 1], nums[i - 1]], { autoAlpha: 0, y: -18, duration: 0.25 }, at)
        .fromTo([states[i], bodies[i], nums[i]], { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.05 }, at + 0.25)
        // the next photograph falls onto the pile, turning as it lands
        .fromTo(shots[i], { autoAlpha: 0, y: () => -window.innerHeight * 0.55, rotate: CHAPTERS[i].r + (i % 2 ? 9 : -9) },
          { autoAlpha: 1, y: 0, rotate: CHAPTERS[i].r, duration: 0.5, ease: 'power2.out' }, at + 0.05)
        .to(shots[i - 1], { scale: 0.96, duration: 0.5 }, at + 0.1)
        // the chapter's emblem is laid down over the last
        .to(motifs[i - 1], { autoAlpha: 0, y: -16, duration: 0.25 }, at)
        .fromTo(motifs[i], { autoAlpha: 0, y: 26, rotate: -8 }, { autoAlpha: 1, y: 0, rotate: 0, duration: 0.4, ease: 'power2.out' }, at + 0.2)
    }
    tl.to('.vm-progress', { scaleX: 1, duration: N - 0.6 }, 0)
  })

  return (
    <section id={id} ref={ref} aria-labelledby="vm-title" className="g-ivory relative">
      <h2 id="vm-title" className="sr-only">Our vision, mission and commitment</h2>

      <div className="vm-pin relative isolate h-[100svh] min-h-[620px] overflow-hidden motion-reduce:hidden">
        <PaperBackdrop tone="light" seed={14} />
        <div className="frame flex h-full flex-col pb-[clamp(56px,8svh,96px)] pt-[clamp(84px,12svh,128px)] lg:grid lg:grid-cols-12 lg:content-center lg:items-center lg:gap-10 lg:pt-20">
          {/* the pile of photographs, and the chapter's number beside it */}
          <div className="relative grid min-h-0 flex-1 grid-cols-[30%_1fr] items-center gap-3 sm:gap-6 lg:order-2 lg:col-span-6 lg:h-[64svh] lg:flex-none lg:grid-cols-[34%_1fr]">
            <div className="vm-mark relative aspect-square w-full self-center" aria-hidden="true">
              {CHAPTERS.map((c, i) => <span key={c.key} className="vm-emb display absolute inset-0 grid place-items-center text-[clamp(4.6rem,26vw,14rem)] leading-none" style={{ color: 'transparent', WebkitTextStroke: '1.5px rgb(var(--c-accent))' }}>{pad(i + 1)}</span>)}
            </div>
            <div className="relative h-full max-h-[min(38svh,420px)] min-h-[180px] sm:max-h-[min(46svh,560px)] lg:max-h-none">
              {CHAPTERS.map((c, i) => (
                <figure key={c.key} className="vm-shot paper-lift absolute inset-0 will-change-transform" style={{ zIndex: i }}>
                  <div className="h-full w-full bg-[#FCF8F1] p-1.5 sm:p-2.5">
                    <div className="h-full w-full overflow-hidden"><Img photo={c.photo} sizes="(min-width:1024px) 34vw, 64vw" alt="" /></div>
                  </div>
                </figure>
              ))}
            </div>
          </div>

          {/* the words */}
          <div className="relative mt-[clamp(18px,3.4svh,40px)] lg:order-1 lg:col-span-6 lg:mt-0">
            <div className="flex items-center gap-4">
              <p className="folio flex items-center gap-3 whitespace-nowrap text-accent"><span className="tabular-nums">N° 02</span><span aria-hidden="true" className="h-px w-6 bg-current opacity-60" /><span>Who we are</span></p>
              <span aria-hidden="true" className="relative h-px flex-1 bg-heading/15"><span className="vm-progress absolute inset-0 origin-left scale-x-0 bg-accent" /></span>
              <p className="eyebrow whitespace-nowrap tabular-nums text-heading/60">
                <span className="relative inline-block">{CHAPTERS.map((c, i) => <span key={c.key} data-i={i} className="vm-num absolute left-0 top-0">{pad(i + 1)}</span>)}<span className="invisible">00</span></span> / {pad(N)}
              </p>
            </div>
            <p className="eyebrow mt-4 text-heading/55 lg:mt-8">Our</p>
            <div className="relative mt-1 overflow-hidden pb-[0.06em]">
              {CHAPTERS.map((c, i) => (
                <p key={c.key} className={`vm-label display uppercase leading-[0.86] text-heading text-[clamp(3rem,15.5vw,8.6rem)] lg:text-[clamp(4rem,7.4vw,8.6rem)] ${i ? 'absolute inset-x-0 top-0' : ''}`}
                  style={{ fontVariationSettings: "'wdth' 72" }}>{c.label}</p>
              ))}
            </div>
            <div className="relative mt-3 min-h-[4.7em] text-[clamp(1.45rem,5.6vw,2.6rem)] lg:mt-6">
              {CHAPTERS.map((c, i) => (
                <p key={c.key} data-i={i} className="vm-state absolute inset-x-0 top-0 font-serif leading-[1.08] text-heading">
                  {i === 2 ? c.statement : <><span className="italic text-accent">{c.statement.split(' ')[0]}</span> {c.statement.split(' ').slice(1).join(' ')}</>}
                </p>
              ))}
            </div>
            <div className="relative min-h-[4.6em] text-[14.5px] leading-relaxed sm:text-[16px] [@media(max-height:700px)]:hidden lg:max-w-[34rem]">
              {CHAPTERS.map((c, i) => <p key={c.key} data-i={i} className="vm-body absolute inset-x-0 top-0 text-fg/70">{c.body}</p>)}
            </div>
          </div>
        </div>
      </div>

      {/* reduced motion: the chapters, stacked and still */}
      <div className="frame hidden py-24 motion-reduce:block">
        <p className="eyebrow text-accent">02 — Who we are</p>
        {CHAPTERS.map((c) => (
          <article key={c.key} className="mt-12 grid gap-6 border-t border-heading/15 pt-8 md:grid-cols-2">
            <div>
              <p className="display text-[clamp(2.8rem,10vw,5rem)] uppercase leading-none text-heading">{c.label}</p>
              <p className="mt-4 font-serif text-[1.7rem] leading-tight text-heading">{c.statement}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-fg/70">{c.body}</p>
            </div>
            <div className="paper-lift aspect-[4/3] bg-[#FCF8F1] p-2"><Img photo={c.photo} sizes="(min-width:768px) 45vw, 92vw" alt="" /></div>
          </article>
        ))}
      </div>
    </section>
  )
}
