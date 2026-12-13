import { useRef } from 'react'
import { gsap, useGsap } from '../../lib/gsap.js'

/**
 * A project's drawing in the continuous-line style: ONE unbroken ink line runs in along the ground,
 * rises into the project's symbol (overlapping and looping the way a pen does when it never lifts),
 * and runs out again along the ground. The line is written as anchor points, smoothed with a
 * Catmull-Rom spline and given a slight hand tremor, so it reads as drawn rather than constructed.
 *
 *   kappiness          a profile, eyes closed, a knot of thoughts in the head; a cup on its saucer, steam rising
 *   prabodhini         a young reader under a spreading tree, knees up, head bent over an open book
 *   youth-for-action   a paper chain of young volunteers holding hands
 *   ekatva             two rings linked into one, tied with a small heart
 *   navajeevana        a heartbeat that becomes a heart held in two hands
 *
 * mode="hero" draws on load, with a pen nib travelling at the tip; mode="scroll" draws with the scroll.
 * Under reduced motion the finished drawing is simply shown.
 */

// a deterministic wobble, so the line looks hand-drawn but never changes between renders
const tremor = (i) => Math.sin(i * 12.9898) * 0.3 + Math.sin(i * 4.1414) * 0.15

function smooth(points, jitter = 1) {
  const p = points.map(([x, y], i) => [x + tremor(i) * jitter, y + tremor(i + 7) * jitter])
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return d
}

// ground line in from the left edge, and out to the right edge
const IN = [[-60, 284], [10, 283], [70, 285], [120, 283]]
const OUT = (x) => [[x, 286], [x + 70, 284], [x + 140, 286], [x + 210, 284], [760, 285]]

// Kappiness, a mental health café: a person in profile, eyes closed, a knot of thoughts held in the
// head; before them a cup of coffee on its saucer, steam rising. Talk it out over a cup.
// Drawn as exact curves in two weights: the outline, then finer detail.
const lerp = (a, b, t) => a + (b - a) * t
const PERSON_D = 'M-60 285 L120 285 C150 285 158 272 164 256 C172 236 190 226 212 218 C222 214 226 206 224 194 C222 184 212 172 206 156 C198 136 196 112 204 92 C214 66 240 50 270 48 C300 46 322 62 330 88 C334 100 334 108 332 114 C330 118 332 122 336 128 C340 136 346 146 350 152 C352 156 350 160 344 160 C340 161 338 162 338 164 C340 168 342 170 340 173 C338 174 336 175 337 177 C340 180 340 184 336 186 C334 188 334 192 338 198 C340 204 336 210 326 212 C316 213 304 214 300 220 C298 234 302 246 312 258 C318 266 322 276 324 285 L760 285'
// the finer detail: brow, closed eye and lashes
const FACE_D = 'M305 113 C312 109 320 109 327 112 M307 128 C312 132 319 133 325 129 M309 131 L307 135 M315 133 L314 137'
// the knot of thoughts: fine, dense loops wandering within the crown
const KNOT = (() => {
  const path = [[236, 104], [228, 84], [248, 70], [272, 76], [282, 96], [262, 106], [246, 92], [266, 84], [276, 70]]
  const loops = 14, per = 10, pts = []
  for (let i = 0; i <= loops * per; i++) {
    const t = i / (loops * per)
    const seg = Math.min(path.length - 2, Math.floor(t * (path.length - 1)))
    const u = t * (path.length - 1) - seg
    const cx = lerp(path[seg][0], path[seg + 1][0], u), cy = lerp(path[seg][1], path[seg + 1][1], u)
    const r = 9 + 4 * Math.sin(i * 0.37) + 2 * Math.sin(i * 1.3)
    const a = (i / per) * Math.PI * 2 * (1 + 0.1 * Math.sin(i * 0.21))
    pts.push([cx + Math.cos(a) * r * 1.25, cy + Math.sin(a) * r])
  }
  return pts
})()
// the saucer, the cup with a rim that has thickness, and a handle that has thickness
const SAUCER_D = 'M386 281 C386 275 410 272 440 272 C470 272 494 275 494 281 C494 286 470 289 440 289 C410 289 386 286 386 281 Z M404 275 C412 278 468 278 476 275'
const CUP_D = 'M406 214 C406 248 410 262 418 270 C424 276 432 277 440 277 C448 277 456 276 462 270 C470 262 474 248 474 214 C474 210 458 207 440 207 C422 207 406 210 406 214 Z M410 215 C414 218 466 218 470 215 M473 226 C495 222 500 250 482 259 C476 262 469 261 464 259 M472 235 C486 233 488 250 477 252 C473 253 469 252 466 251'
// steam: three tapered wisps, thick at the base and fading to a point
const wisp = (x0, phase, h) => {
  const n = 24, left = [], right = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const x = x0 + Math.sin(t * Math.PI * 1.6 + phase) * 6 * (0.4 + t)
    const y = 200 - t * h
    const w = 1.6 * Math.pow(Math.sin(Math.PI * Math.min(0.98, t * 0.9 + 0.05)), 0.6) * (1 - 0.55 * t)
    // the normal to the centre line, for the width either side
    const dx = Math.cos(t * Math.PI * 1.6 + phase) * 6 * (0.4 + t) * Math.PI * 1.6 + 6 * Math.sin(t * Math.PI * 1.6 + phase), dy = -h
    const len = Math.hypot(dx, dy) || 1
    left.push([x - (dy / len) * w, y + (dx / len) * w])
    right.push([x + (dy / len) * w, y - (dx / len) * w])
  }
  const pts = [...left, ...right.reverse()]
  return 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L') + ' Z'
}
const STEAM_D = [wisp(428, 0, 58), wisp(441, 1.4, 70), wisp(454, 2.6, 54)]

// scale a drawing up from the ground line, about a centre x
const T = (pts, k, cx) => pts.map(([x, y]) => [cx + (x - cx) * k, 285 - (285 - y) * k])
// mirror a set of points about x = 350
const M = (pts) => pts.map(([x, y]) => [700 - x, y])

// Youth for Action: a paper chain of young volunteers, holding hands. One figure, front on, in a
// single outline: up the left leg and side, out along the left arm, over the head, out along the
// right arm, down the right side and leg, then the inside of the legs. `dress` gives a dress;
// `tail` a ponytail.
const FIGURE = (cx, k, { dress = false, tail = false } = {}) => {
  const P = (dx, dy) => [cx + dx * k, 285 - dy * k]
  const head = [P(-6, 156), P(-13, 165), P(-14, 179), P(-8, 190), P(0, 193), P(8, 190), P(14, 179),
    ...(tail ? [P(22, 180), P(28, 168), P(24, 160), P(17, 170)] : []), P(13, 165), P(6, 156)]
  const leftArm = [P(-17, 124), P(-34, 114), P(-47, 106), P(-53, 109), P(-53, 116), P(-46, 119), P(-32, 128), P(-18, 140), P(-11, 149)]
  const rightArm = [P(11, 149), P(18, 140), P(32, 128), P(46, 119), P(53, 116), P(53, 109), P(47, 106), P(34, 114), P(17, 124)]
  const left = dress
    ? [P(-13, 0), P(-12, 38), P(-30, 40), P(-22, 76), P(-15, 104)]
    : [P(-22, 0), P(-19, 40), P(-16, 88), P(-16, 108)]
  const right = dress
    ? [P(15, 104), P(22, 76), P(30, 40), P(12, 38), P(13, 0), P(6, 0), P(6, 38), P(0, 40), P(-6, 38), P(-6, 0)]
    : [P(16, 108), P(16, 88), P(19, 40), P(22, 0), P(9, 0), P(8, 30), P(5, 54), P(0, 60), P(-5, 54), P(-8, 30), P(-9, 0)]
  return [...left, ...leftArm, ...head, ...rightArm, ...right]
}

// Prabodhini: learning under a tree. A spreading tree, its trunk forking into limbs under an uneven
// leafy crown; against it a young reader sits with knees drawn up, head bent over an open book.
// Exact curves, only the lines the picture needs.
// the ground, the trunk with its root flare, and the fork into two limbs (their tips end under the crown)
const TREE_D = 'M-60 285 L190 285 C210 285 222 278 226 262 C232 238 230 214 224 196 C218 178 204 160 188 138 M208 138 C222 156 234 172 244 188 C252 172 262 156 278 136 M298 136 C282 158 270 180 266 202 C262 228 264 252 270 268 C276 280 288 285 306 285 L760 285'
// a side branch
const TWIG_D = 'M212 170 C202 164 190 162 176 164'
// the crown: clusters of foliage of different sizes, rounder on top, flatter underneath
const CROWN_D = 'M150 156 A24 24 0 0 1 128 120 A26 26 0 0 1 140 78 A30 30 0 0 1 184 48 A32 32 0 0 1 236 30 A34 34 0 0 1 292 34 A30 30 0 0 1 340 56 A28 28 0 0 1 372 94 A24 24 0 0 1 366 136 A22 22 0 0 1 334 160 A26 26 0 0 1 290 158 A36 36 0 0 1 246 164 A34 34 0 0 1 200 160 A30 30 0 0 1 150 156 Z'
// where clusters overlap inside the crown
const CLUMPS_D = 'M196 86 A30 30 0 0 1 236 76 M286 80 A30 30 0 0 1 322 96 M170 128 A26 26 0 0 1 206 122 M300 126 A26 26 0 0 1 336 128'
// move a path of absolute M/L/C commands: scale k up from the ground about x = ox
const place = (d, k, ox) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${(ox + (x - ox) * k).toFixed(1)} ${(285 - (285 - y) * k).toFixed(1)}`)
const small = (d) => place(d, 0.62, 300)
// the reader, side on: back against the tree, head bent, face in profile, down to the chest
const READER_D = 'M300 285 C298 262 300 240 306 224 C310 212 316 204 322 198 C324 194 324 190 322 186 C316 178 318 164 330 158 C342 152 356 156 360 166 C363 172 363 176 366 180 C368 183 369 186 366 187 C364 188 364 190 365 191 C365 193 364 195 361 195 C360 198 358 200 355 200 C350 201 346 202 343 205 C340 212 340 220 342 228'
// eyes lowered to the page
const READER_FACE_D = 'M351 173 C353 175 356 175 358 173'
const LEGS_D = 'M314 284 C336 270 360 250 380 236 C386 231 394 232 396 240 C400 254 404 268 406 280 C407 284 414 285 424 285'
const ARM_D = 'M326 206 C330 222 334 236 342 246 C350 254 362 246 370 236'
// the open book, held up on the knees: two pages opening from the spine
const BOOK_D = 'M368 242 C360 236 354 228 352 218 C362 218 372 222 378 230 C386 220 396 214 408 214 C408 226 402 236 392 242 C384 238 376 238 368 242 Z M378 230 L368 242'

// the butterfly's right wings; the left are their mirror
const WING_UP = [[356, 186], [372, 150], [400, 104], [440, 70], [480, 62], [498, 82], [490, 124], [462, 162], [418, 186], [368, 196]]
const WING_LOW = [[362, 204], [398, 212], [424, 236], [422, 264], [398, 278], [374, 264], [360, 228], [354, 210]]

const LINES = {
  kappiness: PERSON_D,
  prabodhini: TREE_D,
  'youth-for-action': [
    ...IN, [150, 284],
    ...FIGURE(185, 1.1), ...FIGURE(295, 1.1, { dress: true, tail: true }), ...FIGURE(405, 1.1), ...FIGURE(515, 1.1, { dress: true }),
    [540, 285],
    ...OUT(580),
  ],
  ekatva: [
    ...IN, [200, 284], [290, 284], [330, 280], [345, 264],
    // a butterfly: up the body, out along both antennae, then each pair of wings in one stroke
    [349, 240], [351, 214], [350, 188], [349, 160], [350, 142],
    [358, 126], [368, 106], [378, 90], [388, 80], [397, 82], [396, 91], [388, 91], [386, 85], [376, 96], [366, 112], [356, 136],
    [346, 130], [336, 110], [326, 94], [314, 82], [305, 82], [304, 91], [312, 91], [314, 85], [324, 98], [334, 114], [346, 138],
    [349, 162], [347, 190],
    ...M(WING_UP), ...M(WING_LOW), [347, 206],
    ...WING_UP, ...WING_LOW,
    [352, 236], [357, 262], [372, 280], [420, 285],
    ...OUT(460),
  ],
  navajeevana: [
    ...IN, [150, 284],
    // a pulse, which becomes the walls and roof of a home
    [176, 284], [186, 266], [196, 300], [208, 214], [220, 304], [232, 272], [244, 284],
    [266, 284], [268, 240], [268, 200], [269, 192], [310, 153], [346, 118], [350, 113], [354, 118], [390, 153], [431, 192], [432, 200], [432, 240], [432, 284],
    // back across the floor, and up into the heart it keeps
    [400, 285], [362, 284], [351, 262],
    [350, 236], [322, 212], [304, 190], [310, 170], [330, 164], [350, 184], [370, 164], [390, 170], [396, 190], [378, 212], [350, 236],
    [349, 262], [360, 284], [440, 285],
    // and the pulse goes on, steadier
    [470, 284], [480, 270], [490, 296], [500, 256], [510, 290], [520, 284], [560, 285],
    ...OUT(590),
  ],
}

// strokes drawn after the main line, in order: the parts of a picture the one line can't reach.
// `paper` fills the stroke with the page colour, so it sits in front of what is behind it.
const EXTRA = {
  kappiness: [{ d: FACE_D, dur: 1.2, w: 1.1 }, { pts: KNOT, exact: true, dur: 2.2, ease: 'power1.out', w: 1.1 }, { d: SAUCER_D, dur: 0.8, paper: true }, { d: CUP_D, dur: 1.2, paper: true }, ...STEAM_D.map((d) => ({ d, steam: true }))],
  prabodhini: [{ d: TWIG_D, dur: 0.6, w: 1.3 }, { d: CROWN_D, dur: 1.8, paper: true }, { d: CLUMPS_D, dur: 0.8, w: 1.2 }, { d: small(READER_D), dur: 1.4, w: 1.5 }, { d: small(READER_FACE_D), dur: 0.3, w: 1.1 }, { d: small(LEGS_D), dur: 0.7, w: 1.5 }, { d: small(ARM_D), dur: 0.5, w: 1.3 }, { d: small(BOOK_D), dur: 0.7, paper: true, w: 1.3 }],
}

export default function ProjectLineArt({ slug, color = '#212D34', mode = 'hero', className = '', viewBox = '40 14 620 290', paper = '#F7F5EF', delay = 0.15, nib: showNib = true }) {
  const ref = useRef(null)
  const pts = LINES[slug]
  const extra = EXTRA[slug] || []
  const dOf = (x) => x.d || smooth(x.pts, x.exact ? 0 : 1)

  useGsap(ref, () => {
    if (!pts) return
    const svg = ref.current
    const paths = [svg.querySelector('.la-line'), ...svg.querySelectorAll('.la-extra')]
    const nib = svg.querySelector('.la-nib')
    // each stroke is drawn by its own progress value; the nib rides the tip of whichever is drawing
    const strokes = paths.map((path) => ({ path, len: path.getTotalLength(), p: 0 }))
    const draw = (st) => () => {
      gsap.set(st.path, { drawSVG: `0% ${st.p * 100}%` })
      if (nib) { const pt = st.path.getPointAtLength(st.p * st.len); nib.setAttribute('cx', pt.x); nib.setAttribute('cy', pt.y) }
    }
    strokes.forEach((st) => gsap.set(st.path, { drawSVG: '0%' }))
    if (nib) gsap.set(nib, { autoAlpha: 1 })
    const scroll = mode === 'scroll'
    const tl = gsap.timeline(scroll
      ? { scrollTrigger: { trigger: svg, start: 'top 85%', end: 'bottom 35%', scrub: 1 } }
      : { delay })
    tl.to(strokes[0], { p: 1, duration: scroll ? 1 : 1.3, ease: 'power2.inOut', onUpdate: draw(strokes[0]) })
    extra.forEach((x, k) => {
      const st = strokes[k + 1]
      if (x.steam) {
        // steam is a filled, tapered shape: it fades in rising, one wisp after another
        gsap.set(st.path, { drawSVG: '100%', autoAlpha: 0, y: 8 })
        tl.to(st.path, { autoAlpha: 1, y: 0, duration: scroll ? 0.4 : 0.7, ease: 'power2.out' }, k > 0 && extra[k - 1].steam ? '<0.15' : undefined)
        return
      }
      if (x.paper) gsap.set(st.path, { fillOpacity: 0 })
      tl.to(st, { p: 1, duration: scroll ? 0.6 : x.dur * 0.5, ease: x.ease || 'power2.inOut', onUpdate: draw(st) })
      if (x.paper) tl.to(st.path, { fillOpacity: 1, duration: 0.3 }, '<')
    })
    if (nib) tl.to(nib, { autoAlpha: 0, duration: 0.3 })
    // steam keeps rising gently once drawn
    if (!scroll) {
      svg.querySelectorAll('.la-steam').forEach((el, k) => {
        gsap.to(el, { y: -6, opacity: 0.45, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: tl.duration() + k * 0.7 })
      })
    }
  }, [slug, mode, delay])

  if (!pts) return null
  const stroke = { stroke: color, strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' }
  return (
    <svg ref={ref} aria-hidden="true" viewBox={viewBox} preserveAspectRatio="xMidYMid meet" className={`pointer-events-none overflow-hidden ${className}`}>
      <path className="la-line" d={typeof pts === 'string' ? pts : smooth(pts)} fill="none" {...stroke} />
      {extra.map((x, k) => (
        x.steam
          ? <path key={k} className="la-extra la-steam" d={dOf(x)} fill={color} />
          : <path key={k} className="la-extra" d={dOf(x)} fill={x.paper ? paper : 'none'} {...stroke} strokeWidth={x.w || 1.8} />
      ))}
      {mode === 'hero' && showNib && <circle className="la-nib" r="3.2" cx="-60" cy="284" fill={color} style={{ visibility: 'hidden' }} />}
    </svg>
  )
}
