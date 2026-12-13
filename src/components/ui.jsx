import { useRef, useState } from 'react'
import { gsap, useGsap } from '../lib/gsap.js'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { sdgColors, sdgNames } from '../data/nadi.js'

const EASE = [0.22, 1, 0.36, 1]
export { EASE }

/** Image with sensible defaults: lazy below the fold, responsive srcSet when available. */
export function Img({ photo, className = '', sizes = '100vw', priority = false, style, ...rest }) {
  if (!photo?.src) {
    // Clearly identifiable slot for a photograph that still needs to be supplied
    return (
      <div className={`grid place-items-center bg-line/60 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-fg/50 ${className}`} style={style}>
        Photograph to be supplied
      </div>
    )
  }
  return (
    <img
      src={photo.src} srcSet={photo.srcSet} sizes={photo.srcSet ? sizes : undefined} alt={photo.alt ?? ''}
      loading={priority ? 'eager' : 'lazy'} decoding="async" fetchpriority={priority ? 'high' : undefined}
      className={`block h-full w-full object-cover ${className}`} style={style} draggable="false" {...rest}
    />
  )
}

/** Section label: "02 — Our work" with a small sun dot. */
export function Eyebrow({ n, children, className = '', tone = 'text-accent' }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${tone} ${className}`}>
      <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-current" />
      {n && <span className="tabular-nums opacity-70">{n}</span>}
      {n && <span aria-hidden="true" className="h-px w-6 bg-current opacity-40" />}
      <span>{children}</span>
    </p>
  )
}

export function SdgChips({ list, className = '', light = false, size = 'md' }) {
  const sm = size === 'sm'
  // Small square tiles in the official goal colours, modelled on the UN SDG icons.
  return (
    <ul className={`flex flex-wrap items-stretch gap-1.5 ${className}`} aria-label="Sustainable Development Goals">
      {list.map((n) => (
        <li key={n} title={`SDG ${n}: ${sdgNames[n]}`}
          className={`flex flex-col justify-between text-white ${sm ? 'w-[70px] gap-1 p-1.5' : 'w-[84px] gap-2 p-2 sm:w-[92px]'} ${light ? 'ring-1 ring-white/15' : ''}`}
          style={{ background: sdgColors[n], minHeight: sm ? 66 : 84 }}>
          <span className="flex items-baseline gap-1 leading-none">
            <span className="text-[9px] font-bold tracking-[0.08em] opacity-80">SDG</span>
            <span className={`font-display leading-none ${sm ? 'text-[1.25rem]' : 'text-[1.6rem]'}`}>{n}</span>
          </span>
          <span className={`font-semibold leading-[1.1] ${sm ? 'text-[9px]' : 'text-[10.5px]'}`}>{sdgNames[n]}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * A programme's steps as a small staircase graph. A line-drawn figure climbs it one step at a time
 * when it scrolls into view, and each step's name brightens as the figure reaches it; a pennant marks
 * the top. Without motion (or under reduced motion) the figure simply stands on the top step.
 */
const SW = 100, RISE = 19, BASE = 118
const treadY = (k) => BASE - (k + 1) * RISE
export function StepPath({ steps, label = 'Steps', color = '#164B72', className = '' }) {
  const ref = useRef(null)
  const n = steps.length
  const W = n * SW
  let d = `M0 ${BASE}`
  steps.forEach((_, k) => { d += ` L${k * SW} ${treadY(k)} L${(k + 1) * SW} ${treadY(k)}` })
  const fx = (k) => k * SW + SW / 2, fy = (k) => treadY(k)

  useGsap(ref, () => {
    const q = gsap.utils.selector(ref.current)
    const fig = q('.sp-fig')[0], legs = q('.sp-leg'), names = q('.sp-name')
    gsap.set(fig, { x: fx(0), y: fy(0) })
    gsap.set(names, { opacity: 0.4 })
    gsap.set(names[0], { opacity: 1 })
    gsap.set(q('.sp-flag'), { scaleY: 0, transformOrigin: '50% 100%' })
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true }, delay: 0.3 })
    tl.from(q('.sp-stair'), { drawSVG: '0%', duration: 1.1, ease: 'power2.inOut' })
    for (let k = 1; k < n; k++) {
      const at = `step${k}`
      tl.addLabel(at, k === 1 ? '+=0.15' : '+=0.25')
        .to(fig, { x: fx(k), duration: 0.6, ease: 'sine.inOut' }, at)
        .to(fig, { y: fy(k) - 9, duration: 0.3, ease: 'power2.out' }, at)
        .to(fig, { y: fy(k), duration: 0.3, ease: 'power2.in' }, `${at}+=0.3`)
        .to(legs, { rotate: (i) => (i ? -22 : 22), duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut', transformOrigin: '50% 0%' }, at)
        .to(names[k], { opacity: 1, duration: 0.35 }, `${at}+=0.35`)
    }
    tl.to(q('.sp-flag'), { scaleY: 1, duration: 0.5, ease: 'back.out(2)' }, '+=0.05')
  })

  return (
    <figure ref={ref} className={`w-full max-w-[400px] ${className}`}>
      <svg viewBox={`-4 -6 ${W + 8} ${BASE + 30}`} className="block w-full overflow-visible" role="img" aria-label={`${label}: ${steps.join(', ')}`}>
        <path d={`${d} L${W} ${BASE} Z`} fill={color} fillOpacity="0.1" />
        <path className="sp-stair" d={d} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
        <line x1="0" y1={BASE} x2={W} y2={BASE} stroke={color} strokeOpacity="0.35" strokeWidth="1" />
        {steps.map((f, k) => {
          const words = f.split(' ')
          return (
            <text key={f} className="sp-name" x={k * SW + 7} y={treadY(k) + 17} fill={color} style={{ fontSize: 13, fontWeight: 700 }}>
              {words.length > 1 && f.length > 11
                ? words.map((w, j) => <tspan key={j} x={k * SW + 7} dy={j ? 14 : 0}>{w}</tspan>)
                : f}
            </text>
          )
        })}
        {/* pennant at the top */}
        <g className="sp-flag" transform={`translate(${W - 14} ${treadY(n - 1)})`}>
          <line x1="0" y1="0" x2="0" y2="-30" stroke={color} strokeWidth="1.6" />
          <path d="M0 -30 L14 -25 L0 -20 Z" fill="#E99A91" />
        </g>
        {/* the climber: a plain line pictogram */}
        <g className="sp-fig" transform={`translate(${fx(n - 1) - 20} ${fy(n - 1)})`} stroke={color} strokeWidth="2.2" strokeLinecap="round" fill="none">
          <circle cx="0" cy="-27" r="4.2" fill={color} stroke="none" />
          <line x1="0" y1="-21" x2="0" y2="-10" />
          <line x1="0" y1="-18" x2="-5" y2="-12" />
          <line x1="0" y1="-18" x2="5" y2="-13" />
          <line className="sp-leg" x1="0" y1="-10" x2="-3.5" y2="0" />
          <line className="sp-leg" x1="0" y1="-10" x2="3.5" y2="0" />
        </g>
      </svg>
    </figure>
  )
}

/** Pill button with a rolling arrow. Renders <a>. */
export function PillLink({ href, to, children, variant = 'blue', className = '', external = false, ...rest }) {
  const v = {
    blue: 'bg-blue text-ivory hover:bg-blue-deep',
    ivory: 'bg-ivory text-blue-night hover:bg-white',
    ghost: 'border border-white/30 text-white hover:bg-white hover:text-blue-night',
    ink: 'bg-fg text-ivory hover:bg-blue-deep',
    mustard: 'bg-mustard text-forest hover:bg-mustard-light',
    coral: 'bg-coral text-forest hover:bg-[#F0B0A8]',
    forest: 'bg-forest text-ivory hover:bg-forest-deep',
    'ghost-ink': 'border border-fg/25 text-fg hover:bg-fg hover:text-ivory',
  }[variant]
  const cls = `group inline-flex min-h-[48px] items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-[14.5px] font-bold transition-[color,background-color,border-color] duration-300 ${v} ${className}`
  const Tag = to ? Link : 'a'
  const target = to ? { to } : { href, ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }
  return (
    <Tag {...target} {...rest} className={cls}>
      <span>{children}</span>
      <span className="relative grid h-[36px] w-[36px] place-items-center overflow-hidden rounded-full" style={{ background: 'color-mix(in srgb, currentColor 16%, transparent)' }}>
        <ArrowUpRight size={16} className="transition-transform duration-500 ease-out group-hover:-translate-y-6 group-hover:translate-x-6" />
        <ArrowUpRight size={16} className="absolute -translate-x-6 translate-y-6 transition-transform duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </Tag>
  )
}

/** Lines that slide up from a mask. Controlled by `show` (for the hero) or by viewport. */
export function Lines({ lines, className = '', lineClass = '', show, delay = 0, stagger = 0.09, as: Tag = 'h2', ...rest }) {
  const controlled = show !== undefined
  const M = motion[Tag] ?? motion.div
  // once revealed, lift the line masks so doodles drawn on a word aren't clipped
  const [done, setDone] = useState(false)
  // Trigger lives on the unclipped heading itself; masked lines follow via variants.
  return (
    <M className={className} initial="hidden" onAnimationComplete={(v) => v === 'show' && setDone(true)} {...rest}
      {...(controlled ? { animate: show ? 'show' : 'hidden' } : { whileInView: 'show', viewport: { once: true, amount: 0.3 } })}>
      {lines.map((l, i) => (
        <span key={i} className={`block pb-[0.08em] -mb-[0.08em] ${done ? 'overflow-visible' : 'overflow-hidden'}`}>
          <motion.span className={`block ${lineClass}`}
            variants={{ hidden: { y: '108%' }, show: { y: '0%', transition: { duration: 1.1, delay: delay + i * stagger, ease: EASE } } }}>
            {l}
          </motion.span>
        </span>
      ))}
    </M>
  )
}

// ───────────── Brand graphics ─────────────

/** Seamless sine path with integer cycles across `w` so it can loop by sliding −50%. */
export function sinePath(w, h, cycles, amp, phase = 0) {
  let d = ''
  for (let x = 0; x <= w; x += 12) {
    const y = h / 2 + amp * Math.sin((x / w) * Math.PI * 2 * cycles + phase)
    d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)} `
  }
  return d
}

/** Flowing contour lines drawn from the logo's two waves, as a slowly drifting band. */
export function RiverLines({ className = '', colors = ['#164B72', '#76B2E0', '#DCEAF4'], width = 1.4, draw = true, show = true, delay = 0, count = 2 }) {
  const W = 2880, H = 160
  const specs = [[4, 26, 0], [4, 18, 0.9], [2, 30, 2.1], [6, 12, 3.3]].slice(0, count)
  return (
    <div aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      <div className="drift h-full w-[200%]">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-full w-full">
          {specs.map(([c, a, ph], i) => (
            <motion.path key={i} d={sinePath(W, H, c, a, ph)} fill="none" stroke={colors[i % colors.length]} strokeWidth={width} strokeLinecap="round" vectorEffect="non-scaling-stroke"
              initial={draw ? { pathLength: 0, opacity: 0 } : false}
              animate={show ? { pathLength: 1, opacity: 1 } : undefined}
              transition={{ duration: 2.2, delay: delay + i * 0.25, ease: [0.65, 0, 0.35, 1] }}
              style={{ translateY: (i - (count - 1) / 2) * 20 }} />
          ))}
        </svg>
      </div>
    </div>
  )
}

/** NADI's wave as a section edge (fill = currentColor, so pass a text-* class for the next section's ground). */
export function WaveEdge({ className = '', flip = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block h-[40px] w-full sm:h-[64px] ${flip ? 'rotate-180' : ''} ${className}`}>
      <path d="M0 48 C 180 10, 360 10, 540 40 S 900 78, 1080 44 S 1320 12, 1440 34 V80 H0 Z" fill="currentColor" />
    </svg>
  )
}

/** Thin five-colour festival ribbon — the website's one recurring burst of colour. */
export function FestivalRibbon({ className = '' }) {
  const c = ['bg-sky', 'bg-sun', 'bg-coral', 'bg-leaf', 'bg-berry']
  return (
    <div aria-hidden="true" className={`flex h-1.5 w-full ${className}`}>
      {c.map((x) => <span key={x} className={`flex-1 ${x}`} />)}
    </div>
  )
}
