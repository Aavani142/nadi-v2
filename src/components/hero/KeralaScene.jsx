/**
 * A Kerala backwater, drawn: the Western Ghats in sage on the horizon, a still channel running into the
 * distance, tiled-roof houses with their little front gables along both banks, coconut palms, a country
 * boat. Flat colour from the site palette with fine line detail — an illustration, not a cartoon: no
 * characters. Layers carry .hs-l (back → front) so the hero can bring them in and move them by depth.
 */

const C = {
  hill1: '#CBD5C3', hill2: '#B8C5B2', water: '#A8D8D0', waterHi: '#C3E4DE',
  bankL: '#D9DCC6', bankR: '#CFD6C0', near: '#B8C5B2',
  roof: '#C77B6E', roofLine: '#A45E52', gable: '#E9D47E', wood: '#5B4434',
  trunk: '#8C7660', frond: '#2F5A47', frond2: '#4E7A62', ink: '#183D31', sun: '#E9D47E',
}

function Palm({ x, y, h, lean = 0, s = 1, tone = C.frond }) {
  const tx = x + lean, ty = y - h
  const fr = [[-1, -0.25], [-0.85, 0.2], [-0.45, 0.45], [0.05, -0.55], [0.5, 0.42], [0.9, 0.18], [1, -0.3]]
  return (
    <g className="hs-palm" style={{ transformOrigin: `${x}px ${y}px` }}>
      <path d={`M${x} ${y} Q${x + lean * 0.2} ${y - h * 0.55} ${tx} ${ty}`} stroke={C.trunk} strokeWidth={7 * s} fill="none" strokeLinecap="round" />
      {fr.map(([dx, dy], i) => (
        <path key={i} d={`M${tx} ${ty} q${dx * 60 * s} ${(dy - 0.5) * 50 * s} ${dx * 120 * s} ${dy * 80 * s + 30 * s}`}
          stroke={i % 2 ? tone : C.frond2} strokeWidth={9 * s} fill="none" strokeLinecap="round" />
      ))}
      <circle cx={tx} cy={ty + 6 * s} r={7 * s} fill={C.trunk} />
    </g>
  )
}

function House({ x, y, w, h, wall, door = true }) {
  const top = y - h, rise = h * 0.62, ov = w * 0.13
  const roof = `M${x - ov} ${top + h * 0.06} L${x + w + ov} ${top + h * 0.06} L${x + w * 0.8} ${top - rise} L${x + w * 0.2} ${top - rise} Z`
  const gw = w * 0.22, gx = x + w / 2
  const lines = [0.28, 0.52, 0.76].map((k) => {
    const yy = top - rise + (rise + h * 0.06) * k, inset = (1 - k) * (w * 0.2 + ov) - ov * k
    return `M${x + inset} ${yy} L${x + w - inset} ${yy}`
  })
  const win = w * 0.13
  return (
    <g>
      <rect x={x} y={top} width={w} height={h} fill={wall} />
      {/* verandah posts */}
      {[0.06, 0.94].map((k) => <rect key={k} x={x + w * k - 2} y={top + h * 0.1} width={4} height={h * 0.9} fill={C.wood} opacity=".55" />)}
      <path d={roof} fill={C.roof} />
      {lines.map((d, i) => <path key={i} d={d} stroke={C.roofLine} strokeWidth={Math.max(1, w / 160)} opacity=".55" />)}
      {/* the small front gable (mukhappu) */}
      <path d={`M${gx - gw / 2} ${top - rise * 0.55} L${gx} ${top - rise * 1.12} L${gx + gw / 2} ${top - rise * 0.55} Z`} fill={C.gable} stroke={C.roofLine} strokeWidth={Math.max(1, w / 200)} />
      <rect x={x + w * 0.16} y={top + h * 0.3} width={win} height={win * 1.25} fill={C.wood} />
      <rect x={x + w * 0.71} y={top + h * 0.3} width={win} height={win * 1.25} fill={C.wood} />
      {door && <rect x={gx - w * 0.07} y={top + h * 0.38} width={w * 0.14} height={h * 0.62} fill={C.wood} />}
      <rect x={x - 4} y={y - 4} width={w + 8} height={6} fill={C.wood} opacity=".35" />
    </g>
  )
}

function Sprig({ x, y, flip = false, s = 1 }) {
  // a fine botanical line drawing: a stem with paired leaves
  const k = flip ? -1 : 1
  const leaves = [0.2, 0.4, 0.6, 0.8]
  return (
    <g stroke={C.ink} strokeWidth="1.4" fill="none" opacity=".5" strokeLinecap="round">
      <path d={`M${x} ${y} q${k * 40 * s} ${-90 * s} ${k * 30 * s} ${-170 * s}`} />
      {leaves.map((t) => {
        const px = x + k * (40 * s) * 2 * t * (1 - t) + k * 30 * s * t * t, py = y - 170 * s * t
        return (
          <g key={t}>
            <path d={`M${px} ${py} q${k * 26 * s} ${-6 * s} ${k * 40 * s} ${-26 * s} q${k * -20 * s} ${0} ${k * -40 * s} ${26 * s}`} />
            <path d={`M${px} ${py} q${k * -22 * s} ${-8 * s} ${k * -34 * s} ${-28 * s} q${k * 18 * s} ${2 * s} ${k * 34 * s} ${28 * s}`} />
          </g>
        )
      })}
    </g>
  )
}

export default function KeralaScene({ className = '' }) {
  return (
    <svg viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      {/* far: sun and the Ghats */}
      <g className="hs-l" data-depth="4">
        <circle cx="1170" cy="200" r="58" fill={C.sun} opacity=".55" />
        <path d="M0 300 C150 236 300 252 420 226 C560 196 680 244 800 222 C930 198 1060 238 1200 212 C1340 188 1480 236 1600 216 L1600 330 L0 330 Z" fill={C.hill1} />
        <path d="M0 312 C200 276 330 292 470 272 C620 252 720 286 860 270 C1010 254 1130 284 1280 266 C1420 250 1520 276 1600 266 L1600 330 L0 330 Z" fill={C.hill2} />
        {/* birds */}
        <g stroke={C.ink} strokeWidth="1.6" fill="none" opacity=".45" strokeLinecap="round">
          <path d="M520 150 q8 -8 16 0 q8 -8 16 0" /><path d="M560 128 q6 -6 12 0 q6 -6 12 0" /><path d="M1010 120 q7 -7 14 0 q7 -7 14 0" />
        </g>
      </g>
      {/* the far bank: a line of palms on the horizon */}
      <g className="hs-l" data-depth="8" opacity=".5">
        {[120, 230, 300, 640, 700, 900, 980, 1300, 1420, 1500].map((x, i) => <Palm key={x} x={x} y={310} h={44 + (i % 3) * 8} lean={(i % 2 ? 6 : -6)} s={0.32} />)}
      </g>
      {/* the water and both banks */}
      <g className="hs-l" data-depth="12">
        <path d="M0 304 L770 304 L360 620 L0 620 Z" fill={C.bankL} />
        <path d="M830 304 L1600 304 L1600 620 L1240 620 Z" fill={C.bankR} />
        <path d="M770 304 L830 304 L1240 620 L360 620 Z" fill={C.water} />
        <path d="M790 316 L812 316 L930 520 L700 520 Z" fill={C.waterHi} opacity=".6" />
      </g>
      {/* houses, far to near */}
      <g className="hs-l" data-depth="16">
        <House x={600} y={338} w={86} h={42} wall="#F3EEDF" door={false} />
        <House x={918} y={338} w={86} h={42} wall="#CFE8E3" door={false} />
        <House x={380} y={418} w={170} h={84} wall="#EFDFA0" />
        <House x={1060} y={420} w={170} h={84} wall="#F2C1B8" />
        <Palm x={560} y={410} h={150} lean={14} s={0.6} />
        <Palm x={1040} y={412} h={160} lean={-16} s={0.62} />
        {/* a country boat moored mid-channel */}
        <path d="M735 462 Q800 486 868 462 L856 474 Q800 492 746 474 Z" fill={C.wood} />
      </g>
      <g className="hs-l" data-depth="24">
        <House x={20} y={580} w={300} h={150} wall="#F2C1B8" />
        <House x={1270} y={584} w={310} h={156} wall="#EFDFA0" />
        <Palm x={350} y={560} h={300} lean={40} s={1} />
        <Palm x={1238} y={566} h={320} lean={-46} s={1.05} />
      </g>
      {/* near: the grass edge and fine botanical sprigs */}
      <g className="hs-l" data-depth="34">
        <path d="M0 596 C160 586 300 600 420 590 L420 620 L0 620 Z M1160 592 C1300 584 1460 598 1600 588 L1600 620 L1160 620 Z" fill={C.near} />
        <Sprig x={70} y={620} s={1.1} />
        <Sprig x={1530} y={620} s={1.1} flip />
      </g>
    </svg>
  )
}
