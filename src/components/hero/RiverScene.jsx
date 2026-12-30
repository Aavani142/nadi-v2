import { createContext, useContext } from 'react'
import { Kappiness, Hamlet, Place } from './Places.jsx'

/**
 * The landing's world: a Kerala backwater at golden hour, made like cut paper — layered hills, coconut
 * palms, a river with a vallam (country boat), and NADI's people on the near bank: two flying kites,
 * a child pointing up, two students sitting in conversation, someone watching.
 *
 * Each depth is its own full-bleed <svg> (same viewBox, anchored bottom-right), so NadiHero can move
 * the layers independently for parallax as plain composited transforms; the paper filter (torn edge,
 * grain, a soft cast shadow) then renders once and is never re-run while things move. Only the kites
 * animate inside their SVG (CSS).
 */

export const VB = '0 0 1600 900'
const AR = 'xMaxYMax slice'
// Portrait screens (phones, upright tablets) show the whole scene, exactly as on desktop, fitted to the
// width along the bottom; the dusk sky simply continues upward behind the name.
const AR_PORTRAIT = 'xMidYMax meet'
/** true on portrait screens; NadiHero provides it */
export const Portrait = createContext(false)

// ── palette: dusk over the backwaters, people in festival colour ─────────────
export const P = {
  hillFar: '#7480A0', hillFar2: '#5E6C8E', land: '#4E6B5A', land2: '#41604F', palm: '#2C4838', palm2: '#3A5A45', trunk: '#4A3628',
  bank: '#7D7A3F', bank2: '#5D6131', grass: '#4B5724', grass2: '#6E7A34',
  coral: '#F2643D', saffron: '#F6A623', teal: '#14A39A', magenta: '#D6336C', indigo: '#4C5FD5', leaf: '#3BAA5C',
  mustard: '#E8B931', denim: '#2F4A73', charcoal: '#2B2B33', cream: '#F3E9DA', ink: '#1E1612', plum: '#7B3FA0',
}
export const SKIN = ['#8D5524', '#A0673A', '#C68642', '#7A4A2A', '#B97A4F']

/** Shared defs — the paper filter and gradients — rendered once, referenced by every layer. */
export function SceneDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        {/* cut paper: a slightly torn edge, fibre grain, and a soft shadow onto the layer below */}
        <filter id="rs-paper" x="-4%" y="-8%" width="108%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="6" xChannelSelector="R" yChannelSelector="G" result="torn" />
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="9" result="grain" />
          <feColorMatrix in="grain" type="saturate" values="0" result="g" />
          <feComponentTransfer in="g" result="g2">
            <feFuncR type="linear" slope="0.4" intercept="0.72" /><feFuncG type="linear" slope="0.4" intercept="0.72" />
            <feFuncB type="linear" slope="0.4" intercept="0.72" /><feFuncA type="linear" slope="0" intercept="1" />
          </feComponentTransfer>
          <feBlend in="torn" in2="g2" mode="multiply" result="tex" />
          <feComposite in="tex" in2="torn" operator="in" result="cut" />
          <feDropShadow in="cut" dx="0" dy="4" stdDeviation="4" floodColor="#1c140c" floodOpacity="0.32" />
        </filter>
        {/* the same, finer, for small things (people, kites, the boat) */}
        <filter id="rs-paper-s" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" result="grain" />
          <feColorMatrix in="grain" type="saturate" values="0" result="g" />
          <feComponentTransfer in="g" result="g2">
            <feFuncR type="linear" slope="0.35" intercept="0.76" /><feFuncG type="linear" slope="0.35" intercept="0.76" />
            <feFuncB type="linear" slope="0.35" intercept="0.76" /><feFuncA type="linear" slope="0" intercept="1" />
          </feComponentTransfer>
          <feBlend in="SourceGraphic" in2="g2" mode="multiply" result="tex" />
          <feComposite in="tex" in2="SourceGraphic" operator="in" result="cut" />
          <feDropShadow in="cut" dx="0" dy="2" stdDeviation="1.5" floodColor="#1c140c" floodOpacity="0.35" />
        </filter>
        {/* long horizontal streaks for water */}
        <filter id="rs-streaks" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.003 0.08" numOctaves="2" seed="11" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.95  0 0 0 0 0.88  0 0 1.6 0 -0.82" />
        </filter>
        <linearGradient id="rs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1C3557" /><stop offset="0.38" stopColor="#4F5F86" />
          <stop offset="0.62" stopColor="#C98A73" /><stop offset="0.78" stopColor="#F2B27E" /><stop offset="1" stopColor="#F7D3A0" />
        </linearGradient>
        <linearGradient id="rs-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B99AA6" /><stop offset="0.22" stopColor="#7F8FB0" />
          <stop offset="0.5" stopColor="#3F7290" /><stop offset="1" stopColor="#1F4A63" />
        </linearGradient>
        <linearGradient id="rs-bank" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.bank} /><stop offset="1" stopColor={P.bank2} />
        </linearGradient>
        <radialGradient id="rs-sun">
          <stop offset="0" stopColor="#FFE2A8" /><stop offset="0.6" stopColor="#F7B36A" /><stop offset="1" stopColor="#F29A5A" />
        </radialGradient>
        <radialGradient id="rs-lampglow">
          <stop offset="0" stopColor="#FFD58A" stopOpacity=".75" /><stop offset=".45" stopColor="#FFC56A" stopOpacity=".3" /><stop offset="1" stopColor="#FFC56A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rs-glow">
          <stop offset="0" stopColor="#FFD9A0" stopOpacity="0.55" /><stop offset="1" stopColor="#FFD9A0" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

const Layer = ({ children, className = '' }) => {
  const portrait = useContext(Portrait)
  return <svg viewBox={VB} preserveAspectRatio={portrait ? AR_PORTRAIT : AR} className={`absolute inset-0 h-full w-full ${className}`} aria-hidden="true">{children}</svg>
}

// ── sky ──────────────────────────────────────────────────────────────────────
export function Sky() {
  const portrait = useContext(Portrait)
  const cloud = (x, y, w, c, o) => (
    <path d={`M${x} ${y} C${x + w * 0.1} ${y - 22} ${x + w * 0.3} ${y - 26} ${x + w * 0.42} ${y - 12} C${x + w * 0.55} ${y - 34} ${x + w * 0.8} ${y - 28} ${x + w * 0.86} ${y - 8} C${x + w * 0.95} ${y - 10} ${x + w} ${y - 4} ${x + w} ${y} Z`} fill={c} opacity={o} />
  )
  return (
    <Layer>
      {/* portrait: the sky reaches far above the scene, the same gradient spread over the taller frame */}
      {portrait ? <rect x="-400" y="-2600" width="2400" height="3500" fill="url(#rs-sky)" /> : <rect y="-400" width="1600" height="1300" fill="url(#rs-sky)" />}
      <circle cx="1240" cy="560" r="300" fill="url(#rs-glow)" />
      <g filter="url(#rs-paper)">
        <circle className="rs-sun" cx="1240" cy="560" r="92" fill="url(#rs-sun)" />
        {cloud(140, 300, 360, '#E9B9A0', 0.85)}
        {cloud(1330, 420, 260, '#F4C9A8', 0.9)}
      </g>
    </Layer>
  )
}

// ── far hills ────────────────────────────────────────────────────────────────
export function FarHills() {
  return (
    <Layer>
      <g filter="url(#rs-paper)">
        <path d="M0 590 C110 540 220 506 340 530 S560 590 700 548 S900 480 1040 520 S1300 584 1420 540 S1560 500 1600 520 L1600 720 L0 720 Z" fill={P.hillFar} />
        <path d="M0 630 C160 600 300 586 460 606 S760 640 900 616 S1160 584 1320 606 S1520 630 1600 612 L1600 720 L0 720 Z" fill={P.hillFar2} />
      </g>
      {/* egrets fly low, over the hills and the water, well clear of the navigation and the words */}
      <Flock x={1500} y={556} s={0.95} />
      <Flock x={620} y={590} s={0.75} n={4} delay={-30} />
    </Layer>
  )
}

// ── banks with palms ─────────────────────────────────────────────────────────
/**
 * A Kerala country boat (vallam), drawn in proportion: a long, slim hull with a raised prow and plank
 * lines, a low load of coir sacks, and a boatman in a mundu and head towel standing at the stern,
 * poling with a long bamboo pole. Origin: the waterline at the hull's middle; about 220 units long.
 */
export function Vallam() {
  const skin = SKIN[3]
  return (
    <g>
      <ellipse cx="0" cy="11" rx="100" ry="4.5" fill="#0B1E2E" opacity=".35" />
      {/* the pole, into the water behind the stern */}
      <path d="M-18 -124 L-112 22" stroke="#8C6B3F" strokeWidth="2.4" strokeLinecap="round" />
      {/* the boatman */}
      <path d="M-64 -40 L-66 -6 L-49 -6 L-50 -40 Z" fill="#ECE5D3" />
      <path d="M-63 -30 L-52 -30" stroke="#CFC6B0" strokeWidth="1.2" />
      <path d="M-65 -40 L-64 -64 Q-57 -69 -50 -64 L-49 -40 Z" fill="#3E5D78" />
      <path d="M-59.5 -69 L-54.5 -69 L-55 -64 L-59 -64 Z" fill={skin} />
      <circle cx="-57" cy="-74.5" r="5.6" fill={skin} />
      <path d="M-63 -75 Q-62 -83 -57 -83 Q-51 -83 -50.5 -76 Q-54 -78.5 -57 -78.5 Q-60 -78.5 -63 -75 Z" fill="#ECE5D3" />
      <path d="M-51 -64 Q-41 -70 -36 -94" stroke={skin} strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M-63 -63 Q-71 -56 -67 -50" stroke={skin} strokeWidth="3.4" strokeLinecap="round" fill="none" />
      {/* the hull */}
      <path d="M-106 -15 C-98 -8 -82 6 -42 8 L52 8 C82 6 100 -6 110 -28 C112 -32 108 -34 105 -30 C96 -17 82 -8 52 -6 L-42 -6 C-76 -6 -96 -10 -106 -15 Z" fill="#2B1C12" />
      <path d="M-100 -12 C-82 -5 -62 -4 -42 -4 L52 -4 C80 -6 96 -14 106 -28" stroke="#7A5332" strokeWidth="2.2" fill="none" />
      <path d="M-90 -2 C-72 3 -54 4 -42 4 L52 4 C72 3 88 -2 99 -11" stroke="#4A3020" strokeWidth="1.2" fill="none" />
      {/* a low load of coir sacks */}
      <path d="M6 -5 C9 -21 38 -23 44 -5 Z" fill="#B98C4C" />
      <path d="M30 -5 C34 -17 58 -18 64 -5 Z" fill="#9A6F37" />
      <path d="M14 -12 Q25 -15 36 -12 M38 -10 Q48 -13 58 -10" stroke="#7E5A2B" strokeWidth="1" fill="none" />
    </g>
  )
}

/**
 * A coconut palm as it really grows: a slender trunk, swollen at the foot and tapering, curving up with
 * its ring scars; a crown of long pinnate fronds — the upper ones arching, the lower ones hanging —
 * each a midrib with fine leaflets falling from both sides; a cluster of nuts under the crown and an
 * old brown frond hanging below.
 */
export function Palm({ x, y, h, lean = 0.25, s = 1, c = P.palm }) {
  const tx = x + h * lean, ty = y - h
  const cx = x + h * lean * 0.2, cy = y - h * 0.55 // trunk curve control
  const at = (t) => [(1 - t) ** 2 * x + 2 * (1 - t) * t * cx + t * t * tx, (1 - t) ** 2 * y + 2 * (1 - t) * t * cy + t * t * ty]
  const tan = (t) => { const dx = 2 * (1 - t) * (cx - x) + 2 * t * (tx - cx), dy = 2 * (1 - t) * (cy - y) + 2 * t * (ty - cy), l = Math.hypot(dx, dy); return [dx / l, dy / l] }
  // trunk outline: wide at the foot, narrowing to the crown
  const N = 14, L = [], R = [], rings = []
  for (let i = 0; i <= N; i++) {
    const t = i / N, [px, py] = at(t), [ux, uy] = tan(t), w = s * (3.2 + 3.4 * (1 - t) ** 3 + 1.2 * (1 - t))
    L.push([px - uy * -w, py + ux * -w]); R.push([px + uy * -w, py - ux * -w])
  }
  const rn = Math.max(6, Math.round(h / (7 * s)))
  for (let i = 1; i < rn; i++) {
    const t = i / rn, [px, py] = at(t), [ux, uy] = tan(t), w = s * (3.2 + 3.4 * (1 - t) ** 3 + 1.2 * (1 - t))
    rings.push(`M${px + uy * w} ${py - ux * w} Q${px + ux * 1.4 * s} ${py + uy * 1.4 * s + 1.2 * s} ${px - uy * w} ${py + ux * w}`)
  }
  const trunk = `M${L.map((q) => q.join(' ')).join(' L')} L${R.reverse().map((q) => q.join(' ')).join(' L')} Z`

  // fronds: angle from the crown (0 = right, -90 = up); the lower ones droop hard
  const ANG = [-196, -176, -158, -141, -124, -106, -90, -73, -56, -38, -20, -2, 16]
  const fronds = ANG.map((deg, i) => {
    const a = (deg * Math.PI) / 180 + lean * 0.25, len = s * (64 + ((i * 7) % 5) * 5)
    const down = Math.max(0, Math.sin(a) + 0.35) // 0 for the upright ones, more for the side ones
    const ex = tx + Math.cos(a) * len, ey = ty + Math.sin(a) * len * 0.72 + len * 0.42 * (0.4 + down)
    const mx = tx + Math.cos(a) * len * 0.5, my = ty + Math.sin(a) * len * 0.5 - len * 0.16
    const q = (t) => [(1 - t) ** 2 * tx + 2 * (1 - t) * t * mx + t * t * ex, (1 - t) ** 2 * ty + 2 * (1 - t) * t * my + t * t * ey]
    let leaflets = ''
    const K = 20
    for (let k = 2; k < K; k++) {
      const t = k / K, [px, py] = q(t), [qx, qy] = q(Math.min(1, t + 0.02))
      let ux = qx - px, uy = qy - py; const l = Math.hypot(ux, uy) || 1; ux /= l; uy /= l
      const ll = s * (4 + 15 * Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 0.7)
      for (const side of [1, -1]) {
        let dx = -uy * side * 0.7 + ux * 0.35, dy = ux * side * 0.7 + uy * 0.35 + 0.95
        const dl = Math.hypot(dx, dy); dx /= dl; dy /= dl
        leaflets += `M${px.toFixed(1)} ${py.toFixed(1)} q${(dx * ll * 0.5).toFixed(1)} ${(dy * ll * 0.5 - ll * 0.08).toFixed(1)} ${(dx * ll).toFixed(1)} ${(dy * ll).toFixed(1)} `
      }
    }
    const col = i % 3 === 0 ? P.palm2 : i % 3 === 1 ? c : '#466B4C'
    return (
      <g key={i}>
        <path d={leaflets} stroke={col} strokeWidth={1.15 * s} strokeLinecap="round" fill="none" />
        <path d={`M${tx} ${ty} Q${mx} ${my} ${ex} ${ey}`} stroke="#5C6B3E" strokeWidth={1.5 * s} fill="none" strokeLinecap="round" />
      </g>
    )
  })
  // an old frond hanging brown below the crown
  const old = `M${tx} ${ty + 3 * s} q${-8 * s} ${10 * s} ${-12 * s} ${34 * s}`
  return (
    <g>
      <path d={trunk} fill={P.trunk} />
      <path d={`M${at(0.02).join(' ')} Q${cx + 2.5 * s} ${cy} ${tx + 1.5 * s} ${ty}`} stroke="#6E5A48" strokeWidth={1.6 * s} fill="none" opacity=".8" />
      <path d={rings.join(' ')} stroke="#2E221A" strokeWidth={0.8 * s} fill="none" opacity=".55" />
      <path d={old} stroke="#7A6345" strokeWidth={2.4 * s} fill="none" strokeLinecap="round" />
      <path d={old} stroke="#8E7652" strokeWidth={7 * s} strokeDasharray={`${1 * s} ${2.2 * s}`} fill="none" opacity=".7" />
      {fronds}
      <g fill="#6B5A2E">
        {[[-4, 5], [3, 6], [0, 9], [-6, 10], [5, 11]].map(([dx, dy], i) => <circle key={i} cx={tx + dx * s} cy={ty + dy * s} r={3.3 * s} fill={i % 2 ? '#7C6A34' : '#5E5A2C'} />)}
      </g>
    </g>
  )
}

// far bank, upstream to down: the light reaches these last-to-first
const HAMLET = [
  { slug: 'prabodhini', x: 452, y: 642, s: 0.34, v: 1, trees: [[430, 640, 1.1, true], [520, 628, 0.5, false, true]] },
  { slug: 'navajeevana', x: 586, y: 660, s: 0.38, v: 0, trees: [[668, 652, 1.2, true], [578, 652, 0.55, false, true]] },
  { slug: 'youth-for-action', x: 716, y: 674, s: 0.42, v: 2 },
  { slug: 'ekatva', x: 900, y: 684, s: 0.44, v: 1, flip: true, trees: [[930, 680, 1.25, true]] },
]

/** `front`: only the palm that stands in front of the name (the rest of the bank sits behind it). */
export function Banks({ front = false }) {
  if (front) return <Layer><g filter="url(#rs-paper-s)"><Palm x={360} y={638} h={200} lean={0.24} s={1.1} /></g></Layer>
  return (
    <Layer>
      <g filter="url(#rs-paper)">
        <path d="M0 650 C200 618 420 626 640 652 C760 666 860 670 968 668 L1000 700 L1000 900 L0 900 Z" fill={P.land} />
        <path d="M930 720 C980 680 1010 666 1050 662 C1200 640 1400 628 1600 636 L1600 900 L930 900 Z" fill={P.land2} />
      </g>
      <g filter="url(#rs-paper-s)">
        <Palm x={120} y={644} h={170} lean={0.18} />
        <Palm x={230} y={636} h={130} lean={-0.2} s={0.85} c={P.palm2} />
        <Palm x={520} y={646} h={150} lean={-0.12} s={0.9} />
        <Palm x={640} y={654} h={112} lean={0.3} s={0.75} c={P.palm2} />
        <Palm x={820} y={664} h={86} lean={-0.2} s={0.6} />
        <Palm x={1130} y={652} h={96} lean={0.22} s={0.62} />
        <Palm x={1250} y={642} h={140} lean={-0.18} s={0.85} c={P.palm2} />
        <Palm x={1380} y={636} h={190} lean={0.2} s={1.05} />
        <Palm x={1530} y={636} h={150} lean={-0.25} s={0.9} />
      </g>
      {/* a hamlet on the far bank whose lights come on one by one, spreading out from Kappiness:
          each home opens one of NADI's initiatives */}
      <Hamlet homes={HAMLET} />
    </Layer>
  )
}

// ── river ────────────────────────────────────────────────────────────────────
const RIVER = 'M968 666 C840 712 560 758 320 812 C180 846 60 872 -20 900 L760 900 C820 860 900 806 980 760 C1020 728 1050 690 1052 662 Z'

export function River() {
  return (
    <Layer>
      <clipPath id="rs-river-clip"><path d={RIVER} /></clipPath>
      <g filter="url(#rs-paper)"><path d={RIVER} fill="url(#rs-river)" /></g>
      <g clipPath="url(#rs-river-clip)">
        <rect x="0" y="640" width="1100" height="260" filter="url(#rs-streaks)" opacity=".55" />
        {/* the sun's path on the water */}
        
      </g>
      {/* a vallam with its rower */}
      <g className="rs-boat" filter="url(#rs-paper-s)">
        <g transform="translate(610 800) scale(.92)"><g className="rs-rock">
          <Vallam />
        </g></g>
      </g>
    </Layer>
  )
}

// ── people ───────────────────────────────────────────────────────────────────
const rad = (d) => (d * Math.PI) / 180
const A1 = 17, A2 = 17
const SH = -82 // shoulder height (standing)
function limb([sx, sy], [a, b]) {
  const e = [sx + A1 * Math.sin(rad(a)), sy + A1 * Math.cos(rad(a))]
  return { e, h: [e[0] + A2 * Math.sin(rad(a + b)), e[1] + A2 * Math.cos(rad(a + b))] }
}

/** Fig geometry, so kite strings can find the hand. */
export function handOf({ x, y, s = 1, face = 1, sit, arm }) {
  const lift = sit ? 28 : 0
  const { h } = limb([5.5, SH + lift], arm)
  return [x + face * s * h[0], y + s * h[1]]
}

// grown-up clothing: deep, muted colours, not festival primaries
export const WEAR = {
  terracotta: '#B9573C', teal: '#1E6B68', indigo: '#36487F', ochre: '#C9922E', maroon: '#7E2D41',
  offwhite: '#E9E2CF', olive: '#62703A', slate: '#3C4A5C', sand: '#B8A07A', charcoal: '#2A2B31', grey: '#BDB6AA',
}

/**
 * A paper figure of an adult seen from a distance, facing +x (face -1 mirrors). Feet at (x, y), ~100
 * units tall, in adult proportions (head about one-seventh of the height), slim limbs.
 * bottom: trousers; mundu / kurta change the cut. hold: book, clipboard, stick.
 */
export function Fig({ x, y, s = 1, face = 1, skin = SKIN[1], hair = 'short', hairC = P.ink, top, bottom = WEAR.slate, kurta, mundu, sit, arm = [10, 8], back = [-8, 0], hold }) {
  const lift = sit ? 28 : 0
  const hr = 6.2
  const hd = [1.5, -93 + lift]
  const F = limb([5.5, SH + lift], arm), B = limb([-5.5, SH + lift], back)
  const hem = kurta ? -36 + lift : -47 + lift
  return (
    <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
      <ellipse cx={sit ? 10 : 0} cy="0" rx={sit ? 22 : 12} ry="2.6" fill="#000" opacity=".22" />
      {hold === 'stick' && <path d={`M${F.h[0] + 1} ${F.h[1] - 2} L${F.h[0] + 5} -1`} stroke="#5A4128" strokeWidth="2" strokeLinecap="round" />}
      {hair === 'long' && <path d={`M${hd[0] - 6} ${hd[1] - 3} L${hd[0] - 8} ${hd[1] + 20} Q${hd[0] - 4} ${hd[1] + 23} ${hd[0] - 1} ${hd[1] + 19} L${hd[0] - 1} ${hd[1] + 2} Z`} fill={hairC} />}
      <path d={`M-5.5 ${SH + lift} L${B.e[0]} ${B.e[1]} L${B.h[0]} ${B.h[1]}`} stroke={top} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity=".85" />
      {sit ? (
        <g stroke={bottom} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M-2 -20 L17 -34 L24 -4" /><path d="M3 -19 L22 -29 L31 -4" opacity=".88" />
        </g>
      ) : mundu ? (
        <path d="M-8 -48 L8 -48 L9.5 -3 L-9.5 -3 Z" fill={bottom} />
      ) : (
        <g fill={bottom}>
          <path d="M-7 -48 L0 -48 L-2.5 -3 L-6.5 -3 Z" opacity=".88" /><path d="M0 -48 L7 -48 L6 -3 L2 -3 Z" />
        </g>
      )}
      {mundu && !sit && <path d="M-7.5 -30 L7.5 -30" stroke="#000" strokeOpacity=".12" strokeWidth="1" />}
      <g fill={P.charcoal}>{sit ? <><ellipse cx="25" cy="-2.4" rx="4.4" ry="2.2" /><ellipse cx="32" cy="-2.4" rx="4.4" ry="2.2" /></> : <><ellipse cx="-4.5" cy="-2.2" rx="4.4" ry="2.2" /><ellipse cx="5.5" cy="-2.2" rx="4.4" ry="2.2" /></>}</g>
      <path d={`M-8.5 ${SH + 3 + lift} C-8.5 ${SH - 3 + lift} -5 ${SH - 5 + lift} 0 ${SH - 5 + lift} C5 ${SH - 5 + lift} 8.5 ${SH - 3 + lift} 8.5 ${SH + 3 + lift} L${kurta ? 10.5 : 8} ${hem} L${kurta ? -10.5 : -8} ${hem} Z`} fill={top} />
      <path d={`M${hd[0] - 2.4} ${hd[1] + 5} L${hd[0] + 2.4} ${hd[1] + 5} L${hd[0] + 2} ${SH - 4 + lift} L${hd[0] - 2} ${SH - 4 + lift} Z`} fill={skin} />
      {hair === 'hijab' ? (
        <>
          <path d={`M${hd[0] - 9} ${hd[1] + 12} C${hd[0] - 10} ${hd[1] - 11} ${hd[0] + 10} ${hd[1] - 11} ${hd[0] + 9} ${hd[1] + 12} Z`} fill={hairC} />
          <ellipse cx={hd[0] + 2.4} cy={hd[1] + 0.6} rx="4.4" ry="5.2" fill={skin} />
        </>
      ) : (
        <>
          <circle cx={hd[0]} cy={hd[1]} r={hr} fill={skin} />
          <path d={`M${hd[0] - hr - 0.4} ${hd[1] + 1} C${hd[0] - hr} ${hd[1] - hr - 2} ${hd[0] + hr} ${hd[1] - hr - 2} ${hd[0] + hr + 0.4} ${hd[1] - 1.5} Q${hd[0] + 1} ${hd[1] - 4} ${hd[0] - 2} ${hd[1] - 2} Q${hd[0] - 4} ${hd[1] + 2} ${hd[0] - hr - 0.4} ${hd[1] + 1} Z`} fill={hairC} />
          {hair === 'bun' && <circle cx={hd[0] - 5.5} cy={hd[1] - 4.5} r="3" fill={hairC} />}
        </>
      )}
      <path d={`M5.5 ${SH + lift} L${F.e[0]} ${F.e[1]} L${F.h[0]} ${F.h[1]}`} stroke={top} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx={F.h[0]} cy={F.h[1]} r="2" fill={skin} />
      {hold === 'book' && <rect x={F.h[0] - 1} y={F.h[1] - 8} width="9" height="11" rx="1" fill={P.cream} transform={`rotate(-12 ${F.h[0]} ${F.h[1]})`} />}
      {hold === 'can' && <g><rect x={F.h[0] - 2} y={F.h[1] - 1} width="11" height="8" rx="1.5" fill="#557A86" /><path d={`M${F.h[0] + 8} ${F.h[1] + 3} L${F.h[0] + 17} ${F.h[1] - 2}`} stroke="#557A86" strokeWidth="1.8" strokeLinecap="round" /><g fill="#BFE0EA">{[[19, 2], [20, 7], [18, 11]].map(([dx, dy], i) => <circle key={i} className="rs-drop" style={{ animationDelay: `${i * 0.25}s` }} cx={F.h[0] + dx} cy={F.h[1] + dy} r="0.9" />)}</g></g>}
      {hold === 'clipboard' && <g transform={`rotate(-8 ${F.h[0]} ${F.h[1]})`}><rect x={F.h[0] - 2} y={F.h[1] - 12} width="10" height="13" rx="1" fill="#8A6A45" /><rect x={F.h[0] - 0.8} y={F.h[1] - 10} width="7.6" height="10" fill={P.cream} /></g>}
    </g>
  )
}

/**
 * Birds in flight, egrets over the backwaters at dusk: slim pale bodies, legs trailing, wings beating.
 * The flock crosses the whole sky slowly and comes round again.
 */
export function Flock({ x = 0, y = 0, s = 1, n = 6, delay = 0 }) {
  const V = [[0, 0], [-26, -12], [-24, 14], [-52, -22], [-50, 26], [-78, -30], [-76, 36]].slice(0, n)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="rs-flock" style={{ animationDelay: `${delay}s` }}>
        {V.map(([bx, by], i) => (
          <g key={i} transform={`translate(${bx} ${by}) scale(${1 - i * 0.04})`} fill="#F6EDE0">
            <path d="M-9 0 Q0 -2.6 8 -1.4 L12.5 -2.6 L10 0.6 Q0 2.6 -9 1.2 Z" />
            <path d="M-9 0.6 L-17 1.6" stroke="#F6EDE0" strokeWidth="0.9" strokeLinecap="round" />
            <g className="rs-wing" style={{ animationDelay: `${-i * 0.17}s` }}>
              <path d="M-3 -0.4 C-6 -6 -10 -12 -17 -14 C-12 -8 -8 -3 1 0 Z" />
              <path d="M1 -0.6 C1 -7 0 -12 -3 -16 C3 -11 5 -5 4 -0.4 Z" opacity=".85" />
            </g>
          </g>
        ))}
      </g>
    </g>
  )
}

/** Foreground: the near bank, with Kappiness at its far end among the palms. */
export function NearBank() {
  const tufts = Array.from({ length: 46 }, (_, i) => {
    const x = 700 + i * 20 + ((i * 37) % 11)
    const y = x < 1040 ? 900 - (x - 560) * 0.24 : 770 - (x - 1040) * 0.07
    const c = i % 3 ? P.grass : P.grass2
    return <path key={i} d={`M${x} ${y + 8} q-3 -12 -7 -16 M${x} ${y + 8} q1 -14 3 -20 M${x} ${y + 8} q4 -10 9 -13`} stroke={c} strokeWidth="2.2" strokeLinecap="round" fill="none" />
  })
  return (
    <Layer>
      <g filter="url(#rs-paper)">
        <path d="M560 900 C700 860 860 800 1040 770 C1200 746 1400 736 1600 730 L1600 900 Z" fill="url(#rs-bank)" />
        <path d="M0 830 C80 836 170 862 240 900 L0 900 Z" fill={P.bank2} />
      </g>
      <g>{tufts}</g>
      <Place slug="kappiness"><Kappiness x={1196} y={772} s={0.7} /></Place>
    </Layer>
  )
}

/** Flowing water for the title: stretched turbulence mapped to river blues and foam, as a tile. */
export const WATER = (() => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='900' height='420'><filter id='w' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.0045 0.03' numOctaves='4' seed='7' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/><feComponentTransfer><feFuncR type='table' tableValues='0.10 0.20 0.45 0.80 0.98'/><feFuncG type='table' tableValues='0.36 0.52 0.74 0.92 1'/><feFuncB type='table' tableValues='0.50 0.66 0.84 0.96 1'/><feFuncA type='linear' slope='0' intercept='1'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(#w)'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
})()

/** Paper grain for the whole frame. */
export const GRAIN = (() => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
})()
