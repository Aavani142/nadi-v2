import { P, Palm, Flock } from './RiverScene.jsx'
import { Kappiness, Hamlet, Place } from './Places.jsx'

/**
 * The landing on phones: a Kerala backwater at sunset, composed for a tall screen rather than the
 * desktop scene shrunk. The sun sets low behind a hazy far bank lined with coconut palms; the
 * backwater opens wide toward you, the sunset laid across it in a broken column of light. A spit of
 * land on the left holds part of the hamlet; the near bank on the right holds Kappiness, large enough
 * to read, under its old tree. A tall palm leans in over the water from the left edge.
 *
 * Same cut-paper language, palette and layer classes as the desktop scene (NadiHero animates them the
 * same way). viewBox 400 × 860, anchored to the bottom so short screens lose only sky.
 */

const VB = '0 0 400 860'
const AR = 'xMidYMax slice'
const Layer = ({ children }) => (
  <svg viewBox={VB} preserveAspectRatio={AR} className="absolute inset-0 h-full w-full" aria-hidden="true">{children}</svg>
)

const SUN = { x: 262, y: 540, r: 30 }
const HORIZON = 588

/** Long, thin evening cloud: a stretched wisp, not a cartoon puff. */
const Wisp = ({ x, y, w, c = '#F4C6A4', o = 0.55 }) => (
  <path d={`M${x} ${y} C${x + w * 0.2} ${y - 5} ${x + w * 0.45} ${y - 7} ${x + w * 0.62} ${y - 3} C${x + w * 0.78} ${y - 6} ${x + w * 0.92} ${y - 3} ${x + w} ${y} C${x + w * 0.7} ${y + 2.5} ${x + w * 0.3} ${y + 2.5} ${x} ${y} Z`} fill={c} opacity={o} />
)

export function PhoneSky() {
  return (
    <Layer>
      <rect y="-500" width="400" height="1360" fill="url(#rs-sky)" />
      <circle cx={SUN.x} cy={SUN.y} r="230" fill="url(#rs-glow)" />
      <circle cx={SUN.x} cy={SUN.y} r="80" fill="url(#rs-lampglow)" opacity=".7" />
      <g filter="url(#rs-paper)">
        <circle className="rs-sun" cx={SUN.x} cy={SUN.y} r={SUN.r} fill="url(#rs-sun)" />
        <Wisp x={-30} y={470} w={210} o={0.5} />
        <Wisp x={190} y={500} w={230} c="#F6CBA9" o={0.6} />
        <Wisp x={60} y={530} w={150} c="#F7D0AE" o={0.45} />
        <Wisp x={250} y={446} w={170} c="#E9B79C" o={0.4} />
      </g>
      <Flock x={120} y={430} s={0.62} n={5} />
    </Layer>
  )
}

/** The far side: soft hills in the haze, and the far bank lined with palms, its homes far off. */
export function PhoneHills() {
  const palms = [150, 172, 190, 214, 232, 300, 322, 346, 368, 392].map((x, i) => (
    <Palm key={x} x={x} y={HORIZON + 2} h={26 + ((i * 7) % 4) * 5} lean={((i % 3) - 1) * 0.15} s={0.2 + ((i * 5) % 3) * 0.02} c={P.palm2} />
  ))
  return (
    <Layer>
      <g filter="url(#rs-paper)">
        <path d="M0 556 C70 540 150 546 214 558 C280 546 344 536 400 548 L400 600 L0 600 Z" fill={P.hillFar} opacity=".85" />
        <path d="M0 576 C80 564 160 570 220 574 C290 566 350 562 400 570 L400 600 L0 600 Z" fill={P.hillFar2} opacity=".9" />
      </g>
      <g filter="url(#rs-paper-s)">
        <path d={`M0 ${HORIZON + 4} C60 ${HORIZON - 2} 140 ${HORIZON + 1} 200 ${HORIZON - 1} C280 ${HORIZON - 4} 340 ${HORIZON - 1} 400 ${HORIZON - 5} L400 ${HORIZON + 10} C300 ${HORIZON + 12} 150 ${HORIZON + 10} 0 ${HORIZON + 12} Z`} fill="#3B5548" />
        {palms}
      </g>
      {/* the haze of distance over the far bank */}
      <rect x="0" y="540" width="400" height="62" fill="#D6A08A" opacity=".22" />
      <Hamlet homes={[
        { slug: 'youth-for-action', x: 268, y: HORIZON + 6, s: 0.14, v: 2 },
        { slug: 'ekatva', x: 340, y: HORIZON + 4, s: 0.13, v: 1, flip: true },
      ]} />
    </Layer>
  )
}

/** The backwater itself, and the spit of land on the left with its homes among the palms. */
export function PhoneLand() {
  return (
    <Layer>
      <g filter="url(#rs-paper)"><rect x="0" y={HORIZON + 6} width="400" height={860 - HORIZON} fill="url(#rs-river)" /></g>
      <rect x="0" y={HORIZON + 6} width="400" height="260" filter="url(#rs-streaks)" opacity=".3" />
      {/* the far bank's reflection, a dark band just below it */}
      <rect x="0" y={HORIZON + 8} width="400" height="10" fill="#2E4352" opacity=".35" />
      <g filter="url(#rs-paper)">
        <path d="M0 606 C40 600 74 603 100 611 C142 623 170 642 162 662 C152 686 102 700 42 706 C22 708 8 710 0 711 Z" fill={P.land} />
        <path d="M0 704 C40 702 100 694 140 678 C120 696 70 708 0 716 Z" fill="#B8A584" opacity=".55" />
      </g>
      <g filter="url(#rs-paper-s)">
        <Palm x={44} y={664} h={120} lean={0.12} s={0.5} />
        <Palm x={136} y={650} h={92} lean={0.22} s={0.4} c={P.palm2} />
      </g>
      <Hamlet homes={[
        { slug: 'prabodhini', x: 92, y: 646, s: 0.2, v: 1, trees: [[150, 652, 0.55, true]] },
        { slug: 'navajeevana', x: 8, y: 684, s: 0.27, v: 0, trees: [[118, 682, 0.6, false]] },
      ]} />
    </Layer>
  )
}

/** The water's surface layer: left empty (no painted reflection), kept so the layers stay in step. */
export function PhoneRiver() {
  return <Layer />
}

/** Foreground: the near bank with Kappiness under its tree, and a palm leaning out over the water. */
export function PhoneNear() {
  const tufts = Array.from({ length: 11 }, (_, i) => {
    const x = 186 + i * 20 + ((i * 7) % 9), y = 842 + ((i * 11) % 8)
    return <path key={i} d={`M${x} ${y + 6} q-2 -8 -5 -11 M${x} ${y + 6} q1 -10 2 -14 M${x} ${y + 6} q3 -7 7 -9`} stroke={i % 3 ? P.grass : P.grass2} strokeWidth="1.7" strokeLinecap="round" fill="none" />
  })
  return (
    <Layer>
      <g filter="url(#rs-paper-s)">
        <Palm x={344} y={712} h={212} lean={-0.14} s={0.72} c={P.palm2} />
      </g>
      <g filter="url(#rs-paper)">
        <path d="M400 676 C336 688 262 724 214 768 C186 794 160 826 138 860 L400 860 Z" fill="url(#rs-bank)" />
        <path d="M400 676 C336 688 262 724 214 768 C186 794 160 826 138 860 L146 860 C170 826 196 796 222 772 C268 730 340 694 400 684 Z" fill="#C2AE88" opacity=".6" />
      </g>
      <Place slug="kappiness"><Kappiness x={176} y={826} s={0.46} /></Place>
      <g>{tufts}</g>
      {/* the tall palm that leans out over the water from the left */}
      <g filter="url(#rs-paper-s)">
        <Palm x={-8} y={880} h={360} lean={0.3} s={0.92} />
      </g>
    </Layer>
  )
}
