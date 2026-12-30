/**
 * The sketchbook landing's drawing: the garden entrance of Kappiness, NADI's home at Vazhuthacaud, drawn
 * in pen and watercolour from a photograph of it and laid out as in the photograph, in one perspective.
 *
 *   a stepping-stone path runs from the foot of the page to the arched passage at the side of the white
 *   house; above, the balcony with its terracotta-framed lattice windows; the terracotta door; the small
 *   round "Garden Oasis" sign; on the right, the white post with its lantern and the five wooden boards
 *   (kappiness, cafe, sharing space, mud house, garden retreat) over ferns, red ginger and glossy shrubs;
 *   on the left, tall heliconia leaves and a slender bamboo-leaved tree; a clay pot among the ferns.
 *
 * Built in depth layers (back: house, path, tree; middle: post, boards, ferns behind; front: leaves, ferns,
 * pot). Each layer is cut out of the paper before it is painted, so nearer things properly hide what is
 * behind them, then washed with colour (an SVG filter breaks the edges like wet paint) and inked (a slight
 * wobble). All of that is still. What moves (a falling leaf, the evening light) lives in a second SVG on top.
 */
import { memo } from 'react'

export const INK = '#2B2722'
const PAPER = '#F3EEE2'
const LIME = ['#9DBB4E', '#86A845', '#B3CB68', '#7C9E3F']
const DEEP = ['#3F6630', '#4E7838', '#2F5426']
const TERRA = '#9C4526'
const WOOD = '#6E3B22'
const W = 1000, H = 820

/* a small seeded random, so the drawing is the same on every visit */
const rnd = (i, n = 1) => { const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v) }
const f = (v) => Math.round(v * 10) / 10
const pts = (a) => a.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L')
const rad = (deg) => (deg * Math.PI) / 180

/* ── the path: straight edges meeting toward the arched passage ── */
const PL = [[378, 830], [452, 432]], PR = [[596, 830], [490, 432]]
const lerpX = ([[x0, y0], [x1, y1]], y) => x0 + ((y - y0) / (y1 - y0)) * (x1 - x0)
const STONES = (() => {
  const out = []
  let y = 826, k = 0
  while (y > 440) {
    const d = Math.pow((y - 420) / 410, 1.25), h = 3 + 34 * d, xl = lerpX(PL, y) + 2, xr = lerpX(PR, y) - 2
    let x = xl + rnd(k, 3) * 8 * d
    while (x < xr - 4) {
      const ww = Math.min((26 + rnd(k, 1) * 34) * (0.18 + d * 0.95), xr - x)
      if (ww > 3) {
        const j = (n) => (rnd(k, n) - 0.5) * h * 0.28, r = Math.min(ww, h) * 0.34
        const a = [x + j(5), y - h + j(6)], b = [x + ww + j(7), y - h + j(8)], c = [x + ww + j(9), y + j(10)], e = [x + j(11), y + j(12)]
        out.push(`M${f(a[0] + r)} ${f(a[1])} L${f(b[0] - r)} ${f(b[1])} Q${f(b[0])} ${f(b[1])} ${f(b[0])} ${f(b[1] + r)} L${f(c[0])} ${f(c[1] - r)} Q${f(c[0])} ${f(c[1])} ${f(c[0] - r)} ${f(c[1])} L${f(e[0] + r)} ${f(e[1])} Q${f(e[0])} ${f(e[1])} ${f(e[0])} ${f(e[1] - r)} L${f(a[0])} ${f(a[1] + r)} Q${f(a[0])} ${f(a[1])} ${f(a[0] + r)} ${f(a[1])} Z`)
      }
      x += ww + 2 + d * 5; k++
    }
    y -= h + 2 + d * 5
  }
  return out.join(' ')
})()

/* ── a broad leaf (heliconia, monstera, glossy shrub): blade, half in shade, midrib, fine veins, stem ── */
function blade([bx, by, ang, L, Wd, seed, sx = null, sy = 840]) {
  const a = rad(ang), dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx
  const bend = (rnd(seed, 1) - 0.5) * 0.34
  const P = (t) => { const o = bend * L * t * t; return [bx + dx * L * t + nx * o, by + dy * L * t + ny * o] }
  const w = (t) => Wd * Math.sin(Math.PI * Math.pow(Math.min(1, Math.max(0, t)), 0.82))
  const E = (t, s) => { const p = P(t), q = w(t) * (s > 0 ? 1.04 : 0.96); return [p[0] + nx * q * s, p[1] + ny * q * s] }
  const T = Array.from({ length: 25 }, (_, i) => i / 24)
  const right = T.map((t) => E(t, 1)), left = T.map((t) => E(t, -1)).reverse()
  const out = `M${pts(right)} L${pts(left)} Z`
  const shade = `M${pts(right)} L${pts(T.map(P).reverse())} Z`
  const rib = `M${pts(T.map(P))}`
  const veins = []
  for (let t = 0.07; t < 0.93; t += 7.5 / L) {
    for (const s of [1, -1]) { const p = P(t), e = E(t + 0.075, s * 0.97); veins.push(`M${f(p[0])} ${f(p[1])} L${f(e[0])} ${f(e[1])}`) }
  }
  const tears = seed % 3 === 0 ? [0.42, 0.6].map((t) => { const e = E(t, 1), p = P(t + 0.05); return `M${f(e[0])} ${f(e[1])} L${f(e[0] + (p[0] - e[0]) * 0.7)} ${f(e[1] + (p[1] - e[1]) * 0.7)}` }).join(' ') : ''
  const stem = sx == null ? '' : `M${f(sx)} ${sy} Q${f(sx + (bx - sx) * 0.2)} ${f((by + sy) / 2)} ${f(bx)} ${f(by)} M${f(sx + 3)} ${sy} Q${f(sx + 3 + (bx - sx) * 0.2)} ${f((by + sy) / 2)} ${f(bx + 1.5)} ${f(by + 2)}`
  return { out, shade, rib, veins: veins.join(' ') + ' ' + tears, stem }
}

/* heliconia on the left: tall paddle leaves on long stems, back to front */
const HELICONIA = [
  [72, 372, -98, 340, 64, 1, 120], [150, 410, -76, 270, 52, 2, 165], [232, 430, -96, 290, 48, 4, 214],
  [44, 500, -138, 230, 54, 3, 96], [300, 410, -62, 200, 42, 5, 262], [350, 520, -48, 168, 36, 6, 330],
  [262, 556, -118, 214, 48, 7, 252], [112, 612, -158, 184, 44, 9, 150], [186, 650, -28, 210, 46, 12, 170], [48, 724, -14, 150, 38, 10, 60],
].map(blade)

/* monstera-like leaves at the foot of the door, and the glossy shrubs on the right */
const MONSTERA_AT = [[526, 420, -128, 54, 24], [548, 400, -96, 70, 30], [590, 410, -70, 62, 27], [616, 396, -104, 56, 24], [650, 414, -48, 60, 25], [676, 404, -86, 50, 21], [566, 430, -150, 46, 20]]
const MONSTERA = MONSTERA_AT.map(([bx, by, a, L, Wd], i) => blade([bx, by, a, L, Wd, 13 + i, bx + 6, 450]))
const SLITS = MONSTERA_AT.map(([bx, by, ang, L, Wd]) => {
  const a = rad(ang), dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx
  return [0.35, 0.55, 0.72].flatMap((t) => [1, -1].map((s) => {
    const px = bx + dx * L * t, py = by + dy * L * t, q = Wd * Math.sin(Math.PI * Math.pow(t, 0.82)) * s
    return `M${f(px + nx * q)} ${f(py + ny * q)} L${f(px + nx * q * 0.45 + dx * 4)} ${f(py + ny * q * 0.45 + dy * 4)}`
  })).join(' ')
}).join(' ')
const SHRUB = Array.from({ length: 16 }, (_, i) => {
  const c = i < 10 ? [930, 560, 80] : [985, 700, 60]
  const t = rnd(i, 21) * Math.PI * 2, r = Math.sqrt(rnd(i, 22)) * c[2]
  const ang = -90 + (rnd(i, 23) - 0.5) * 150
  return [c[0] + Math.cos(t) * r, c[1] + Math.sin(t) * r * 0.8, ang, 58 + rnd(i, 24) * 26, 22 + rnd(i, 25) * 8, 30 + i]
}).map((s, i) => ({ s, i })).sort((a, b) => (a.i < 10) === (b.i < 10) ? a.s[1] - b.s[1] : a.i - b.i).map(({ s }) => blade(s))

/* ── a fern frond: an arching rib with paired leaflets, longest near the middle ── */
function frond([x, y, len, ang, seed]) {
  const a = rad(ang), bend = (Math.cos(a) < 0 ? -1 : 1) * (0.5 + rnd(seed, 2) * 0.4)
  const N = 26
  const R = Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1), aa = a + bend * t * t
    return [x + Math.cos(aa) * len * t, y + Math.sin(aa) * len * t + t * t * len * 0.32]
  })
  const rib = `M${pts(R)}`
  const lf = []
  for (let i = 2; i < N - 1; i++) {
    const t = i / (N - 1), p = R[i], q = R[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], n = Math.hypot(dx, dy) || 1
    const l = (len / 230) * 15 * Math.sin(Math.PI * Math.min(1, t * 1.05)) + 2
    for (const s of [1, -1]) {
      const ex = p[0] + (-dy / n) * l * s + (dx / n) * l * 0.45, ey = p[1] + (dx / n) * l * s + (dy / n) * l * 0.45
      const cx = p[0] + (-dy / n) * l * 0.5 * s, cy = p[1] + (dx / n) * l * 0.5 * s
      lf.push(`M${f(p[0])} ${f(p[1])} Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`)
    }
  }
  return { rib, lf: lf.join(' ') }
}
const clump = (x, y, n, base, spread, lmin, lmax, seed) => Array.from({ length: n }, (_, i) => [x + (rnd(i, seed) - 0.5) * 30, y, lmin + rnd(i, seed + 1) * (lmax - lmin), base - spread / 2 + (spread * (i + rnd(i, seed + 2) * 0.6)) / n, seed * 10 + i])
const FERNS_BACK = [...clump(630, 560, 7, -95, 140, 130, 210, 3), ...clump(800, 540, 8, -90, 150, 150, 230, 5), ...clump(950, 520, 7, -95, 150, 130, 210, 7), ...clump(880, 640, 6, -90, 140, 150, 220, 9)].map(frond)
const FERNS_FRONT = [...clump(610, 840, 8, -100, 150, 180, 280, 11), ...clump(760, 846, 9, -90, 160, 200, 300, 13), ...clump(920, 846, 8, -80, 150, 180, 270, 15)].map(frond)

/* red ginger: tall red spikes of overlapping bracts */
const GINGER = [[816, 382, 1], [988, 366, 0.9], [842, 530, 1.05], [876, 556, 0.85], [706, 560, 0.8]]
const spike = (x, y, s) => { const h = 52 * s, w = 8 * s; return `M${f(x)} ${f(y)} C${f(x + w)} ${f(y + h * 0.3)} ${f(x + w)} ${f(y + h)} ${f(x)} ${f(y + h)} C${f(x - w)} ${f(y + h)} ${f(x - w)} ${f(y + h * 0.3)} ${f(x)} ${f(y)} Z` }
const gingerWash = GINGER.map(([x, y, s]) => spike(x, y, s)).join(' ')
const gingerInk = GINGER.map(([x, y, s]) => {
  const h = 52 * s, w = 8 * s
  const bracts = Array.from({ length: 7 }, (_, i) => { const yy = y + 6 + i * (h - 8) / 7, ww = w * (0.35 + (i / 7) * 0.65); return `M${f(x - ww)} ${f(yy)} L${f(x)} ${f(yy + 5)} L${f(x + ww)} ${f(yy)}` }).join(' ')
  return `${spike(x, y, s)} ${bracts} M${f(x)} ${f(y + h)} L${f(x + 2)} ${f(y + h + 70)}`
}).join(' ')

/* strap-leaved plants beside the path */
const STRAPS = Array.from({ length: 15 }, (_, i) => {
  const x = 330 + (rnd(i, 41) - 0.5) * 40, y = 840, a = rad(-168 + (i / 14) * 128 + (rnd(i, 42) - 0.5) * 8), L = 120 + rnd(i, 43) * 110, wd = 4 + rnd(i, 44) * 3
  const droop = L * 0.42 * Math.abs(Math.cos(a))
  const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L + droop, cx = x + Math.cos(a) * L * 0.55, cy = y + Math.sin(a) * L * 0.62
  const Q = (t) => [(1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * ex, (1 - t) * (1 - t) * y + 2 * (1 - t) * t * cy + t * t * ey]
  const T = Array.from({ length: 13 }, (_, k) => k / 12)
  const side = (s) => T.map((t) => { const p = Q(t), p2 = Q(Math.min(1, t + 0.02)), ddx = p2[0] - p[0], ddy = p2[1] - p[1], n = Math.hypot(ddx, ddy) || 1, ww = wd * (1 - t * 0.9); return [p[0] - (ddy / n) * ww * s, p[1] + (ddx / n) * ww * s] })
  return { out: `M${pts(side(1))} L${pts(side(-1).reverse())} Z`, rib: `M${pts(T.map(Q))}` }
})

/* ── the bamboo-leaved tree behind the leaves, top left ── */
const STEMS = [[318, 470, 300, -10], [352, 470, 372, -10], [396, 450, 420, -10], [266, 470, 236, 60]]
const stemAt = ([x0, y0, x1, y1], t) => [x0 + (x1 - x0) * t + Math.sin(t * 3) * 6, y0 + (y1 - y0) * t]
const TREE_LEAVES = Array.from({ length: 190 }, (_, i) => {
  const s = STEMS[i % STEMS.length], t = 0.25 + rnd(i, 51) * 0.75, [x, y] = stemAt(s, t)
  const side = rnd(i, 52) > 0.5 ? 1 : -1, ox = x + side * rnd(i, 53) * 46, oy = y + rnd(i, 54) * 20
  const a = rad(side > 0 ? 20 + rnd(i, 55) * 60 : 100 + rnd(i, 55) * 60), L = 14 + rnd(i, 56) * 14, wd = 2.4 + rnd(i, 57) * 1.6
  const ex = ox + Math.cos(a) * L, ey = oy + Math.sin(a) * L, mx = (ox + ex) / 2, my = (oy + ey) / 2
  return `M${f(ox)} ${f(oy)} Q${f(mx - Math.sin(a) * wd)} ${f(my + Math.cos(a) * wd)} ${f(ex)} ${f(ey)} Q${f(mx + Math.sin(a) * wd)} ${f(my - Math.cos(a) * wd)} ${f(ox)} ${f(oy)} Z`
}).join(' ')
const STEM_INK = STEMS.map((s) => `M${pts(Array.from({ length: 12 }, (_, i) => stemAt(s, i / 11)))}`).join(' ')
const NODES = STEMS.flatMap((s, k) => [0.2, 0.38, 0.56, 0.74].map((t) => { const [x, y] = stemAt(s, t + k * 0.03); return `M${f(x - 4)} ${f(y)} l8 -1` })).join(' ')

/* ── the house ── */
const LATTICE = Array.from({ length: 12 }, (_, i) => `M${-60 + i * 11} 0 l70 70 M${i * 11} 0 l-70 70`).join(' ')
const PANES = [506, 544, 582, 620]
const GRILL = Array.from({ length: 7 }, (_, i) => `M${580 + i * 6.4} 196 L${580 + i * 6.4} 318`).join(' ')

/* the five boards on the post, as at the gate: words (one or two lines), centre, size */
const POST = 723
const BOARDS = [[['kappi', 'ness'], 738, 122, 98, 66], [['CAFE'], 729, 210, 112, 58], [['SHARING', 'SPACE'], 728, 296, 122, 60], [['MUD', 'HOUSE'], 733, 380, 98, 60], [['GARDEN', 'RETREAT'], 726, 462, 114, 62]]
const boardPath = ([, cx, cy, bw, bh], k, inset = 0) => {
  const rx = bw / 2 - inset, ry = bh / 2 - inset
  return `M${pts(Array.from({ length: 32 }, (_, i) => { const t = (i / 32) * Math.PI * 2, wob = 1 + (rnd(i, 60 + k) - 0.5) * 0.06; return [cx + Math.cos(t) * rx * wob, cy + Math.sin(t) * ry * wob] }))} Z`
}
const GRAIN_LINES = BOARDS.map(([, cx, cy, bw, bh], k) => [0.55, 0.3].map((s) => `M${f(cx - bw * s * 0.7)} ${f(cy - bh * s * 0.2)} Q${f(cx)} ${f(cy - bh * s * 0.75)} ${f(cx + bw * s * 0.7)} ${f(cy - bh * s * 0.1 + k)}`).join(' ')).join(' ')

/* the clay pot among the ferns */
const POT = 'M584 690 C566 690 560 668 568 652 C562 644 566 634 576 632 L604 632 C614 634 618 644 612 652 C620 668 614 690 596 690 Z'

/* falling leaves, and where they start (under the bamboo-leaved tree) */
const FALLING = [[330, 150], [392, 96], [284, 230]]

/* one depth layer: cut out of the paper, washed, inked */
function Layer({ cut, wash, ink }) {
  return (
    <>
      {cut && <g filter="url(#sk-pen)" fill={PAPER} stroke={PAPER} strokeWidth="1.5">{cut}</g>}
      <g filter="url(#sk-wash)">{wash}</g>
      <g filter="url(#sk-pen)" stroke={INK} fill="none" strokeLinecap="round" strokeLinejoin="round">{ink}</g>
    </>
  )
}

const leafWash = (l, i, pal = LIME) => (
  <g key={i}><path d={l.out} fill={pal[i % pal.length]} opacity=".82" /><path d={l.shade} fill={DEEP[i % DEEP.length]} opacity=".32" /></g>
)
const leafInk = (l, i) => (
  <g key={i}><path d={l.out} strokeWidth=".9" /><path d={l.rib} strokeWidth=".8" /><path d={l.veins} strokeWidth=".32" opacity=".75" /></g>
)

function Drawing() {
  return (
    <g mask="url(#sk-vignette)">
      {/* ── back: the tree, the house, the path ── */}
      <Layer
        wash={<>
          {[[300, 120, 70, 90], [380, 70, 60, 70], [350, 260, 80, 90], [270, 330, 50, 70], [420, 200, 40, 80]].map(([cx, cy, rx, ry], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={DEEP[i % 2]} opacity=".18" />)}
          <path d={TREE_LEAVES} fill={DEEP[0]} opacity=".55" />
          {/* house: walls, the cool shade under the slabs and in the recesses */}
          <path d="M430 0 L1000 0 L1000 440 L430 440 Z" fill="#F7F3EB" opacity=".9" />
          <path d="M440 150 L702 150 L702 176 L452 190 Z M712 168 L1000 168 L1000 196 L716 196 Z" fill="#AEB6BF" opacity=".5" />
          <path d="M430 190 L700 176 L700 440 L430 440 Z" fill="#D9D6CE" opacity=".45" />
          <path d="M700 150 L716 168 L716 440 L700 440 Z" fill="#B8BCC0" opacity=".6" />
          <path d="M880 196 L1000 196 L1000 440 L880 440 Z" fill="#E9E5DC" opacity=".5" />
          {/* balcony windows: terracotta frames, glass and curtains above, lattice below */}
          <path d="M500 0 L662 0 L662 140 L500 140 Z" fill={TERRA} opacity=".8" />
          {PANES.map((x) => <path key={x} d={`M${x + 4} 4 L${x + 33} 4 L${x + 33} 44 L${x + 4} 44 Z`} fill="#C9C2B8" opacity=".9" />)}
          {PANES.map((x) => <path key={`l${x}`} d={`M${x + 4} 54 L${x + 33} 54 L${x + 33} 128 L${x + 4} 128 Z`} fill="#4A3A30" opacity=".55" />)}
          {/* the arched passage, the door, the small round sign */}
          <path d="M438 440 L438 300 Q462 268 486 300 L486 440 Z" fill="#3A2C24" opacity=".85" />
          <path d="M446 440 L452 330 Q462 316 472 330 L478 440 Z" fill="#A4482C" opacity=".55" />
          <path d="M570 182 L628 182 L628 440 L570 440 Z" fill={TERRA} opacity=".85" />
          <path d="M578 192 L620 192 L620 322 L578 322 Z" fill="#3E3A38" opacity=".75" />
          <circle cx="518" cy="252" r="17" fill={WOOD} opacity=".9" />
          {/* the garden floor */}
          <path d="M430 440 L1000 440 L1000 840 L596 840 L490 432 L452 432 L378 840 L0 840 L0 470 C140 452 300 444 430 440 Z" fill={LIME[3]} opacity=".3" />
          <path d="M0 520 C120 500 280 470 420 460 L380 840 L0 840 Z" fill={DEEP[1]} opacity=".14" />
          <path d="M500 440 L1000 440 L1000 560 C860 520 700 500 560 470 Z" fill={DEEP[1]} opacity=".25" />
          {/* the path, moss in its joints */}
          <path d="M378 830 L452 432 L490 432 L596 830 Z" fill="#6E8C4C" opacity=".42" />
          <path d={STONES} fill="#BDAA8E" opacity=".75" />
        </>}
        ink={<>
          <path d={STEM_INK} strokeWidth="1" />
          <path d={NODES} strokeWidth=".8" />
          <path d={TREE_LEAVES} strokeWidth=".4" opacity=".7" />
          {/* house */}
          <path d="M430 0 L430 440 M440 150 L702 150 L702 176 L440 176 M440 150 L440 176 M452 190 L700 176 M712 168 L1000 168 M712 196 L1000 196 M700 150 L716 168 L716 440 M700 176 L700 440 M880 196 L880 440" strokeWidth="1.1" />
          <path d="M500 0 L500 140 L662 140 L662 0 M496 140 L666 140 L666 146 L496 146 Z" strokeWidth="1" />
          {PANES.map((x) => <path key={x} d={`M${x + 4} 4 L${x + 33} 4 L${x + 33} 44 L${x + 4} 44 Z M${x + 4} 54 L${x + 33} 54 L${x + 33} 128 L${x + 4} 128 Z M${x + 12} 6 L${x + 12} 42 M${x + 20} 6 L${x + 22} 42`} strokeWidth=".8" />)}
          <path d="M500 49 L662 49" stroke={TERRA} strokeWidth="2.2" />
          {PANES.map((x, i) => <path key={`l${x}`} d={LATTICE} transform={`translate(${x + 4} 54)`} clipPath={`url(#sk-pane-${i})`} strokeWidth=".55" />)}
          <path d="M438 440 L438 300 Q462 268 486 300 L486 440" strokeWidth="1.1" />
          <path d="M570 182 L628 182 L628 440 M570 182 L570 440 M578 192 L620 192 L620 322 L578 322 Z M578 256 L620 256" strokeWidth="1" />
          <path d={GRILL} strokeWidth=".45" opacity=".7" />
          <circle cx="518" cy="252" r="17" strokeWidth=".9" />
          <path d="M430 440 L1000 440" strokeWidth=".8" opacity=".6" />
          {/* path */}
          <path d="M378 830 L452 432 M596 830 L490 432" strokeWidth=".7" opacity=".5" />
          <path d={STONES} strokeWidth=".75" opacity=".8" />
        </>}
      />
      <g fill="#F3E9D6" fontFamily="'Jost Variable', sans-serif" textAnchor="middle" fontWeight="600">
        <text x="518" y="250" fontSize="5.4" letterSpacing=".3">GARDEN</text>
        <text x="518" y="258" fontSize="5.4" letterSpacing=".3">OASIS</text>
      </g>

      {/* ── middle: plants at the foot of the door, ferns behind, the post and its boards ── */}
      <Layer
        cut={<>{MONSTERA.map((l, i) => <path key={i} d={l.out} />)}{SHRUB.slice(0, 10).map((l, i) => <path key={`s${i}`} d={l.out} />)}</>}
        wash={<>
          {MONSTERA.map((l, i) => leafWash(l, i, DEEP))}
          {FERNS_BACK.map((r, i) => <path key={i} d={r.lf} stroke={LIME[i % 4]} strokeWidth="3.4" strokeLinecap="round" fill="none" opacity=".75" />)}
          {SHRUB.slice(0, 10).map((l, i) => leafWash(l, i, DEEP))}
          <path d={gingerWash} fill="#B8322A" opacity=".9" />
        </>}
        ink={<>
          {MONSTERA.map((l, i) => <g key={i}><path d={l.stem} strokeWidth=".7" /><path d={l.out} strokeWidth=".85" /><path d={l.rib} strokeWidth=".7" /></g>)}
          <path d={SLITS} strokeWidth=".8" />
          {FERNS_BACK.map((r, i) => <g key={i}><path d={r.rib} strokeWidth=".6" /><path d={r.lf} strokeWidth=".45" /></g>)}
          {SHRUB.slice(0, 10).map(leafInk)}
          <path d={gingerInk} strokeWidth=".7" />
        </>}
      />
      <Layer
        cut={<><path d={`M${POST - 7} 66 L${POST + 7} 66 L${POST + 7} 840 L${POST - 7} 840 Z`} />{BOARDS.map((b, k) => <path key={k} d={boardPath(b, k)} />)}</>}
        wash={<>
          <path d={`M${POST - 7} 66 L${POST + 7} 66 L${POST + 7} 840 L${POST - 7} 840 Z`} fill="#F4F1EA" opacity=".9" />
          <path d={`M${POST + 2} 66 L${POST + 7} 66 L${POST + 7} 840 L${POST + 2} 840 Z`} fill="#B5B9BC" opacity=".55" />
          <path d={`M${POST - 14} 20 L${POST + 14} 20 L${POST + 11} 58 L${POST - 11} 58 Z`} fill="#D8D4C8" opacity=".7" />
          {BOARDS.map((b, k) => <g key={k}><path d={boardPath(b, k)} fill="#8A5634" /><path d={boardPath(b, k, 4)} fill={WOOD} opacity=".85" /></g>)}
        </>}
        ink={<>
          <path d={`M${POST - 7} 66 L${POST - 7} 840 M${POST + 7} 66 L${POST + 7} 840`} strokeWidth="1" />
          <path d={`M${POST - 18} 20 L${POST + 18} 20 L${POST} 4 Z M${POST - 14} 20 L${POST - 11} 58 L${POST + 11} 58 L${POST + 14} 20 M${POST - 4} 20 L${POST - 4} 58 M${POST + 4} 20 L${POST + 4} 58 M${POST - 12} 58 L${POST + 12} 58 L${POST + 8} 66 L${POST - 8} 66 Z`} strokeWidth=".9" />
          {BOARDS.map((b, k) => <g key={k}><path d={boardPath(b, k)} strokeWidth="1.1" /><path d={boardPath(b, k, 4)} strokeWidth=".4" opacity=".6" /></g>)}
          <path d={GRAIN_LINES} strokeWidth=".35" opacity=".45" />
          {BOARDS.map(([, cx, cy], k) => <path key={`n${k}`} d={`M${cx - 1} ${cy - (k === 0 ? 28 : 24)} l2 0`} strokeWidth="1.6" />)}
        </>}
      />
      {/* the boards' words, painted in cream by hand */}
      <g fill="#F3E9D6" fontFamily="'Jost Variable', sans-serif" textAnchor="middle">
        {BOARDS.map(([lines, cx, cy], k) => lines.map((t, i) => (
          <text key={`${k}${i}`} x={k === 0 ? cx + 10 : cx} y={cy + (lines.length === 1 ? 5.5 : i === 0 ? -2 : 14)} fontSize={k === 0 || lines.length === 1 ? 17 : 13.5} fontWeight={k === 0 ? 600 : 500} letterSpacing={k === 0 ? '.2' : '.9'}>{t}</text>
        )))}
        <path d="M697 116 c4 -8 14 -8 16 0 c-4 -3 -9 -2 -11 3 c4 -1 7 1 7 5 c-6 0 -11 -3 -12 -8 Z" opacity=".9" />
      </g>

      {/* ── front: ferns, the pot, the straps by the path, the heliconia, the shrubs on the right ── */}
      <Layer
        cut={<><path d={POT} />{STRAPS.map((s, i) => <path key={i} d={s.out} />)}{HELICONIA.map((l, i) => <path key={`h${i}`} d={l.out} />)}{SHRUB.slice(10).map((l, i) => <path key={`s${i}`} d={l.out} />)}</>}
        wash={<>
          {FERNS_FRONT.map((r, i) => <path key={i} d={r.lf} stroke={LIME[(i + 1) % 4]} strokeWidth="3.8" strokeLinecap="round" fill="none" opacity=".8" />)}
          <path d={POT} fill="#B0643A" opacity=".9" />
          <path d="M600 636 C612 650 614 676 598 688 L596 690 C610 676 608 652 598 636 Z" fill="#7A3E22" opacity=".5" />
          {STRAPS.map((s, i) => <path key={i} d={s.out} fill={i % 2 ? LIME[1] : DEEP[1]} opacity=".75" />)}
          {HELICONIA.map((l, i) => leafWash(l, i))}
          {SHRUB.slice(10).map((l, i) => leafWash(l, i, DEEP))}
          <path d="M0 760 C120 740 260 760 380 780 L370 840 L0 840 Z" fill={LIME[3]} opacity=".5" />
        </>}
        ink={<>
          {FERNS_FRONT.map((r, i) => <g key={i}><path d={r.rib} strokeWidth=".65" /><path d={r.lf} strokeWidth=".48" /></g>)}
          <path d={`${POT} M574 632 L606 632 M576 640 L604 640`} strokeWidth=".9" />
          {STRAPS.map((s, i) => <g key={i}><path d={s.out} strokeWidth=".7" /><path d={s.rib} strokeWidth=".4" opacity=".7" /></g>)}
          {HELICONIA.map((l, i) => <path key={i} d={l.stem} strokeWidth=".7" />)}
          {HELICONIA.map(leafInk)}
          {SHRUB.slice(10).map(leafInk)}
        </>}
      />
    </g>
  )
}

const frame = (narrow) => ({
  viewBox: narrow ? '330 0 580 820' : `0 0 ${W} ${H}`,
  preserveAspectRatio: narrow ? 'xMidYMax slice' : 'xMaxYMax meet',
})

/** the still drawing */
function SketchScene({ narrow = false }) {
  return (
    <svg {...frame(narrow)} className="absolute inset-0 block h-full w-full" role="img" aria-label="A pen-and-watercolour drawing of the garden entrance of Kappiness, NADI's home at Vazhuthacaud">
      <defs>
        <filter id="sk-pen" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2" />
        </filter>
        <filter id="sk-wash" x="-3%" y="-3%" width="106%" height="106%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="2" result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.9 0 0 0 1.4" result="ga" />
          <feComposite in="d" in2="ga" operator="in" />
        </filter>
        <linearGradient id="sk-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".13" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="sk-vignette" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <rect x="0" y="0" width={W} height={H} fill="url(#sk-fade)" />
        </mask>
        {PANES.map((x, i) => <clipPath key={x} id={`sk-pane-${i}`}><rect x={x + 4} y="54" width="29" height="74" /></clipPath>)}
      </defs>
      <Drawing />
    </svg>
  )
}

/** what changes over the drawing: a leaf now and then, and the evening light with Kappiness lit */
export function SketchLight({ narrow = false, dusk = false, onHome }) {
  return (
    <svg {...frame(narrow)} className="pointer-events-none absolute inset-0 block h-full w-full [will-change:transform]" aria-hidden="true">
      <defs>
        <linearGradient id="sk-eve" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9A263" stopOpacity="0" /><stop offset=".2" stopColor="#E9A263" stopOpacity=".36" /><stop offset=".6" stopColor="#B9787A" stopOpacity=".26" /><stop offset="1" stopColor="#3E4377" stopOpacity=".36" />
        </linearGradient>
        <radialGradient id="sk-glow"><stop offset="0" stopColor="#FFE2A0" stopOpacity=".95" /><stop offset="1" stopColor="#FFC56E" stopOpacity="0" /></radialGradient>
      </defs>
      {FALLING.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="sk-fall" style={{ visibility: 'hidden' }}>
            <path d="M0 -9 C3 -4 3 4 0 9 C-3 4 -3 -4 0 -9 Z M0 -9 L0 11" fill={DEEP[1]} fillOpacity=".5" stroke={INK} strokeWidth=".5" />
          </g>
        </g>
      ))}
      <g style={{ opacity: dusk ? 1 : 0, transition: 'opacity 1.6s ease' }}>
        <rect x="0" y="0" width={W} height={H} fill="url(#sk-eve)" style={{ mixBlendMode: 'multiply' }} />
        <circle cx={POST} cy="40" r="60" fill="url(#sk-glow)" />
        <path d={`M${POST - 12} 22 L${POST + 12} 22 L${POST + 10} 56 L${POST - 10} 56 Z`} fill="#FFE3A6" opacity=".9" />
        {PANES.map((x) => <path key={x} d={`M${x + 4} 4 L${x + 33} 4 L${x + 33} 44 L${x + 4} 44 Z M${x + 4} 54 L${x + 33} 54 L${x + 33} 128 L${x + 4} 128 Z`} fill="#FFD48A" opacity=".55" />)}
        <path d="M578 192 L620 192 L620 322 L578 322 Z" fill="#FFCF7E" opacity=".7" />
        <path d="M442 440 L442 304 Q462 278 482 304 L482 440 Z" fill="#FFC772" opacity=".45" />
        <ellipse cx="581" cy="70" rx="120" ry="80" fill="url(#sk-glow)" opacity=".35" />
        <ellipse cx="599" cy="260" rx="70" ry="90" fill="url(#sk-glow)" opacity=".3" />
      </g>
      {onHome && <path d="M430 0 L1000 0 L1000 470 L430 470 Z" fill="transparent" pointerEvents="all" className="cursor-pointer" onClick={onHome}><title>Kappiness, NADI's home: open its page</title></path>}
    </svg>
  )
}

export default memo(SketchScene)
