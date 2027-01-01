import { useRef } from 'react'
import { org, photos } from '../data/nadi.js'
import { gsap, useGsap } from '../lib/gsap.js'
import { Img } from './ui.jsx'

/**
 * 02 · WHO WE ARE — Vision, Mission, Commitment, right after the landing, on the site's own ivory
 * paper. Words on the left: one bold word, its statement in an italic serif with the first letter
 * set large in terracotta, a quiet line beneath. On the right, NADI's photographs as small paper
 * prints with white borders, in tilted columns that fade into the paper at top and bottom.
 * The section pins while you scroll through the three chapters: the word slides out and the next
 * slides in, and the columns of prints drift past each other in opposite directions.
 * Phones: the prints above, the words below. All copy is NADI's own.
 */
export const CHAPTERS = [
  { key: 'vision', label: 'Vision', motif: 'eye', statement: org.vision + '.', body: org.intro, photo: photos.teamNight, r: -2.4 },
  {
    key: 'mission', label: 'Mission', motif: 'compass', statement: org.mission + '.', photo: photos.campus, r: 1.8,
    body: 'Building resilient community structures through professional, measurable development programmes — at the grassroots, held to standards of transparency, accountability and long-term impact.',
  },
  { key: 'commitment', label: 'Commitment', motif: 'knot', statement: org.commitment, body: '', photo: photos.learningPlay, r: -1.2 },
]
const N = CHAPTERS.length
const pad = (n) => String(n).padStart(2, '0')

// the prints: NADI's photographs, in columns that drift as the chapters change
const WALL = [
  'teamNight', 'learningPlay', 'kappinessGarden', 'ekatvaConvocation', 'prabodhiniClass', 'navTaskForce',
  'volunteersMural', 'kappinessReading', 'campus', 'ekatvaBeautician', 'prabodhiniGroup', 'girlChildVolunteers',
  'mindfulness', 'digitalLiteracy', 'kappinessRoom', 'ekatvaDriving', 'prabodhiniActivity', 'navCaregivers',
  'sandSculpture', 'hivDay', 'kappinessCottage', 'ekatvaOrientation', 'prabodhiniGroup2', 'communityVisit',
].map((k) => photos[k]).filter((p) => p?.src)
const COLS = 3, PER = 6
const columns = Array.from({ length: COLS }, (_, c) => Array.from({ length: PER }, (_, r) => WALL[(c * PER + r * 5 + c) % WALL.length]))
const TILT = [-2.2, 1.6, -0.8, 2.4, -1.6, 0.9, -2.8, 1.2]

/** The statement, its first letter set large in terracotta. */
function Statement({ text }) {
  return (
    <>
      <span className="mr-[0.03em] font-semibold text-[1.32em] leading-[0.8] text-accent">{text[0]}</span>
      {text.slice(1)}
    </>
  )
}

export default function VisionMissionScroll({ id }) {
  const ref = useRef(null)

  useGsap(ref, () => {
    const q = gsap.utils.selector(ref.current)
    const cols = q('.vm-col')
    // each chapter's pieces: its word, statement, line and number
    const parts = CHAPTERS.map((_, i) => q(`[data-ch="${i}"]`))

    parts.forEach((els, i) => gsap.set(els, { autoAlpha: i ? 0 : 1, y: 0 }))
    gsap.set(cols, { yPercent: (i) => (i % 2 ? -30 : -4) })

    // as the section rises into view: the prints are already drifting, the words rise into place
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top top', scrub: 0.6 } })
      .to(cols, { yPercent: (i) => (i % 2 ? -26 : -8), ease: 'none' }, 0)
      .from('.vm-words', { y: 36, autoAlpha: 0, ease: 'power2.out', duration: 0.4 }, 0.5)

    // the chapters change as whole moments, never tied frame-by-frame to the scroll: past a point the
    // old chapter leaves and the new one arrives in a short, complete move, so the page can never rest
    // on half a word or two statements at once
    let cur = 0
    const show = (idx) => {
      if (idx === cur) return
      const dir = idx > cur ? 1 : -1
      cur = idx
      parts.forEach((els, j) => {
        if (j === idx) gsap.fromTo(els, { y: 22 * dir, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, delay: 0.14, ease: 'power3.out', stagger: 0.04, overwrite: true })
        else gsap.to(els, { y: -16 * dir, autoAlpha: 0, duration: 0.26, ease: 'power2.in', overwrite: true })
      })
    }

    // the whole way through, the columns slide past each other, alternate ones in opposite directions
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.vm-pin', start: 'top top', end: () => `+=${window.innerHeight * (N - 0.4)}`, pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => show(Math.min(N - 1, Math.floor(self.progress * N * 0.999 + 0.1))),
      },
    })
      .to(cols, { yPercent: (i) => (i % 2 ? -6 : -30), duration: 1 }, 0)
      .to('.vm-progress', { scaleX: 1, duration: 1 }, 0)
  })

  return (
    <section id={id} ref={ref} aria-labelledby="vm-title" className="g-ivory relative bg-page">
      <h2 id="vm-title" className="sr-only">Our vision, mission and commitment</h2>

      <div className="vm-pin relative isolate h-[100svh] min-h-[600px] overflow-hidden motion-reduce:hidden">
        {/* the prints: tilted columns that fade into the paper at top and bottom */}
        <div aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[46%] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_80%,transparent)] lg:inset-x-auto lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[50%] lg:[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]">
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 -rotate-[5deg] gap-[clamp(14px,1.8vw,30px)]">
            {columns.map((col, c) => (
              <div key={c} className="vm-col flex w-[clamp(118px,15vw,250px)] shrink-0 flex-col gap-[clamp(14px,1.8vw,30px)] will-change-transform">
                {col.concat(col).map((p, r) => (
                  <figure key={r} className="bg-[#FBFAF6] p-[clamp(5px,0.5vw,9px)] pb-[clamp(14px,1.4vw,24px)] shadow-[0_2px_2px_rgba(40,28,16,.08),0_18px_28px_-16px_rgba(40,28,16,.45)]"
                    style={{ rotate: `${TILT[(c * 3 + r) % TILT.length]}deg` }}>
                    <div className={`overflow-hidden bg-surface ${(c + r) % 3 ? 'aspect-[4/3]' : 'aspect-[4/5]'}`}>
                      <Img photo={p} sizes="(min-width:1024px) 16vw, 34vw" alt="" />
                    </div>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* the words */}
        <div className="frame relative z-[1] flex h-full flex-col justify-end pb-[clamp(36px,7svh,80px)] lg:justify-center lg:pb-0">
          <div className="vm-words lg:max-w-[46%]">
            <div className="flex items-center gap-4">
              <p className="eyebrow text-accent">Who we are</p>
              <span aria-hidden="true" className="relative h-px w-[min(28vw,200px)] bg-heading/15"><span className="vm-progress absolute inset-0 origin-left scale-x-0 bg-accent" /></span>
            </div>

            {/* each box is a stack: every chapter's text in the same cell, so the box is as tall as the
                longest and nothing below is ever overlapped */}
            <div className="mt-3 grid lg:mt-5">
              {CHAPTERS.map((c, i) => (
                <p key={c.key} data-ch={i} className="hd leading-[0.98] text-heading text-[clamp(50px,7vw,118px)] [grid-area:1/1]">{c.label}</p>
              ))}
            </div>

            {/* each chapter's statement with its line straight beneath, stacked in one cell */}
            <div className="mt-[clamp(14px,2.4svh,28px)] grid">
              {CHAPTERS.map((c, i) => (
                <div key={c.key} data-ch={i} className="[grid-area:1/1]">
                  <p className="font-serif text-[clamp(24px,2.8vw,44px)] font-medium italic leading-[1.14] text-heading"><Statement text={c.statement} /></p>
                  {c.body && <p className="mt-[clamp(10px,2svh,22px)] max-w-[32rem] text-[14px] leading-relaxed text-fg/70 sm:text-[15.5px] [@media(max-height:700px)]:hidden">{c.body}</p>}
                </div>
              ))}
            </div>

            <p className="eyebrow mt-3 text-heading/50">
              <span className="inline-grid tabular-nums text-accent">{CHAPTERS.map((c, i) => <span key={c.key} data-ch={i} className="[grid-area:1/1]">{pad(i + 1)}</span>)}</span>
              <span className="mx-2">/</span>{pad(N)}
            </p>
          </div>
        </div>
      </div>

      {/* reduced motion: the chapters, stacked and still */}
      <div className="frame hidden py-24 motion-reduce:block">
        <p className="eyebrow text-accent">Who we are</p>
        {CHAPTERS.map((c) => (
          <article key={c.key} className="mt-12 grid gap-6 border-t border-heading/15 pt-8 md:grid-cols-2">
            <div>
              <p className="font-sans text-[clamp(44px,7vw,96px)] font-bold leading-[0.9] tracking-[-0.04em] text-heading">{c.label}</p>
              <p className="mt-4 font-serif text-[1.9rem] font-medium italic leading-tight text-heading"><Statement text={c.statement} /></p>
              {c.body && <p className="mt-3 text-[15px] leading-relaxed text-fg/70">{c.body}</p>}
            </div>
            <figure className="bg-[#FBFAF6] p-2 pb-5 shadow-[0_18px_28px_-16px_rgba(40,28,16,.45)]"><div className="aspect-[4/3] overflow-hidden"><Img photo={c.photo} sizes="(min-width:768px) 45vw, 92vw" alt="" /></div></figure>
          </article>
        ))}
      </div>
    </section>
  )
}
