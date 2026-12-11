/**
 * Where one sheet of paper is laid over the last — the cut edge of the section below, rising over the
 * bottom of the section above as a low ridgeline (the landing's hills, carried down the page).
 *
 * Deliberately static: a plain filled path with a CSS drop shadow, rasterised once. No SVG filters and
 * no scroll-driven motion — the previous animated, filtered seams were a measurable scrolling cost.
 */

/** Gentle hills from a seed: a few slow sines, so every seam has its own skyline. */
export function ridge(seed, lo, hi) {
  const n = 32, pts = []
  for (let i = 0; i <= n; i++) {
    const x = (1600 * i) / n
    const t = x / 1600
    const v = 0.5 + 0.28 * Math.sin(t * 6.3 * (1 + (seed % 3) * 0.35) + seed) + 0.16 * Math.sin(t * 15.7 + seed * 2.1) + 0.06 * Math.sin(t * 41 + seed)
    pts.push([x, lo + (hi - lo) * (1 - v)])
  }
  let d = `M-60 110 L-60 ${pts[0][1].toFixed(1)} L${pts[0][0]} ${pts[0][1].toFixed(1)}`
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]
    d += ` Q${x0.toFixed(1)} ${y0.toFixed(1)} ${((x0 + x1) / 2).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)}`
  }
  return { d: `${d} L1600 ${pts.at(-1)[1].toFixed(1)} L1660 ${pts.at(-1)[1].toFixed(1)} L1660 110 Z`, at: (x) => pts[Math.round((x / 1600) * n)][1] }
}

/** Kept for compatibility — the seams no longer need a shared filter. */
export function SeamDefs() { return null }

/**
 * @param to    colour of the section below (the paper that rises)
 * @param seed  varies the skyline
 */
export default function PaperSeam({ to, seed = 1 }) {
  const back = ridge(seed + 7, 6, 40), front = ridge(seed, 26, 58)
  return (
    <div aria-hidden="true" className="pointer-events-none relative z-20 h-0">
      <svg viewBox="0 0 1600 80" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-[2px] h-[clamp(30px,4vw,64px)] w-full overflow-visible">
        <path d={back.d} fill={to} opacity="0.45" />
        <path d={front.d} fill={to} className="seam-cut" />
      </svg>
    </div>
  )
}
