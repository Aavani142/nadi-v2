/**
 * Cut-paper scenes of NADI's work, for the sections — flat paper shapes in the landing's palette.
 * People are faceless silhouettes in everyday clothes: every age, ability and background, drawn with
 * dignity rather than as cartoons. Each scene: viewBox 440 × 330 (the bridge 520 × 300), ground at the bottom.
 */
export const C = {
  tree: '#2F4D3A', tree2: '#3B5E45', roof: '#164B72', roof2: '#123D5E', wall: '#F3E6D2', wall2: '#E3D2BA',
  wood: '#5A3F2A', glow: '#F7C66B', ink: '#183D31',
}

/** A person, feet at (x, y), standing height h. pose: stand | walk | sit | wheel | cane. hair: short | long | bun | hijab | cap | grey. */
export function Person({ x, y, h = 100, skin = '#9A6A4A', top = '#164B72', bottom = C.ink, hair = 'short', hairC = '#1E1A18', pose = 'stand', dir = 1, hold }) {
  const r = h * 0.085, sh = h * 0.24
  const seated = pose === 'sit' || pose === 'wheel'
  const hip = seated ? y - h * 0.34 : y - h * 0.47
  const neck = hip - h * 0.36
  const hx = x + (pose === 'cane' ? dir * h * 0.04 : 0), hy = neck - r * 1.05
  const body = []
  if (pose === 'walk') {
    body.push(<path key="l1" d={`M${x - sh * 0.18} ${hip} L${x - h * 0.13} ${y} L${x - h * 0.06} ${y} L${x + sh * 0.05} ${hip + h * 0.05} Z`} fill={bottom} />)
    body.push(<path key="l2" d={`M${x + sh * 0.18} ${hip} L${x + h * 0.15} ${y} L${x + h * 0.08} ${y} L${x - sh * 0.05} ${hip + h * 0.05} Z`} fill={bottom} />)
  } else if (seated) {
    body.push(<path key="l" d={`M${x - sh * 0.3} ${hip} L${x + dir * h * 0.26} ${hip} L${x + dir * h * 0.26} ${y} L${x + dir * h * 0.17} ${y} L${x + dir * h * 0.17} ${hip + h * 0.09} L${x - sh * 0.3} ${hip + h * 0.09} Z`} fill={bottom} />)
  } else {
    body.push(<rect key="l" x={x - sh * 0.36} y={hip} width={sh * 0.72} height={y - hip} rx={sh * 0.12} fill={bottom} />)
  }
  if (pose === 'wheel') {
    body.unshift(
      <g key="wc">
        <circle cx={x - dir * h * 0.04} cy={y - h * 0.2} r={h * 0.2} fill="none" stroke={C.ink} strokeWidth={h * 0.025} />
        <circle cx={x + dir * h * 0.3} cy={y - h * 0.05} r={h * 0.05} fill={C.ink} />
        <path d={`M${x - dir * h * 0.16} ${neck + h * 0.02} L${x - dir * h * 0.16} ${hip + h * 0.06} L${x + dir * h * 0.3} ${hip + h * 0.06}`} stroke={C.ink} strokeWidth={h * 0.025} fill="none" />
      </g>,
    )
  }
  const tw = sh * (hair === 'long' || hair === 'hijab' || hair === 'bun' ? 1.05 : 1)
  body.push(<path key="t" d={`M${x - tw / 2} ${hip + (seated ? 0 : h * 0.06)} L${x - tw * 0.42} ${neck + h * 0.05} Q${x} ${neck - h * 0.03} ${x + tw * 0.42} ${neck + h * 0.05} L${x + tw / 2} ${hip + (seated ? 0 : h * 0.06)} Z`} fill={top} />)
  if (hold === 'book') body.push(<g key="b"><path d={`M${x + dir * tw * 0.3} ${neck + h * 0.1} L${x + dir * h * 0.2} ${neck + h * 0.24}`} stroke={top} strokeWidth={h * 0.07} strokeLinecap="round" /><rect x={x + dir * h * 0.17 - h * 0.07} y={neck + h * 0.16} width={h * 0.14} height={h * 0.1} fill={C.wall} stroke={C.roof} strokeWidth={h * 0.015} /></g>)
  if (hold === 'cup') body.push(<g key="c"><path d={`M${x + dir * tw * 0.3} ${neck + h * 0.1} L${x + dir * h * 0.18} ${neck + h * 0.2}`} stroke={top} strokeWidth={h * 0.07} strokeLinecap="round" /><rect x={x + dir * h * 0.18 - h * 0.035} y={neck + h * 0.13} width={h * 0.07} height={h * 0.08} rx={h * 0.012} fill={C.wall} /></g>)
  if (hold === 'flag') body.push(<g key="f"><path d={`M${x + dir * tw * 0.35} ${neck + h * 0.12} L${x + dir * h * 0.2} ${neck - h * 0.02}`} stroke={top} strokeWidth={h * 0.07} strokeLinecap="round" /><path d={`M${x + dir * h * 0.21} ${y - h * 0.15} L${x + dir * h * 0.21} ${neck - h * 0.45}`} stroke={C.wood} strokeWidth={h * 0.025} /><path d={`M${x + dir * h * 0.21} ${neck - h * 0.45} l${dir * h * 0.32} ${h * 0.07} l${-dir * h * 0.32} ${h * 0.09} Z`} fill={C.glow} /></g>)
  if (pose === 'cane') body.push(<path key="cn" d={`M${x + dir * h * 0.2} ${y} L${x + dir * h * 0.16} ${hip - h * 0.04}`} stroke={C.wood} strokeWidth={h * 0.025} strokeLinecap="round" />)
  const head = [<circle key="h" cx={hx} cy={hy} r={r} fill={skin} />]
  if (hair === 'hijab') head.push(<path key="hj" d={`M${hx - r * 1.25} ${hy + r * 1.6} Q${hx - r * 1.5} ${hy - r * 1.6} ${hx} ${hy - r * 1.35} Q${hx + r * 1.5} ${hy - r * 1.6} ${hx + r * 1.25} ${hy + r * 1.6} Q${hx + dir * r * 0.5} ${hy + r * 0.2} ${hx + dir * r * 0.9} ${hy - r * 0.1} Q${hx} ${hy - r * 0.9} ${hx - dir * r * 0.4} ${hy + r * 0.6} Z`} fill={hairC} />)
  else if (hair === 'long') head.push(<path key="hl" d={`M${hx - r * 1.1} ${hy + r * 1.7} Q${hx - r * 1.3} ${hy - r * 1.3} ${hx} ${hy - r * 1.15} Q${hx + r * 1.3} ${hy - r * 1.3} ${hx + r * 1.1} ${hy + r * 1.7} L${hx + dir * r * 0.6} ${hy + r * 0.4} Q${hx + dir * r * 0.7} ${hy - r * 0.4} ${hx} ${hy - r * 0.45} Z`} fill={hairC} />)
  else if (hair === 'bun') head.push(<g key="hb" fill={hairC}><path d={`M${hx - r} ${hy} Q${hx - r} ${hy - r * 1.1} ${hx} ${hy - r * 1.1} Q${hx + r} ${hy - r * 1.1} ${hx + r} ${hy} Q${hx} ${hy - r * 0.4} ${hx - r} ${hy} Z`} /><circle cx={hx - dir * r * 0.95} cy={hy - r * 0.35} r={r * 0.45} /></g>)
  else if (hair === 'cap') head.push(<path key="hc" d={`M${hx - r} ${hy - r * 0.1} Q${hx - r} ${hy - r * 1.15} ${hx} ${hy - r * 1.15} Q${hx + r} ${hy - r * 1.15} ${hx + r} ${hy - r * 0.1} L${hx + dir * r * 1.7} ${hy - r * 0.05} Z`} fill={hairC} />)
  else head.push(<path key="hs" d={`M${hx - r * 1.02} ${hy + r * 0.1} Q${hx - r * 1.1} ${hy - r * 1.2} ${hx} ${hy - r * 1.12} Q${hx + r * 1.1} ${hy - r * 1.2} ${hx + r * 1.02} ${hy + r * 0.1} Q${hx} ${hy - r * 0.5} ${hx - r * 1.02} ${hy + r * 0.1} Z`} fill={hair === 'grey' ? '#D9D2C8' : hairC} />)
  return <g>{body}{head}</g>
}

const Tree = ({ x, y, s = 1 }) => (
  <g>
    <path d={`M${x - 7 * s} ${y} L${x - 4 * s} ${y - 70 * s} L${x + 4 * s} ${y - 70 * s} L${x + 7 * s} ${y} Z`} fill={C.wood} />
    <circle cx={x} cy={y - 110 * s} r={52 * s} fill={C.tree} />
    <circle cx={x - 42 * s} cy={y - 82 * s} r={36 * s} fill={C.tree2} />
    <circle cx={x + 44 * s} cy={y - 86 * s} r={38 * s} fill={C.tree2} />
    <circle cx={x + 6 * s} cy={y - 150 * s} r={34 * s} fill={C.tree2} />
  </g>
)

/** A Kerala roof: pitched, terracotta, with the gable vent and a darker eave. */
const Roof = ({ x0, x1, y, peak, over = 26 }) => (
  <g>
    <path d={`M${x0 - over} ${y} L${(x0 + x1) / 2} ${peak} L${x1 + over} ${y} Z`} fill={C.roof} />
    <path d={`M${x0 - over} ${y} L${x1 + over} ${y} L${x1 + over - 8} ${y + 10} L${x0 - over + 8} ${y + 10} Z`} fill={C.roof2} />
    <path d={`M${(x0 + x1) / 2 - 18} ${peak + 34} L${(x0 + x1) / 2} ${peak + 14} L${(x0 + x1) / 2 + 18} ${peak + 34} Z`} fill={C.roof2} />
  </g>
)

/** Mental health — a café by the river (Kappiness): warm windows, two people talking on a bench. */
export function Cafe() {
  return (
    <svg viewBox="0 0 440 330" className="block h-auto w-full overflow-visible" aria-hidden="true">
      <Tree x={58} y={330} s={1.05} />
      <rect x={120} y={186} width={210} height={144} fill={C.wall} />
      <rect x={120} y={186} width={210} height={12} fill={C.wall2} />
      <Roof x0={120} x1={330} y={192} peak={104} />
      <rect x={140} y={222} width={52} height={58} fill={C.glow} />
      <rect x={256} y={222} width={52} height={58} fill={C.glow} />
      <path d="M140 251 H192 M166 222 V280 M256 251 H308 M282 222 V280" stroke={C.wall} strokeWidth="4" />
      <rect x={204} y={240} width={42} height={90} fill={C.wood} />
      <rect x={180} y={202} width={90} height={18} rx={3} fill={C.ink} />
      <text x={225} y={215} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="2" fill={C.wall}>KAPPINESS</text>
      <rect x={330} y={300} width={96} height={8} fill={C.wood} />
      <path d="M338 308 V330 M418 308 V330" stroke={C.wood} strokeWidth="5" />
      <Person x={352} y={330} h={92} pose="sit" dir={1} top="#164B72" hair="hijab" hairC="#164B72" skin="#8A5A3C" hold="cup" />
      <Person x={404} y={330} h={96} pose="sit" dir={-1} top="#E9D47E" bottom="#4A4560" skin="#6B4A33" />
    </svg>
  )
}

/** Tribal education — a village library under a banyan tree (Prabodhini); a mentor reading with students. */
export function Library() {
  const books = ['#164B72', '#164B72', '#E9D47E', '#557358', '#123D5E', '#6B7899', '#A8D8D0']
  return (
    <svg viewBox="0 0 440 330" className="block h-auto w-full overflow-visible" aria-hidden="true">
      <rect x={30} y={200} width={230} height={130} fill={C.wall} />
      <Roof x0={30} x1={260} y={206} peak={128} over={22} />
      <rect x={52} y={232} width={120} height={70} fill={C.wood} />
      {[0, 1].map((row) => books.map((c, i) => (
        <rect key={`${row}-${i}`} x={58 + i * 16} y={238 + row * 34 + ((i + row) % 3) * 4} width={12} height={26 - ((i + row) % 3) * 4} fill={c} />
      )))}
      <rect x={192} y={240} width={46} height={90} fill={C.wood} />
      <rect x={52} y={213} width={120} height={12} rx={2} fill={C.ink} />
      <text x={112} y={222} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" letterSpacing="2" fill={C.wall}>LIBRARY</text>
      <path d="M330 330 L336 200 L352 200 L360 330 Z" fill={C.wood} />
      <path d="M318 330 L326 250 M372 330 L364 240" stroke={C.wood} strokeWidth="4" />
      <circle cx={344} cy={150} r={70} fill={C.tree} />
      <circle cx={292} cy={178} r={48} fill={C.tree2} />
      <circle cx={398} cy={176} r={50} fill={C.tree2} />
      <circle cx={350} cy={98} r={46} fill={C.tree2} />
      <rect x={268} y={322} width={168} height={8} rx={2} fill="#E9D47E" />
      <Person x={292} y={326} h={104} pose="sit" dir={1} top="#164B72" bottom="#3F3A4A" hair="bun" skin="#7A5038" hold="book" />
      <Person x={360} y={326} h={78} pose="sit" dir={-1} top="#164B72" skin="#6B4A33" hold="book" />
      <Person x={410} y={326} h={74} pose="sit" dir={-1} top="#557358" hair="long" skin="#8A5A3C" hold="book" />
    </svg>
  )
}

/** Youth & community — a bridge over the river, and a community of every age and ability crossing it together. */
export function Bridge() {
  return (
    <svg viewBox="0 0 520 300" className="block h-auto w-full overflow-visible" aria-hidden="true">
      <path d="M150 300 L156 214 L176 214 L182 300 Z M338 300 L344 214 L364 214 L370 300 Z" fill={C.wall2} />
      <path d="M-10 248 Q260 150 530 248 L530 266 Q260 168 -10 266 Z" fill={C.wall} />
      <path d="M-10 266 Q260 168 530 266 L530 274 Q260 176 -10 274 Z" fill={C.roof2} />
      <path d="M-10 214 Q260 116 530 214" stroke={C.wood} strokeWidth="5" fill="none" />
      {Array.from({ length: 13 }, (_, i) => { const x = i * 42, t = x / 520, k = 4 * 98 * t * (1 - t); return <path key={i} d={`M${x} ${214 - k} L${x} ${248 - k}`} stroke={C.wood} strokeWidth="3" /> })}
      <Person x={92} y={222} h={96} pose="cane" top={C.wall} bottom="#6B7899" hair="grey" skin="#7A5038" />
      <Person x={166} y={202} h={100} pose="wheel" top="#164B72" skin="#5E4030" />
      <Person x={238} y={192} h={108} pose="walk" top="#164B72" hair="long" skin="#8A5A3C" hold="flag" />
      <Person x={306} y={192} h={104} pose="walk" top="#E9D47E" bottom="#3F3A4A" hair="cap" hairC="#164B72" skin="#6B4A33" />
      <Person x={372} y={202} h={100} pose="walk" top="#557358" hair="hijab" hairC="#6B7899" skin="#9A6A4A" hold="book" />
      <Person x={438} y={220} h={92} pose="walk" top="#A8D8D0" hair="bun" skin="#7A5038" />
    </svg>
  )
}
