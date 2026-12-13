import { useLayoutEffect, useRef, useState } from 'react'
/**
 * Where one colour field meets the next — a hard diagonal cut of the section below, rising over the
 * bottom of the section above.
 *
 * Deliberately static: a plain filled path with a CSS drop shadow, rasterised once. No SVG filters and
 * no scroll-driven motion — the previous animated, filtered seams were a measurable scrolling cost.
 */

/** A straight diagonal cut from a seed: odd seeds rise to the right, even seeds fall. Hard edges, no hills. */
export function ridge(seed, lo, hi) {
  // a torn paper edge: a slow swell, broken by small irregular tears (seeded, so each seam is its own)
  let r = (seed * 9301 + 49297) % 233280
  const rand = () => { r = (r * 9301 + 49297) % 233280; return r / 233280 }
  const n = 140, pts = []
  for (let i = 0; i <= n; i++) {
    const x = (1600 * i) / n, t = x / 1600
    const swell = 0.5 + 0.26 * Math.sin(t * 5.1 * (1 + (seed % 3) * 0.3) + seed) + 0.12 * Math.sin(t * 13.3 + seed * 1.7)
    const tear = (rand() - 0.5) * 0.16 + (rand() < 0.08 ? (rand() - 0.5) * 0.3 : 0)
    pts.push([x, lo + (hi - lo) * (1 - Math.min(1, Math.max(0, swell + tear)))])
  }
  const d = `M-60 110 L-60 ${pts[0][1].toFixed(1)} ` + pts.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ` L1660 ${pts.at(-1)[1].toFixed(1)} L1660 110 Z`
  return { d, at: (x) => pts[Math.round((x / 1600) * n)][1] }
}

/** Kept for compatibility — the seams no longer need a shared filter. */
export function SeamDefs() { return null }

const CLEAR = (c) => !c || c === 'transparent' || /rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(c)

/** The colour showing at the very bottom of an element: its own ground, or that of a full-width last child flush with its bottom. */
function bottomColour(el) {
  let best = null, cur = el
  for (let depth = 0; cur && depth < 6; depth++) {
    const bg = getComputedStyle(cur).backgroundColor
    if (!CLEAR(bg)) best = bg
    const r = cur.getBoundingClientRect()
    cur = [...cur.children].reverse().find((c) => {
      const cr = c.getBoundingClientRect()
      return cr.height > 0 && Math.abs(cr.bottom - r.bottom) < 2 && cr.width >= r.width - 2
    })
  }
  return best
}

/** the element just before the seam in the page (climbing out of wrappers when the seam opens one) */
function before(el) {
  let cur = el
  while (cur && !cur.previousElementSibling) cur = cur.parentElement
  return cur?.previousElementSibling ?? null
}

/**
 * The torn edge between two sections. It takes its own strip of the page — the colour of the section
 * above, torn into the colour of the section below — so it never sits on top of either section's content.
 * @param to    colour of the section below
 * @param seed  varies the tear
 */
export default function PaperSeam({ to, seed = 1 }) {
  const ref = useRef(null)
  const [from, setFrom] = useState(null)
  const back = ridge(seed + 5, 8, 40), front = ridge(seed, 26, 58)
  useLayoutEffect(() => {
    const read = () => { const p = before(ref.current); setFrom(p ? bottomColour(p) : null) }
    read()
    const ro = new ResizeObserver(read)
    const p = before(ref.current)
    if (p) ro.observe(p)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none relative h-[clamp(28px,3.6vw,56px)] overflow-hidden" style={{ background: from || 'transparent' }}>
      <svg viewBox="0 26 1600 54" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d={back.d} fill={to} opacity="0.45" />
        <path d={front.d} fill={to} />
      </svg>
    </div>
  )
}
