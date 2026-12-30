/**
 * Places along the river, drawn from NADI's real sites in the landing's cut-paper language: shapes
 * with a lit face and a shaded face, real proportions, real details. Each is drawn in its own local
 * coordinates (ground at y = 0) and placed with x, y, s. Windows and lamps carry .cs-win, so the
 * landing can turn the lights on at dusk.
 */

const GLOW = '#FFCF86'
const G = ['#2C5239', '#3A6847', '#4C7F50', '#5E9457'] // garden greens, dark → light

/** A broad tropical leaf (heliconia / banana), base at the origin, pointing up, with its midrib. */
function Leaf({ x, y, len, w, a = 0, c = G[2] }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d={`M0 0 C${w * 0.7} ${-len * 0.25} ${w * 0.6} ${-len * 0.8} 0 ${-len} C${-w * 0.55} ${-len * 0.8} ${-w * 0.7} ${-len * 0.25} 0 0 Z`} fill={c} />
      <path d={`M0 0 Q${w * 0.06} ${-len * 0.5} 0 ${-len * 0.96}`} stroke="#000" strokeOpacity=".22" strokeWidth={Math.max(0.8, w * 0.06)} fill="none" />
    </g>
  )
}

/** A fern frond: a curved stem with leaflets either side. */
function Frond({ x, y, len, a = 0, c = G[3] }) {
  const n = 9
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} fill={c}>
      <path d={`M0 0 Q${len * 0.12} ${-len * 0.5} ${len * 0.05} ${-len}`} stroke={c} strokeWidth="1.2" fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 1) / (n + 1), px = len * 0.12 * 2 * t * (1 - t) + len * 0.05 * t * t, py = -len * t, l = (1 - t) * len * 0.22 + 2
        return <g key={i}><ellipse cx={px - l / 2} cy={py} rx={l / 2} ry="1.3" transform={`rotate(-18 ${px} ${py})`} /><ellipse cx={px + l / 2} cy={py} rx={l / 2} ry="1.3" transform={`rotate(18 ${px} ${py})`} /></g>
      })}
    </g>
  )
}

/** A clump of garden: broad leaves behind, ferns in front. */
function Garden({ x, y, s = 1, flip = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`}>
      <Leaf x={-14} y={0} len={52} w={16} a={-24} c={G[1]} />
      <Leaf x={-2} y={0} len={62} w={18} a={-6} c={G[2]} />
      <Leaf x={10} y={0} len={48} w={15} a={20} c={G[1]} />
      <Leaf x={20} y={0} len={34} w={12} a={42} c={G[3]} />
      <Frond x={-20} y={2} len={30} a={-48} />
      <Frond x={-8} y={2} len={34} a={-20} c={G[2]} />
      <Frond x={6} y={2} len={32} a={14} />
      <Frond x={18} y={2} len={26} a={50} c={G[2]} />
    </g>
  )
}

/**
 * Kappiness, Vazhuthacaud: the white two-storey house with terracotta lattice windows, the ochre mud
 * house with etched walls under the great vine-covered tree, the garden path, and the wooden signpost
 * with its lamp. ~460 wide, ~330 tall.
 */
export function Kappiness({ x, y, s = 1 }) {
  const terra = '#A9482A'
  const signs = [['kappiness', -84, -4, 74, true], ['CAFE', -62, 3, 50], ['SHARING SPACE', -40, -2, 78], ['MUD HOUSE', -18, 3, 64], ['GARDEN RETREAT', 4, -3, 82]]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <pattern id="kp-lattice" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0 V7 M0 0 H7" stroke="#7A3518" strokeWidth="1.3" />
        </pattern>
      </defs>
      <ellipse cx="230" cy="3" rx="250" ry="10" fill="#000" opacity=".16" />

      {/* the great tree behind, money-plant vines climbing it */}
      <BigTree />

      {/* the mud house */}
      <g filter="url(#rs-paper-s)">
        <path d="M10 -64 L60 -98 L110 -64 L110 0 L10 0 Z" fill="#B5733A" />
        <path d="M110 -64 L122 -58 L122 0 L110 0 Z" fill="#8E5628" />
        <polygon points="60,-106 76,-113 140,-64 120,-58" fill={TILE[0]} />
        <path d="M68 -100 L84 -107 M76 -94 L92 -101 M84 -88 L100 -95 M92 -82 L108 -89 M100 -76 L116 -83 M108 -70 L124 -77 M116 -64 L132 -71" stroke={TILE[2]} strokeWidth="1.2" opacity=".7" />
        <path d="M110 -64 L122 -58 L122 -52 L110 -58 Z" fill="#000" opacity=".25" />
        <path d="M-2 -58 L60 -108 L122 -58" stroke="#3A2A20" strokeWidth="5" fill="none" strokeLinejoin="round" />
        <path d="M2 -55 L60 -101 L118 -55" stroke="#000" strokeWidth="3" fill="none" opacity=".15" />
        <rect x="10" y="-62" width="100" height="6" fill="#000" opacity=".16" />
        <rect x="46" y="-54" width="28" height="54" fill="#3A2A1E" />
        <path d="M51 -48 h18 v20 h-18 Z M51 -22 h18 v18 h-18 Z" stroke="#5A4030" strokeWidth="1.2" fill="none" />
        <g stroke="#844F26" strokeWidth="1.1" fill="none" opacity=".55">
          <path d="M26 -36 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M26 -36 m-3 0 a3 3 0 1 0 6 0" />
          <path d="M92 -30 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M92 -30 m-2.5 0 a2.5 2.5 0 1 0 5 0" />
          <path d="M14 -12 l6 -6 l6 6 l6 -6 l6 6 M80 -12 l6 -6 l6 6 l6 -6 l6 6" />
          <path d="M60 -80 m-8 0 a8 8 0 0 1 16 0" />
        </g>
        <rect x="80" y="-50" width="16" height="7" rx="1" fill="#2A211B" />
      </g>

      {/* the house: white walls, terracotta frames, lattice */}
      <g filter="url(#rs-paper-s)">
        <rect x="150" y="-84" width="200" height="84" fill="#E4D8C6" />
        <rect x="158" y="-176" width="192" height="92" fill="#EADFCE" />
        <path d="M350 -176 L368 -168 L368 0 L350 0 Z" fill="#C7B9A3" />
        <rect x="154" y="-184" width="198" height="9" fill="#E6DED0" />
        <path d="M352 -184 L370 -176 L370 -168 L352 -175 Z" fill="#C9BDA8" />
        <rect x="150" y="-88" width="202" height="6" fill="#DCD2C2" />
        <rect x="150" y="-82" width="200" height="5" fill="#000" opacity=".07" />
        <rect x="150" y="-8" width="200" height="8" fill="#CFC5B4" />

        <rect x="158" y="-175" width="192" height="12" fill="#000" opacity=".05" />
        <rect x="150" y="-82" width="200" height="10" fill="#000" opacity=".04" />
        {/* upstairs: the lattice balcony window under its concrete sunshade, lit */}
        <rect x="178" y="-170" width="118" height="5" fill="#DCD3C3" /><rect x="180" y="-165" width="114" height="5" fill="#000" opacity=".13" />
        <rect x="300" y="-160" width="38" height="4" fill="#DCD3C3" /><rect x="302" y="-156" width="34" height="3" fill="#000" opacity=".12" />
        <rect x="298" y="-72" width="48" height="4" fill="#DCD3C3" /><rect x="300" y="-68" width="44" height="3" fill="#000" opacity=".12" />
        <rect className="cs-win" x="186" y="-160" width="102" height="64" fill={GLOW} />
        <rect x="186" y="-160" width="102" height="64" fill="url(#kp-lattice)" opacity=".85" />
        <rect x="186" y="-160" width="102" height="64" stroke={terra} strokeWidth="4" fill="none" />
        <path d="M220 -160 V-96 M254 -160 V-96 M186 -120 H288" stroke={terra} strokeWidth="3" />
        <rect x="182" y="-96" width="110" height="5" fill="#C7BCA9" />
        <rect className="cs-win" x="306" y="-152" width="26" height="42" fill={GLOW} />
        <path d="M306 -152 h26 v42 h-26 Z M319 -152 V-110" stroke={terra} strokeWidth="3" fill="none" />

        {/* downstairs: the arched way into the garden, the door, a window with two people talking */}
        <path d="M160 0 L160 -50 Q178 -70 196 -50 L196 0 Z" fill="#2A2522" />
        <ellipse className="cs-win" cx="178" cy="-4" rx="14" ry="4" fill={GLOW} opacity=".6" />
        <rect className="cs-win" x="262" y="-68" width="30" height="68" fill={GLOW} />
        <path d="M262 -68 h30 v68 M262 0 V-68" stroke={terra} strokeWidth="3.5" fill="none" />
        <rect x="266" y="-64" width="12" height="62" fill="#6B3A22" opacity=".85" />
        <rect className="cs-win" x="304" y="-64" width="36" height="40" fill={GLOW} />
        <path d="M306 -62 q4 18 0 36 M338 -62 q-4 18 0 36" stroke="#E9C98E" strokeWidth="5" fill="none" opacity=".8" />
        <path d="M304 -64 h36 v40 h-36 Z M322 -64 V-24" stroke={terra} strokeWidth="3" fill="none" />
        <ellipse className="cs-win" cx="277" cy="4" rx="34" ry="6" fill={GLOW} opacity=".35" />
      </g>

      {/* the garden along the path */}
      <g filter="url(#rs-paper-s)">
        <Garden x={140} y={2} s={1.15} />
        <Garden x={214} y={4} s={0.9} flip={-1} />
        <Garden x={352} y={2} s={1.25} flip={-1} />
        <Garden x={8} y={2} s={0.95} />
        <Garden x={128} y={4} s={0.8} flip={-1} />
        <Garden x={470} y={2} s={1.1} />
        {[[176, 8, 9, 2.4], [168, 18, 10, 2.8], [157, 30, 11, 3.2], [143, 44, 12, 3.6], [126, 60, 13, 4]].map(([cx, cy, rx, ry], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="#BDB4A3" />)}
      </g>


      {/* the signpost by the path, its lamp lit */}
      <g transform="translate(222 70)" filter="url(#rs-paper-s)">
        <rect x="-3.5" y="-170" width="7" height="170" fill="#ECE6DA" />
        <rect x="1" y="-170" width="2.5" height="170" fill="#CFC6B6" />
        <path d="M-7 -170 h14 l-3 -5 h-8 Z" fill="#3A332D" />
        <rect className="cs-win" x="-5" y="-190" width="10" height="15" rx="2" fill="#FFE3A8" />
        <circle className="cs-win" cx="0" cy="-183" r="16" fill="url(#rs-lampglow)" />
        <path d="M-7 -190 h14 l-7 -6 Z" fill="#3A332D" />
        {signs.map(([t, sy, r, w, logo]) => (
          <g key={t} transform={`translate(0 ${sy - 66}) rotate(${r})`}>
            <ellipse cx="0" cy="0" rx={w / 2} ry="9.5" fill="#7A4727" />
            <ellipse cx="0" cy="0" rx={w / 2 - 2} ry="7.6" fill="none" stroke="#9C6338" strokeWidth="1" />
            <text x="0" y="2.8" textAnchor="middle" fill="#F6EBDA" fontFamily={logo ? "'Cormorant Garamond', Georgia, serif" : "'Jost Variable', Jost, sans-serif"} fontWeight={logo ? 400 : 700} fontSize={logo ? 10 : 7.2} letterSpacing={logo ? 0 : 0.6}>{t}</text>
          </g>
        ))}
      </g>
    </g>
  )
}

const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const pts = (...p) => p.map((q) => q.join(' ')).join(' ')
const TILE = ['#A24E37', '#7E3A29', '#5E2B1F'] // Mangalore clay tile: lit, hip, shade

/**
 * A hipped roof of clay tiles over a box W wide whose side recedes by (dx, dy), eaves at y = e: the
 * front plane with its courses and channels, the shaded hip, the dark fascia and the shadow it casts.
 */
function HipRoof({ W, e, R, o = 10, inset = 40, dx, dy }) {
  const A = [-o, e], B = [W + o, e], B2 = [W + o + dx, e + dy]
  const D = [inset + dx / 2, e - R + dy / 2], C = [W - inset + dx / 2, e - R + dy / 2]
  const rows = [], cols = []
  for (let i = 1; i < 8; i++) { const t = i / 8; rows.push(`M${lerp(A, D, t)} L${lerp(B, C, t)}`) }
  for (let i = 1; i < 34; i++) { const t = i / 34; cols.push(`M${lerp(A, B, t)} L${lerp(D, C, t)}`) }
  return (
    <g>
      <rect x="0" y={e} width={W} height="7" fill="#000" opacity=".22" />
      <polygon points={pts(B, B2, C)} fill={TILE[2]} />
      <polygon points={pts(A, B, C, D)} fill={TILE[0]} />
      <path d={cols.join(' ')} stroke={TILE[1]} strokeWidth=".7" opacity=".55" />
      <path d={rows.join(' ')} stroke={TILE[2]} strokeWidth="1.1" opacity=".6" />
      <path d={`M${D} L${C}`} stroke={TILE[2]} strokeWidth="3" strokeLinecap="round" />
      <path d={`M${B} L${C}`} stroke="#C26A4E" strokeWidth="1.4" opacity=".7" />
      <path d={`M${A} L${B} L${B2}`} stroke="#3A2019" strokeWidth="3" fill="none" />
    </g>
  )
}

/** The walls of a box: lit front, shaded side receding by (dx, dy), on a laterite plinth p high. */
function Walls({ W, e, dx, dy, p = 8, c = ['#E2D8C4', '#B3A58C'] }) {
  return (
    <g>
      <polygon points={pts([W + 3, 0], [W + 3 + dx, dy], [W + 3 + dx, dy - p], [W + 3, -p])} fill="#5E3A2C" />
      <rect x="-3" y={-p} width={W + 6} height={p} fill="#80503C" />
      <polygon points={pts([W, -p], [W + dx, dy - p], [W + dx, e + dy], [W, e])} fill={c[1]} />
      <rect x="0" y={e} width={W} height={-p - e} fill={c[0]} />
    </g>
  )
}

/**
 * A foliage mass: broad irregular lobes whose edge breaks into fine leaf tips, the way a crown of
 * leaves reads against the sky, not a smooth disc or a scalloped cloud.
 */
function Canopy({ cx, cy, rx, ry, seed = 1, fill }) {
  const n = Math.max(30, Math.round((rx + ry) * 1.1)), p = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const lobe = 0.86 + 0.1 * Math.sin(a * 3 + seed * 1.3) + 0.05 * Math.sin(a * 7 + seed * 2.9)
    const tip = i % 2 ? 0.02 + 0.035 * rndS(i + seed * 31) : -0.01
    p.push([cx + Math.cos(a) * rx * (lobe + tip), cy + Math.sin(a) * ry * (lobe + tip)])
  }
  return <path d={`M${p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' L')} Z`} fill={fill} />
}
function rndS(i) { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v) }

const rnd = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v) }

/**
 * The old tree behind Kappiness: a flared, barked trunk splitting into tapering limbs, a broad crown
 * built of many leaf clusters — shaded below, lit above, with gaps where the branches show — and a
 * money-plant vine winding up the trunk.
 */
function BigTree() {
  const bark = '#4A3A2E'
  // the crown's clusters, scattered over a dome; back ones darker and larger
  const back = Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI * (0.92 + 1.16 * (i / 8)) + (rnd(i) - 0.5) * 0.25, r = 0.72 + rnd(i + 40) * 0.25
    return [442 + Math.cos(a) * 100 * r, -244 + Math.sin(a) * 58 * r, 40 + rnd(i + 7) * 12]
  })
  const front = Array.from({ length: 12 }, (_, i) => {
    const a = rnd(i + 90) * Math.PI * 2, r = Math.sqrt(rnd(i + 130)) * 0.85
    return [442 + Math.cos(a) * 96 * r, -258 + Math.sin(a) * 50 * r, 24 + rnd(i + 170) * 12]
  }).sort((p, q) => q[1] - p[1])
  // leaf texture: short strokes over the crown, darker below, catching light above
  const marks = Array.from({ length: 150 }, (_, i) => {
    const a = rnd(i + 300) * Math.PI * 2, r = Math.sqrt(rnd(i + 500)) * 0.95
    const x = 442 + Math.cos(a) * 118 * r, y = -252 + Math.sin(a) * 64 * r
    return [x, y, y < -268]
  })
  const tone = (y) => (y < -286 ? '#62905A' : y < -262 ? '#4C7F50' : y < -238 ? '#3A6847' : '#2C5239')
  const limbs = [
    ['M422 -146 Q398 -176 368 -218', 15], ['M368 -218 Q352 -232 338 -250', 8], ['M368 -218 Q374 -244 378 -268', 6],
    ['M432 -150 Q428 -200 440 -252', 13], ['M440 -252 Q428 -278 416 -304', 6], ['M440 -252 Q456 -278 470 -300', 6],
    ['M444 -146 Q472 -168 500 -212', 13], ['M500 -212 Q520 -226 538 -236', 7], ['M500 -212 Q506 -240 506 -266', 5],
  ]
  const vine = [[427, -12], [421, -34], [429, -58], [422, -82], [428, -106], [421, -128], [412, -158], [398, -178]]
  return (
    <g filter="url(#rs-paper-s)">
      {back.map(([cx, cy, r], i) => <Canopy key={i} cx={cx} cy={cy} rx={r * 1.25} ry={r} seed={i} fill={i % 3 ? '#22412D' : '#284A33'} />)}
      {/* the trunk, flared at the foot, shaded on its far side, its bark in long ridges */}
      <path d="M396 3 C414 -2 421 -22 422 -62 C423 -102 420 -128 416 -150 L448 -150 C445 -124 443 -96 445 -60 C447 -22 454 -3 478 3 Z" fill={bark} />
      <path d="M444 -150 C441 -110 441 -70 444 -36 C446 -16 456 -4 478 3 L462 3 C448 -6 440 -26 438 -60 C436 -96 438 -126 440 -150 Z" fill="#33281F" />
      <path d="M426 -6 C429 -50 425 -100 422 -146 M433 -4 C436 -56 433 -104 431 -148 M412 -2 C418 -14 420 -40 420 -70" stroke="#6A5646" strokeWidth="1.3" fill="none" opacity=".7" />
      <path d="M438 -10 C440 -60 437 -110 436 -146" stroke="#2A2019" strokeWidth="1.2" fill="none" opacity=".6" />
      {limbs.map(([d, w], i) => <path key={i} d={d} stroke={bark} strokeWidth={w} strokeLinecap="round" fill="none" />)}
      {front.map(([cx, cy, r], i) => <Canopy key={i} cx={cx} cy={cy} rx={r * 1.3} ry={r} seed={i + 50} fill={tone(cy)} />)}
      {/* the lit edges along the top of the crown */}
      {front.filter(([, cy]) => cy < -272).map(([cx, cy, r], i) => <Canopy key={i} cx={cx - r * 0.2} cy={cy - r * 0.32} rx={r * 0.78} ry={r * 0.48} seed={i + 200} fill="#6E9A5E" />)}
      <path d={marks.filter((m) => !m[2]).map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)} q1.6 -2.2 3.4 -0.6`).join(' ')} stroke="#1E3A28" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity=".32" />
      <path d={marks.filter((m) => m[2]).map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)} q1.6 -2.2 3.4 -0.6`).join(' ')} stroke="#9CC07F" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity=".4" />
      {/* the money-plant vine winding up the trunk */}
      <path d={`M${vine.map(([x, y], i) => `${x + (i % 2 ? 3 : -3)} ${y}`).join(' L')}`} stroke="#3F5E33" strokeWidth="1.2" fill="none" />
      <g fill="#4F7A41">
        {vine.map(([lx, ly], i) => (
          <path key={i} d={`M${lx} ${ly} c-3 -2 -4 -6 -1 -8 c2 0 3 2 3 2 c0 0 1 -2 3 -2 c3 1 2 6 -1 8 z`} transform={`rotate(${(i % 3) * 30 - 30} ${lx} ${ly})`} />
        ))}
      </g>
    </g>
  )
}

/** A broad-leaved tree (jack, mango): a forked trunk under layered foliage, shaded beneath. */
function Tree({ x, y, s = 1, dark = false, seed = 1 }) {
  const c = dark ? [G[0], '#24452F', G[1]] : [G[1], G[0], G[2]]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-3 0 C-2 -14 -3 -24 -8 -34 M-1 -12 C2 -22 6 -28 10 -36 M-3 0 L3 0 C2 -10 1 -16 1 -20" stroke="#3E3128" strokeWidth="3.4" fill="#3E3128" strokeLinecap="round" />
      <Canopy cx={0} cy={-46} rx={30} ry={22} seed={seed} fill={c[1]} />
      <Canopy cx={-6} cy={-52} rx={24} ry={18} seed={seed + 2} fill={c[0]} />
      <Canopy cx={-10} cy={-58} rx={13} ry={10} seed={seed + 4} fill={c[2]} />
    </g>
  )
}

/** An areca palm: a slender ringed trunk and a small crown of drooping fronds. */
function Areca({ x, y, h = 120, s = 1, lean = 0 }) {
  const tx = lean * h, fr = [-160, -130, -100, -70, -40, -15, -195]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0 0 Q${tx * 0.3} ${-h * 0.5} ${tx} ${-h}`} stroke="#8A7A66" strokeWidth="3.2" fill="none" />
      <path d={`M1 0 Q${tx * 0.3 + 1} ${-h * 0.5} ${tx + 1} ${-h}`} stroke="#5E5244" strokeWidth="1" fill="none" opacity=".7" />
      <path d={`M${tx - 2} ${-h} l4 10`} stroke="#6D8A4B" strokeWidth="4" />
      {fr.map((a, i) => {
        const r = (a * Math.PI) / 180, L = 30 + (i % 3) * 5, ex = tx + Math.cos(r) * L, ey = -h + Math.sin(r) * L * 0.6 + 14
        const mx = tx + Math.cos(r) * L * 0.55, my = -h + Math.sin(r) * L * 0.55 - 4
        return <path key={i} d={`M${tx} ${-h} Q${mx} ${my - 4} ${ex} ${ey} Q${mx} ${my + 3} ${tx} ${-h} Z`} fill={i % 2 ? G[1] : G[0]} />
      })}
    </g>
  )
}

/** A window of a home: timber frame, dark glass that lights up (.vl-win) as the light reaches it. */
function Win({ x, y, w = 15, h = 19 }) {
  return (
    <g>
      <rect x={x - 2} y={y - 2} width={w + 4} height={h + 4} fill="#4A3324" />
      <rect x={x} y={y} width={w} height={h} fill="#2A2420" />
      <rect className="vl-win" x={x} y={y} width={w} height={h} fill={GLOW} />
      <path d={`M${x + w / 2} ${y} v${h} M${x} ${y + h * 0.45} h${w}`} stroke="#4A3324" strokeWidth="1.5" />
      <rect x={x - 3} y={y - 6} width={w + 6} height="3" fill="#CFC3AD" /><rect x={x - 2} y={y - 3} width={w + 4} height="2" fill="#000" opacity=".15" />
    </g>
  )
}

const HOMES = [
  { W: 150, e: -48, wall: ['#E0D4BC', '#AE9C7E'], wins: [18, 114], door: 64 },
  { W: 118, e: -50, wall: ['#D8B88A', '#A6885C'], wins: [74], door: 22 },
  { W: 160, e: -46, wall: ['#E4DCCB', '#B4A68C'], wins: [16, 50, 128], door: 92 },
]

/**
 * A village home on the far bank: lime or ochre walls on a laterite plinth under a clay-tile hip roof,
 * timber-framed windows and a door that light up at dusk, a pool of light on the ground before it.
 */
export function Home({ x, y, s = 1, v = 0, flip = false }) {
  const { W, e, wall, wins, door } = HOMES[v], dx = 26, dy = -12
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse className="pl-halo" cx={W / 2 + 10} cy={-26} rx={W * 0.95} ry={70} fill="url(#rs-lampglow)" />
      <g filter="url(#rs-paper-s)">
        <ellipse cx={W / 2 + 10} cy="3" rx={W * 0.62} ry="7" fill="#000" opacity=".15" />
        <Walls W={W} e={e} dx={dx} dy={dy} c={wall} />
        <rect x="0" y="-24" width={W} height="16" fill="#000" opacity=".05" />
        {wins.map((wx) => <Win key={wx} x={wx} y={-38} />)}
        <rect x={door - 2} y={-42} width="24" height="34" fill="#4A3324" />
        <rect x={door} y={-40} width="20" height="32" fill="#2A2420" />
        <rect className="vl-win" x={door + 2} y={-38} width="9" height="30" fill={GLOW} opacity=".85" />
        <HipRoof W={W} e={e} R={30} o={9} inset={36} dx={dx} dy={dy} />
      </g>
      <ellipse className="vl-win" cx={door + 10} cy="4" rx="24" ry="5" fill={GLOW} opacity=".35" />
    </g>
  )
}

/**
 * One of NADI's places in the scene: the whole drawing is the link. Pointing at it warms its light;
 * clicking it turns every light inside on before its story opens (NadiHero). The scene is a picture
 * to assistive tech; the landing lists the same links for keyboards and screen readers.
 */
export function Place({ slug, children }) {
  return (
    <a href={`/work/${slug}`} className="pl-place" tabIndex={-1} draggable="false">
      {children}
    </a>
  )
}

/** A quiet hamlet among trees and palms on the far bank. */
export function Hamlet({ homes }) {
  return homes.map(({ slug, trees = [], ...h }) => (
    <g key={slug}>
      <g filter="url(#rs-paper-s)">{trees.map(([tx, ty, ts, dark, areca], i) => areca ? <Areca key={i} x={tx} y={ty} h={120} s={ts} lean={(i % 2 ? -1 : 1) * 0.05} /> : <Tree key={i} x={tx} y={ty} s={ts} dark={dark} seed={i + tx} />)}</g>
      <Place slug={slug}><Home {...h} /></Place>
    </g>
  ))
}

/** NADI's five initiatives: where each one is in the scene's story. */
export const PROJECT_LABELS = {
  kappiness: { name: 'Kappiness', focus: 'Mental health' },
  prabodhini: { name: 'Prabodhini', focus: 'Tribal education' },
  'youth-for-action': { name: 'Youth for Action', focus: 'Youth engagement' },
  ekatva: { name: 'Ekatva', focus: 'Transgender inclusion' },
  navajeevana: { name: 'Navajeevana', focus: 'Community health' },
}
