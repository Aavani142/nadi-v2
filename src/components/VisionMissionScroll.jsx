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
      <span className="mr-[0.03em] font-semibold text-[1.5em] leading-[0] text-accent">{text[0]}</span>
      {text.slice(1)}
    </>
  )
}

export default function VisionMissionScroll({ id }) {
  const ref = useRef(null)

  useGsap(ref, () => {
    const q = gsap.utils.selector(ref.current)
    const labels = q('.vm-label'), states = q('.vm-state'), bodies = q('.vm-body'), nums = q('.vm-num'), cols = q('.vm-col')

    gsap.set(labels, { yPercent: (i) => (i ? 60 : 0), autoAlpha: (i) => (i ? 0 : 1) })
    gsap.set([...states, ...bodies, ...nums], { autoAlpha: (i, el) => (Number(el.dataset.i) ? 0 : 1) })
    gsap.set(cols, { yPercent: (i) => (i % 2 ? -30 : -4) })

    // as the section rises into view: the prints are already drifting, the first word rises into place
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top top', scrub: 0.6 } })
      .to(cols, { yPercent: (i) => (i % 2 ? -26 : -8), ease: 'none' }, 0)
      .from(labels[0], { yPercent: 110, ease: 'power2.out', duration: 0.4 }, 0.5)
      .from([states[0], bodies[0]], { autoAlpha: 0, y: 24, stagger: 0.08, duration: 0.3 }, 0.62)

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.vm-pin', start: 'top top', end: () => `+=${window.innerHeight * (N - 0.4)}`, pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true },
    })
    // the whole way through, the columns slide past each other, alternate ones in opposite directions
    tl.to(cols, { yPercent: (i) => (i % 2 ? -6 : -30), duration: N - 0.6 }, 0)
    for (let i = 1; i < N; i++) {
      const at = (i - 1) + 0.4
      // the old word lifts away and fades, and the next rises into its place straight after: a short
      // handover, never two half words at once and never a moment with nothing on the page
      tl.to(labels[i - 1], { yPercent: -50, autoAlpha: 0, duration: 0.14, ease: 'power2.in' }, at)
        .fromTo(labels[i], { yPercent: 50, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.2, ease: 'power3.out', immediateRender: false }, at + 0.12)
        .to([states[i - 1], bodies[i - 1]], { autoAlpha: 0, y: -14, duration: 0.14 }, at)
        .fromTo([states[i], bodies[i]], { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.18, stagger: 0.03, immediateRender: false }, at + 0.14)
        .to(nums[i - 1], { autoAlpha: 0, duration: 0.01 }, at + 0.15)
        .fromTo(nums[i], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, immediateRender: false }, at + 0.15)
    }
    tl.to('.vm-progress', { scaleX: 1, duration: N - 0.6 }, 0)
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
          <div className="lg:max-w-[46%]">
            <div className="flex items-center gap-4">
              <p className="eyebrow text-accent">Who we are</p>
              <span aria-hidden="true" className="relative h-px w-[min(28vw,200px)] bg-heading/15"><span className="vm-progress absolute inset-0 origin-left scale-x-0 bg-accent" /></span>
            </div>

            <div className="relative mt-3 overflow-hidden pb-[0.08em] lg:mt-5">
              {CHAPTERS.map((c, i) => (
                <p key={c.key} className={`vm-label hd leading-[0.92] text-heading text-[clamp(54px,7.6vw,128px)] ${i ? 'absolute inset-x-0 top-0' : ''}`}>{c.label}</p>
              ))}
            </div>

            <div className="relative mt-[clamp(8px,1.8svh,22px)] min-h-[3.3em] text-[clamp(26px,3.2vw,50px)] max-sm:min-h-[2.4em]">
              {CHAPTERS.map((c, i) => (
                <p key={c.key} data-i={i} className="vm-state absolute inset-x-0 top-0 font-serif font-medium italic leading-[1.08] text-heading">
                  <Statement text={c.statement} />
                </p>
              ))}
            </div>

            <div className="relative mt-[clamp(6px,1.4svh,18px)] min-h-[7.4em] max-w-[32rem] sm:min-h-[5.2em] text-[14px] leading-relaxed sm:text-[15.5px] [@media(max-height:700px)]:hidden">
              {CHAPTERS.map((c, i) => <p key={c.key} data-i={i} className="vm-body absolute inset-x-0 top-0 text-fg/70">{c.body}</p>)}
            </div>

            <p className="eyebrow mt-1 text-heading/50">
              <span className="relative inline-block tabular-nums text-accent">{CHAPTERS.map((c, i) => <span key={c.key} data-i={i} className="vm-num absolute left-0 top-0">{pad(i + 1)}</span>)}<span className="invisible">00</span></span>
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
