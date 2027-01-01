import { useEffect, useRef, useState } from 'react'
import { motion, animate, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'

/** Rises into place with a slight tilt that settles — a sheet of paper set down, as on the landing. */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px 0px' }} transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </M>
  )
}

/** Word-by-word masked reveal. `accent` words get serif-italic treatment.
 *  The in-view trigger lives on the (unclipped) wrapper, so it always fires. */
export function SplitWords({ text, className = '', delay = 0, as: Tag = 'h2', accent = '', accentClass = 'font-serif font-normal italic' }) {
  return (
    <Tag className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <motion.span key={i} aria-hidden="true" className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom"
          initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px 0px' }}>
          <motion.span className={`inline-block ${accent && w.startsWith(accent) ? accentClass : ''}`}
            variants={{ hidden: { y: '115%' }, show: { y: 0, transition: { duration: 0.75, delay: delay + i * 0.06, ease: [0.2, 0.7, 0.2, 1] } } }}>
            {w}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  )
}

function Word({ w, i, n, prog }) {
  const o = useTransform(prog, [i / n, (i + 1) / n], [0.32, 1])
  return <motion.span style={{ opacity: o }} className="mr-[0.25em] inline-block">{w}</motion.span>
}
/** Text that lights up word-by-word as you scroll. */
export function WordsOnScroll({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  return <p ref={ref} className={className}>{words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} prog={scrollYProgress} />)}</p>
}

export function Parallax({ children, offset = 60, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full">{children}</motion.div>
    </div>
  )
}

/** Masked image reveal with a slow inner zoom. */
// The in-view trigger must sit on an UNCLIPPED wrapper: Chrome's IntersectionObserver measures a target
// after its own clip-path, so a fully clipped element can never register as visible.
/**
 * A photograph as a sheet of paper, torn at the edges, lifted off the page by a soft shadow — and set
 * down as it scrolls in: it rises with a slight tilt that settles flat, the picture easing in beneath.
 * The same gesture as the landing's paper layers rising into place.
 */
// three ways a photograph opens: up from the bottom, across from the side, or on a diagonal
const WIPES = [
  { from: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)', to: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' },
  { from: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)', to: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' },
  { from: 'polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)', to: 'polygon(0% -60%, 160% 0%, 100% 100%, 0% 100%)' },
]
let wipeCount = 0
export function ImageReveal({ children, className = '', delay = 0, parallax = true }) {
  // A photograph opens (one of three wipes, varied down the page), settles from a slow zoom while it
  // develops from black-and-white into colour, then drifts a little against the scroll.
  // The in-view trigger sits on the unclipped outer box — Chrome never reports a fully clipped element as visible.
  const ref = useRef(null)
  const [w] = useState(() => WIPES[wipeCount++ % WIPES.length])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ['-5%', '5%'] : ['0%', '0%'])
  return (
    <motion.div ref={ref} data-cursor="View" className={`group ${/\b(absolute|fixed|sticky)\b/.test(className) ? '' : 'relative'} ${className}`}
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      <motion.div className="absolute inset-0 overflow-hidden" style={{ borderRadius: 'inherit' }}
        variants={{ hidden: { clipPath: w.from }, show: { clipPath: w.to, transition: { duration: 1.4, delay, ease: [0.76, 0, 0.24, 1] } } }}>
        <motion.div className="absolute inset-x-0 -inset-y-[6%]" style={{ y }}>
          <motion.div className="h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
            variants={{ hidden: { scale: 1.3, filter: 'grayscale(1) contrast(1.1)' }, show: { scale: 1, filter: 'grayscale(0) contrast(1)', transition: { scale: { duration: 2.2, delay: delay + 0.1, ease: [0.16, 1, 0.3, 1] }, filter: { duration: 1.8, delay: delay + 0.5, ease: 'easeOut' } } } }}>
            {children}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/** Element gently pulled toward the cursor. */
export function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 220, damping: 16 }), y = useSpring(my, { stiffness: 220, damping: 16 })
  return (
    <motion.div ref={ref} style={{ x, y }} className={`inline-block ${className}`}
      onMouseMove={(e) => { const r = ref.current.getBoundingClientRect(); mx.set((e.clientX - r.left - r.width / 2) * strength); my.set((e.clientY - r.top - r.height / 2) * strength) }}
      onMouseLeave={() => { mx.set(0); my.set(0) }}>
      {children}
    </motion.div>
  )
}

export function CountUp({ to, suffix = '', duration = 2.2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    const c = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (l) => setV(Math.round(l)) })
    return () => c.stop()
  }, [inView, to, duration])
  // the final figure, invisible, holds the space from the start, so the count runs in place and the
  // words around it never reflow while it climbs
  return (
    <span ref={ref} className="inline-grid tabular-nums">
      <span aria-hidden="true" className="invisible [grid-area:1/1]">{to.toLocaleString('en-US')}{suffix}</span>
      <span className="[grid-area:1/1]">{v.toLocaleString('en-US')}{suffix}</span>
    </span>
  )
}