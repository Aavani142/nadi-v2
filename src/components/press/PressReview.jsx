import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { gsap, useGsap, SplitText, reducedMotion } from '../../lib/gsap.js'
import { press, photos } from '../../data/nadi.js'
import { Img } from '../ui.jsx'

/**
 * In the press — set as a newspaper page.
 * A masthead between double rules, a news crawl of the outlets that covered NADI, then the clippings
 * laid out in newspaper columns with column rules. As the page arrives the masthead is "typeset" letter
 * by letter and each clipping is printed onto the page (an ink wipe, laid down with a slight turn);
 * the columns drift at slightly different speeds as you scroll, like sheets moving through a press.
 * Any clipping opens full size to read.
 *
 * Content: outlets and clippings from the Annual Report 2025–2026 (press in data/nadi.js). A clipping's
 * outlet is named only where the record identifies it.
 */

const CLIPS = [
  { photo: photos.pressHindu, outlet: 'The Hindu', headline: 'Kappiness, a community-first approach to mental wellness' },
  { photo: photos.pressKaapi, outlet: null, headline: 'Kaapi for the soul' },
  { photo: photos.pressConversations, outlet: 'The Hindu', headline: 'Where conversations create change' },
  { photo: photos.pressStigma, outlet: null, headline: 'Kappiness to break mental health stigma' },
]

function Crawl() {
  const items = [...press.outlets, ...press.outlets]
  return (
    <div className="pr-crawl relative overflow-hidden border-y border-[#212D34]/70 py-2.5" aria-hidden="true">
      <div className="pr-crawl-track flex w-max gap-10 whitespace-nowrap">
        {[0, 1].map((k) => (
          <span key={k} className="flex shrink-0 items-center gap-10">
            {items.map((o, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-10 text-[13px] font-bold uppercase tracking-[0.2em] text-[#212D34]">
                {o}<span className="h-1.5 w-1.5 rotate-45 bg-[#A84E42]" />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

/**
 * The clippings bound as an open newspaper. Left page: the story's headline, set like a front page.
 * Right page: the clipping itself, always shown whole. Turning a page lifts the right-hand sheet and
 * folds it over the spine — the next headline is printed on its back — exactly like a paper.
 * Buttons, arrow keys, the contents thumbnails or a swipe turn it. Phones show the clipping page only.
 * Reduced motion: pages change without the fold.
 */
const NEWSPRINT = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.3 0 0 0 0 0.27 0 0 0 0 0.2 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")"
const no = (n) => String(n + 1).padStart(2, '0')
const wrap = (k) => (k + CLIPS.length) % CLIPS.length

function Sheet({ side, children, className = '' }) {
  // one newspaper page: newsprint, a crease shadow on the spine side, a page number at the foot
  return (
    <div className={`absolute inset-0 overflow-hidden bg-[#F4EFE2] text-[#212D34] ${className}`} style={{ backgroundImage: NEWSPRINT }}>
      {children}
      <span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 w-14 ${side === 'left' ? 'right-0 bg-gradient-to-l' : 'left-0 bg-gradient-to-r'} from-[#212D34]/18 via-[#212D34]/5 to-transparent`} />
    </div>
  )
}

function HeadlinePage({ k, onOpen, onPick, current }) {
  const c = CLIPS[k]
  return (
    <Sheet side="left">
      <div className="flex h-full flex-col p-6 xl:p-8">
        <div className="flex items-center justify-between border-b border-[#212D34] pb-1.5 text-[10.5px] font-bold uppercase tracking-[0.18em]">
          <span>In the Press</span><span>NADI Foundation</span>
        </div>
        <div className="mt-0.5 h-[3px] bg-[#212D34]" />
        <div className="min-h-0 flex-1 overflow-hidden">
        <p className="mt-5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#A84E42]">{c.outlet || 'Newspaper feature'}</p>
        <h3 className="mt-2 font-display text-[clamp(1.35rem,1.8vw,1.75rem)] leading-[1.1] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] overflow-hidden">{c.headline}</h3>
        <div className="mt-3 columns-2 gap-5 text-[13px] leading-[1.55] text-[#212D34]/80 [column-rule:1px_solid_rgba(33,45,52,.2)]">
          <p className="first-letter:float-left first-letter:mr-1.5 first-letter:font-display first-letter:text-[2.6rem] first-letter:leading-[0.8]">{c.photo.alt}, as reproduced in the NADI Foundation Annual Report 2025–2026.</p>
          <p className="mt-2">Coverage of Kappiness and NADI Foundation’s work in Kerala’s press.</p>
        </div>
        <button type="button" onClick={() => onOpen(k)} className="mt-3 inline-flex min-h-[40px] items-center self-start text-[13px] font-bold underline decoration-[#A84E42] decoration-2 underline-offset-4">Read the full clipping</button>
        </div>
        {onPick && (
          <ol className="flex shrink-0 gap-2 pt-3" aria-label="All clippings">
            {CLIPS.map((x, j) => (
              <li key={x.photo.src}>
                <button type="button" onClick={() => onPick(j)} aria-label={`Page ${j + 1}: ${x.headline}`} aria-current={j === current ? 'true' : undefined}
                  className={`block h-14 w-11 overflow-hidden border bg-white p-0.5 transition ${j === current ? 'border-[#A84E42] ring-2 ring-[#A84E42]/30' : 'border-[#212D34]/20 opacity-60 hover:opacity-100'}`}>
                  <img src={x.photo.src} alt="" className="h-full w-full object-cover object-top" />
                </button>
              </li>
            ))}
          </ol>
        )}
        <p className="shrink-0 pt-2 text-center text-[11px] font-bold tabular-nums text-[#212D34]/55">{(k + 1) * 2 - 1}</p>
      </div>
    </Sheet>
  )
}

function ClipPage({ k, onOpen }) {
  const c = CLIPS[k]
  return (
    <Sheet side="right">
      <button type="button" onClick={() => onOpen(k)} aria-label={`Read the clipping: ${c.headline}`} className="group absolute inset-0 flex flex-col p-5 xl:p-7">
        <span className="flex items-center justify-between border-b border-[#212D34]/60 pb-1.5 text-[10.5px] font-bold uppercase tracking-[0.18em]"><span>{c.outlet || 'Feature'}</span><span className="tabular-nums">{no(k)} / {String(CLIPS.length).padStart(2, '0')}</span></span>
        {/* the whole clipping, fitted to the page */}
        <span className="relative mt-3 block flex-1">
          <img src={c.photo.src} alt={c.photo.alt} draggable="false" className="absolute inset-0 h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.015]" />
        </span>
        <span className="pt-2 text-center text-[11px] font-bold tabular-nums text-[#212D34]/55">{(k + 1) * 2}</span>
      </button>
    </Sheet>
  )
}

function Book({ onOpen }) {
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(null) // { dir: 1 | -1, to }
  const [single, setSingle] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const f = () => setSingle(mq.matches); f(); mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])
  const turnTo = (to, dir) => {
    if (flip || to === i) return
    if (reducedMotion()) { setI(to); return }
    setFlip({ dir, to })
  }
  const go = (d) => turnTo(wrap(i + d), d)
  const done = () => { setI(flip.to); setFlip(null) }

  // what lies under the turning sheet
  const leftK = flip && flip.dir < 0 ? flip.to : i
  const rightK = flip && flip.dir > 0 ? flip.to : i
  const down = useRef(null)

  return (
    <div className="pr-book" role="group" aria-roledescription="carousel" aria-label="Press clippings"
      onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) } }}>
      <div className="relative mx-auto max-w-[880px]"
        onPointerDown={(e) => { down.current = e.clientX }}
        onPointerUp={(e) => { if (down.current == null) return; const dx = e.clientX - down.current; down.current = null; if (dx < -50) go(1); else if (dx > 50) go(-1) }}
        style={{ touchAction: 'pan-y' }}>
        {/* page edges of the rest of the paper */}
        <div aria-hidden="true" className="absolute inset-0 translate-y-2 scale-x-[0.995] bg-[#E3DBC7] shadow-[0_30px_50px_-28px_rgba(33,45,52,.7)]" />
        <div aria-hidden="true" className="absolute inset-0 translate-y-1 bg-[#ECE5D3]" />
        <div className="relative grid h-[clamp(360px,calc(100svh-410px),600px)] [perspective:2200px] md:grid-cols-2 lg:h-[clamp(420px,calc(100svh-300px),640px)]">
          {/* left page (wide screens) */}
          {!single && <div className="relative"><HeadlinePage k={leftK} onOpen={onOpen} onPick={(j) => turnTo(j, j > i ? 1 : -1)} current={flip ? flip.to : i} /></div>}
          {/* right page */}
          <div className="relative"><ClipPage k={single && flip ? flip.to : rightK} onOpen={onOpen} /></div>

          {/* the turning sheet */}
          {flip && (
            <motion.div key={`${flip.to}-${flip.dir}`} className={`absolute inset-y-0 z-10 [transform-style:preserve-3d] ${single ? 'inset-x-0' : flip.dir > 0 ? 'left-1/2 right-0' : 'left-0 right-1/2'}`}
              style={{ transformOrigin: flip.dir > 0 || single ? '0% 50%' : '100% 50%' }}
              initial={{ rotateY: 0 }} animate={{ rotateY: flip.dir > 0 || single ? -180 : 180 }}
              transition={{ duration: 0.9, ease: [0.45, 0.05, 0.25, 1] }} onAnimationComplete={done}>
              {/* front: the page being turned */}
              <div className="absolute inset-0 [backface-visibility:hidden]">
                {flip.dir > 0 || single ? <ClipPage k={i} onOpen={onOpen} /> : <HeadlinePage k={i} onOpen={onOpen} />}
                <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#212D34]/30 to-transparent"
                  initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0] }} transition={{ duration: 0.9 }} />
              </div>
              {/* back: the next page, printed on the reverse */}
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                {single ? <ClipPage k={flip.to} onOpen={onOpen} /> : flip.dir > 0 ? <HeadlinePage k={flip.to} onOpen={onOpen} /> : <ClipPage k={flip.to} onOpen={onOpen} />}
              </div>
            </motion.div>
          )}
          {/* the fold */}
          {!single && <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-px -translate-x-1/2 bg-[#212D34]/25" />}
        </div>
      </div>
      <div className="mx-auto mt-4 flex max-w-[880px] items-center justify-between gap-4">
        <p className="text-[12.5px] text-[#212D34]/65" aria-live="polite">{CLIPS[flip ? flip.to : i].headline} · {no(flip ? flip.to : i)} of {String(CLIPS.length).padStart(2, '0')}</p>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous page" className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#212D34] transition-colors hover:bg-[#212D34] hover:text-[#ECE6D6]"><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next page" className="grid h-11 w-11 place-items-center rounded-full bg-[#212D34] text-[#ECE6D6] transition-colors hover:bg-[#A84E42]"><ArrowRight size={18} /></button>
        </div>
      </div>
    </div>
  )
}

export default function PressReview() {
  const ref = useRef(null)
  const [open, setOpen] = useState(null)

  useGsap(ref, () => {
    // the masthead is set letter by letter
    const split = new SplitText('.pr-mast', { type: 'chars' })
    gsap.from(split.chars, { yPercent: 60, autoAlpha: 0, duration: 0.7, stagger: 0.035, ease: 'power3.out', scrollTrigger: { trigger: '.pr-mast', start: 'top 85%', once: true } })
    gsap.from('.pr-book', { y: 40, autoAlpha: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.pr-book', start: 'top 88%', once: true } })
    gsap.from('.pr-index li', { x: -20, autoAlpha: 0, duration: 0.8, stagger: 0.06, scrollTrigger: { trigger: '.pr-index', start: 'top 85%', once: true } })
    return () => split.revert()
  })

  // Escape closes the reader
  useEffect(() => {
    if (open === null) return
    const k = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  return (
    <section ref={ref} aria-labelledby="pr-title" className="relative mt-24 bg-[#ECE6D6] py-[clamp(24px,4svh,48px)] text-[#212D34] lg:mt-32"
      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.3 0 0 0 0 0.26 0 0 0 0 0.2 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E\")" }}>
      <div className="frame">
        <Crawl />
        {/* one screen: the masthead and index beside the paper */}
        <div className="mt-[clamp(18px,3svh,32px)] grid gap-6 lg:grid-cols-12 lg:gap-10">
          <header className="flex flex-col border-t-[3px] border-[#212D34] pt-1 lg:col-span-4">
            <div className="border-t border-[#212D34] pt-3">
              <p className="flex flex-wrap justify-between gap-x-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#212D34]/70">
                <span>Annual Report 2025–2026</span><span>Thiruvananthapuram</span>
              </p>
              <h2 id="pr-title" className="pr-mast mt-3 font-display text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.95] tracking-[-0.015em]">In the Press</h2>
              <p className="mt-3 max-w-[40ch] text-[14px] italic leading-snug text-[#212D34]/75">Coverage of Kappiness and NADI Foundation’s work, as reproduced in the Annual Report.</p>
            </div>
            <div className="pr-index mt-auto hidden pt-6 lg:block">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#A84E42]">Covered by</p>
              <ul className="mt-2">
                {press.outlets.map((o) => (
                  <li key={o} className="border-b border-[#212D34]/20 py-2 font-display text-[clamp(1.2rem,1.5vw,1.45rem)] leading-tight">{o}</li>
                ))}
              </ul>
            </div>
          </header>

          {/* the paper: one clipping per page, turned like a newspaper */}
          <div className="lg:col-span-8"><Book onOpen={setOpen} /></div>
        </div>
      </div>

      {/* the reader */}
      <AnimatePresence>
        {open !== null && (
          <motion.div key="reader" className="fixed inset-0 z-[80] flex items-center justify-center bg-[#183D31]/80 p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}
            role="dialog" aria-modal="true" aria-label={CLIPS[open].headline}>
            <motion.div initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative max-h-full overflow-auto bg-[#FBFAF6] p-3 shadow-2xl" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
              <img src={CLIPS[open].photo.src} alt={CLIPS[open].photo.alt} className="block h-auto max-h-[82svh] w-auto max-w-full" />
              <p className="mt-3 font-display text-[1.25rem] leading-tight">{CLIPS[open].headline}</p>
            </motion.div>
            <button type="button" autoFocus onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-[#F7F5EF] text-[#183D31]"><X size={20} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
