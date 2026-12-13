import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { SDGS, VERIFIED } from '../../data/sdg.js'
import { prefersReducedMotion } from '../../lib/intro.js'
import { Eyebrow, Lines } from '../ui.jsx'
import SDGWheel from './SDGWheel.jsx'
import SDGDetails from './SDGDetails.jsx'
import SDGProjectShowcase from './SDGProjectShowcase.jsx'
import { Doodled } from '../Doodle.jsx'
import PaperBackdrop from '../PaperBackdrop.jsx'
import ThreadHead from '../thread/ThreadHead.jsx'

const INTERVAL = 2.6 // seconds per goal
const N = SDGS.length

/** Next goal in the automatic rotation — verified NADI goals only. From an unverified (manually chosen)
 *  goal, rotation resumes at the next verified goal after it. */
function nextVerified(a) {
  return VERIFIED.find((i) => i > a) ?? VERIFIED[0]
}

export default function SDGExperience({ n = '07' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.25 })
  const reduce = useRef(prefersReducedMotion()).current
  const [active, setActive] = useState(VERIFIED[0])
  const [playing, setPlaying] = useState(!reduce) // user's play/pause choice
  const [held, setHeld] = useState(false) // temporarily paused by hover / touch / focus
  const progress = useMotionValue(0)
  const touchTimer = useRef()

  const running = playing && !held && inView
  useEffect(() => {
    if (!running) return
    progress.set(0)
    const c = animate(progress, 1, { duration: INTERVAL, ease: 'linear', onComplete: () => setActive((a) => nextVerified(a)) })
    return () => c.stop()
  }, [running, active, progress])

  const select = useCallback((i) => { setActive(i); progress.set(0) }, [progress])
  const onInteract = useCallback((kind) => {
    clearTimeout(touchTimer.current)
    if (kind === 'leave') setHeld(false)
    else if (kind === 'touch') { setHeld(true); touchTimer.current = setTimeout(() => setHeld(false), 8000) }
    else setHeld(true)
  }, [])
  useEffect(() => () => clearTimeout(touchTimer.current), [])

  const goal = SDGS[active]

  return (
    <section id="sdgs" ref={ref} aria-label="Sustainable Development Goals" className="g-ivory relative overflow-hidden !bg-[#F7F5EF] pb-16 pt-20 text-[#10291F] sm:pt-24 lg:pb-20 lg:pt-28">
      <PaperBackdrop tone="light" seed={3} />
      {/* the 17 official goal colours as the section's opening band */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-2">
        {SDGS.map((g) => <span key={g.n} className="flex-1" style={{ background: g.color }} />)}
      </div>

      <div className="frame relative">
        <ThreadHead layout="split" n={n} label="The global goals" motif="globe" lines={['Eight of the', '17 global goals.']}
          intro={`The wheel turns through the ${VERIFIED.length} goals NADI's initiatives work towards, as documented in NADI's pamphlet and Annual Report 2025–2026. All 17 United Nations goals remain open to explore: select any one.`} />

        <div className="mt-12 grid grid-cols-[minmax(0,46%)_minmax(0,1fr)] items-center gap-x-4 gap-y-10 sm:gap-x-8 lg:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-6">
          {/* wheel left, goal right — on every screen, so the turning wheel and the changing content are seen together */}
          <div className="col-start-1 row-start-1 lg:col-span-6 lg:row-span-2">
            <SDGWheel active={active} onSelect={select} progress={progress} onInteract={onInteract} className="mx-auto w-full max-w-[440px] lg:max-w-[540px]" />
            {/* controls */}
            <div className="mx-auto mt-4 flex w-fit items-center gap-1.5 sm:mt-6 sm:gap-2">
              <button type="button" aria-label="Previous goal" onClick={() => select((active - 1 + N) % N)} className="grid h-11 w-11 place-items-center rounded-full border border-[#183D31]/20 text-[#183D31] hover:bg-[#164B72] hover:text-white"><ChevronLeft size={18} /></button>
              <button type="button" aria-label={playing ? 'Pause automatic rotation' : 'Play automatic rotation'} onClick={() => setPlaying((p) => !p)}
                className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full border border-[#183D31]/20 px-3 text-[13px] font-semibold text-[#183D31] hover:bg-[#164B72] hover:text-white sm:px-4">
                {playing ? <Pause size={15} /> : <Play size={15} />}<span className="hidden sm:inline">{playing ? 'Pause' : 'Play'}</span>
              </button>
              <button type="button" aria-label="Next goal" onClick={() => select((active + 1) % N)} className="grid h-11 w-11 place-items-center rounded-full border border-[#183D31]/20 text-[#183D31] hover:bg-[#164B72] hover:text-white"><ChevronRight size={18} /></button>
            </div>
          </div>

          <div className="col-start-2 row-start-1 self-center lg:col-span-6 lg:col-start-7 lg:self-end">
            <SDGDetails goal={goal} />
          </div>
          <div className="col-span-2 row-start-2 lg:col-span-6 lg:col-start-7 lg:self-start">
            <SDGProjectShowcase goal={goal} onPick={select} />
          </div>
        </div>

        <p className="mt-12 text-[12px] text-[#10291F]/60">Official UN Sustainable Development Goal icons and colours. NADI mappings: pamphlet and Annual Report 2025–2026.</p>
      </div>
    </section>
  )
}
