import { useLayoutEffect, useMemo, useRef } from 'react'
import { gsap } from '../../lib/gsap.js'
import { GRAIN } from './RiverScene.jsx'

/**
 * The opening, and the name it hands to the landing.
 *
 * A sheet of ivory paper covers the screen. "Nadi Foundation" is drawn across it in UNDP blue
 * (the pen's outline travelling left to right, then the ink filling in) with what NADI works for set
 * beneath. Then the sheet tears along a rough edge and the halves pull apart; the written name lifts
 * off the paper, turns from ink to white and rises into the sky, where it settles exactly onto the
 * landing's own title (the same ScriptName), so the opening and the landing are one continuous piece.
 *
 * onReveal fires as the tear starts (the landscape begins to rise then); onDone once the name has
 * landed. getTarget returns the landing's ScriptName <svg>. Plays once per session; skipped under
 * reduced motion (NadiHero decides).
 */
export const BLUE = '#006EB5'
// one size for the written name everywhere: fits the width, and the height on short screens
export const NAME_W = 'w-[min(88vw,1040px,150svh)]'

/** The name, in the brand's display serif, as one line set to an exact width. */
export function ScriptName({ className = '', fill = '#fff', ink = false, svgRef }) {
  return (
    <svg ref={svgRef} viewBox="0 0 1000 210" className={`block overflow-visible ${NAME_W} ${className}`} aria-hidden="true">
      {ink && (
        <defs>
          <linearGradient id="op-g" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" /><stop offset=".84" stopColor="#fff" /><stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id="op-m" maskUnits="userSpaceOnUse" x="-200" y="-100" width="1400" height="500">
            <rect className="op-sweep" x="-1240" y="-100" width="1240" height="500" fill="url(#op-g)" />
          </mask>
        </defs>
      )}
      <g mask={ink ? 'url(#op-m)' : undefined}>
        <text className={ink ? 'op-ink' : undefined} x="500" y="150" textAnchor="middle" fontFamily="'Jost Variable', Jost, sans-serif" fontWeight="700" letterSpacing="-4"
          fontSize="132" textLength="940" lengthAdjust="spacingAndGlyphs"
          fill={ink ? 'rgba(0,110,181,0)' : fill} stroke={ink ? BLUE : 'none'} strokeWidth={ink ? 1.4 : 0} strokeLinejoin="round">Nadi Foundation</text>
      </g>
    </svg>
  )
}

/** What NADI works for, in one line under the name. */
/** What NADI is, in one line: the first thing said after the name. */
export function Tagline({ className = '' }) {
  return (
    <p className={`text-center italic leading-snug [font-family:'Cormorant_Garamond',Georgia,serif] text-[clamp(22px,2.6vw,38px)] font-medium ${className}`}>
      A river of change, shaped by young people.
    </p>
  )
}

export function Focus({ className = '', dot = 'text-[#006EB5]' }) {
  return (
    <p className={`flex flex-wrap justify-center gap-x-3 gap-y-1 text-center font-sans text-[10px] font-bold uppercase tracking-[0.32em] sm:text-[12px] ${className}`}>
      <span>Mental health</span><span className={dot}>·</span><span>Youth</span><span className={dot}>·</span><span>Tribal education</span><span className={dot}>·</span><span>Community</span>
    </p>
  )
}

// one rough tear across the sheet, low enough to clear the words; shared so the halves fit exactly
export function useTear() {
  return useMemo(() => {
    const pts = []
    let y = 80
    for (let i = 0; i <= 48; i++) {
      y = Math.min(84, Math.max(76, y + (Math.sin(i * 1.7) + Math.cos(i * 0.6)) * 0.55 + (((i * 37) % 7) - 3) * 0.28))
      pts.push(`${((i / 48) * 100).toFixed(2)}% ${y.toFixed(2)}%`)
    }
    return { top: `polygon(0 0, 100% 0, ${[...pts].reverse().join(', ')})`, bottom: `polygon(${pts.join(', ')}, 100% 100%, 0 100%)` }
  }, [])
}

// the block of words, laid out identically on the sheet and on the lifting layer so they line up
function Words({ children, rest }) {
  return (
    <div className="absolute inset-x-0 top-0 flex h-[74%] flex-col items-center justify-center px-6">
      {children}
      <div className={rest ? '' : 'invisible'}>
        <span className="op-rule mx-auto mt-2 block h-px w-[min(40vw,260px)] origin-center bg-[#006EB5]/50" />
        <Tagline className="op-sub mt-4 text-[#183D31]/85" />
        <p className="op-sub mt-4 text-center font-sans text-[10px] font-bold uppercase tracking-[0.32em] text-[#183D31]/55 sm:text-[11px]"><span>Thiruvananthapuram, Kerala</span></p>
      </div>
    </div>
  )
}

export default function Opening({ onReveal, onDone, getTarget }) {
  const ref = useRef(null)
  const tear = useTear()

  useLayoutEffect(() => {
    const root = ref.current
    const q = gsap.utils.selector(root)
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    let started = false

    // where the written name has to travel to: the landing's title, measured as the flight begins
    let fl
    const flight = () => {
      if (fl) return fl
      const a = q('.op-word svg')[0].getBoundingClientRect(), t = getTarget?.()
      const b = t ? t.getBoundingClientRect() : a
      fl = { x: b.left - a.left, y: b.top - a.top, s: b.width / a.width }
      return fl
    }

    const tl = gsap.timeline({ paused: true, onComplete: () => { html.style.overflow = prev; onDone?.() } })
    tl.set(q('.op-ink'), { strokeDasharray: 900, strokeDashoffset: 900 })
      // the pen moves left to right: a soft-edged reveal, the outlines drawing as it passes
      .to(q('.op-sweep'), { attr: { x: 0 }, duration: 2.6, ease: 'power1.inOut' }, 0.2)
      .to(q('.op-ink'), { strokeDashoffset: 0, duration: 2.6, ease: 'power1.inOut' }, 0.2)
      // the ink settles in
      .to(q('.op-ink'), { fill: BLUE, duration: 0.9, ease: 'power2.out' }, 2.2)
      .to(q('.op-ink'), { strokeWidth: 0, duration: 0.6 }, 2.6)
      .fromTo(q('.op-rule'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'expo.out' }, 2.5)
      .fromTo(q('.op-sub span'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' }, 2.7)
      // the sheet tears: a small give first, then the halves pull apart
      .addLabel('tear', 4.1)
      .to(q('.op-top'), { y: -6, rotate: -0.4, duration: 0.25, ease: 'power2.out' }, 'tear')
      .to(q('.op-bot'), { y: 6, rotate: 0.4, duration: 0.25, ease: 'power2.out' }, 'tear')
      .call(() => onReveal?.(), null, 'tear+=0.1')
      .to(q('.op-top'), { yPercent: -110, rotate: -2, duration: 1.4, ease: 'expo.inOut' }, 'tear+=0.2')
      .to(q('.op-bot'), { yPercent: 110, rotate: 1.5, duration: 1.4, ease: 'expo.inOut' }, 'tear+=0.2')
      // the name lifts off the paper, ink turning to white, and rises into the sky
      .to(q('.op-word'), { x: () => flight().x, y: () => flight().y, scale: () => flight().s, transformOrigin: '0 0', duration: 1.7, ease: 'expo.inOut' }, 'tear+=0.3')
      .to(q('.op-ink'), { fill: '#FFFFFF', duration: 1.2, ease: 'power2.inOut' }, 'tear+=0.6')

    const go = () => { if (!started) { started = true; tl.play() } }
    // wait for the script face (briefly), so the pen writes the real letters
    Promise.race([document.fonts?.load('700 120px "Jost Variable"') ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1200))]).then(go)
    // tap / click / key to skip ahead to the tear
    const skip = () => { if (tl.time() < tl.labels.tear) { go(); tl.seek('tear') } }
    root.addEventListener('pointerdown', skip)
    window.addEventListener('keydown', skip)
    return () => {
      tl.kill(); html.style.overflow = prev
      root.removeEventListener('pointerdown', skip); window.removeEventListener('keydown', skip)
    }
  }, [onReveal, onDone, getTarget])

  const sheet = 'absolute inset-0 bg-[#F7F5EF]'
  return (
    <div ref={ref} className="fixed inset-0 z-[90] cursor-pointer" aria-hidden="true">
      {/* bottom half (under), then top half — each casts a soft shadow along the tear */}
      <div className="op-bot absolute inset-0 will-change-transform [filter:drop-shadow(0_-6px_14px_rgba(0,0,0,.18))]">
        <div className={sheet} style={{ clipPath: tear.bottom }}>
          <div className="absolute inset-0 opacity-[.35] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
        </div>
      </div>
      <div className="op-top absolute inset-0 will-change-transform [filter:drop-shadow(0_8px_16px_rgba(0,0,0,.2))]">
        <div className={sheet} style={{ clipPath: tear.top }}>
          <div className="absolute inset-0 opacity-[.35] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
          {/* the rule and the lines beneath stay on the paper and leave with it */}
          <Words rest><ScriptName className="invisible" /></Words>
        </div>
      </div>
      {/* the written name, on its own layer above the paper, so it can lift off and fly */}
      <div className="pointer-events-none absolute inset-0">
        <Words><div className="op-word will-change-transform"><ScriptName ink /></div></Words>
      </div>
    </div>
  )
}
