/**
 * A quiet, moving background behind each project's opening: a field of small things in motion, each
 * project its own things and its own way of moving. Low strength, behind the content; CSS transforms
 * only (cheap to animate), and still under reduced motion (keyframes are motion-safe in index.css).
 *
 *   prabodhini         letters and numbers (Malayalam and English) drifting up in columns: a page coming alive
 *   kappiness          fine brown leaves falling slowly, rocking side to side as leaves do: letting go
 *   youth-for-action   paper planes taking off across the page, a dotted trail behind each
 *   ekatva             fine-line butterflies in the transgender flag's blue and white, wandering, wings opening and closing
 *   navajeevana        faint contour lines of Wayanad's hills, drifting very slowly behind the map
 */

/* a small seeded random, so every render places things the same way */
const rnd = (i, n) => { const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v) }

/* Prabodhini: columns of letters rising */
const GLYPHS = ['അ', 'A', 'ക', '1', 'ആ', 'b', 'ഇ', '2', 'C', 'മ', 'ര', 'd', '3', 'ന', 'E', 'ഉ', '5', 'g', 'ല', 'ത']
function Letters({ c }) {
  return (
    <div className="absolute inset-0 flex justify-between px-[2vw]" style={{ color: c }}>
      {Array.from({ length: 9 }, (_, i) => {
        const set = Array.from({ length: 6 }, (_, j) => GLYPHS[(i * 7 + j * 3) % GLYPHS.length])
        return (
          <div key={i} className="relative h-full w-[6vw] overflow-hidden">
            <div className="pb-rise absolute inset-x-0 top-0 flex flex-col items-center" style={{ animationDuration: `${38 + (i % 4) * 9}s`, animationDelay: `${-i * 5}s` }}>
              {[...set, ...set].map((g, j) => (
                <span key={j} className="block h-[34svh] font-serif text-[clamp(44px,5.5vw,90px)] leading-none" style={{ paddingTop: `${(i * 37 + j * 53) % 70}px` }}>{g}</span>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* Kappiness: fine leaves falling slowly, each rocking side to side on its way down */
const KLEAF = (
  <>
    <path d="M20 78 C7 61 5 31 20 3 C35 31 33 61 20 78 Z" fill="currentColor" fillOpacity=".08" />
    <path d="M20 84 L20 9 M20 62 C16 58 13 55 10 50 M20 62 C24 58 27 55 30 50 M20 46 C16 42 13 39 10 34 M20 46 C24 42 27 39 30 34 M20 30 C17 27 15 24 13 20 M20 30 C23 27 25 24 27 20" strokeWidth=".8" />
  </>
)
const FALL = Array.from({ length: 16 }, (_, i) => ({
  x: 2 + ((i * 6.3 + rnd(i, 1) * 5) % 96), s: 0.65 + rnd(i, 2) * 0.7, d: 24 + rnd(i, 3) * 14, sw: 4.2 + rnd(i, 4) * 2.4,
}))
function Leaves({ c }) {
  return (
    <div className="absolute inset-0" style={{ color: c }}>
      {FALL.map((l, k) => (
        <div key={k} className={`absolute top-0 h-full ${k % 2 ? 'max-sm:hidden' : ''}`} style={{ left: `${l.x}%` }}>
          <div className="pb-fall h-full" style={{ '--y': `${(k * 37) % 90}%`, animationDuration: `${l.d}s`, animationDelay: `${-((k * 7.7) % l.d)}s` }}>
            <span className="pb-rock block" style={{ animationDuration: `${l.sw}s`, animationDelay: `${-k * 0.9}s` }}>
              <svg viewBox="0 0 40 86" className="block h-auto overflow-visible" style={{ width: `calc(${l.s} * clamp(22px, 2.2vw, 36px))` }} fill="none" stroke="currentColor" strokeLinecap="round">{KLEAF}</svg>
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

/* Youth for Action: paper planes taking off, each with a dotted trail */
const PLANES = [[16, 1, 24], [42, 0.7, 30], [64, 1.15, 26], [84, 0.8, 34], [30, 0.6, 38], [74, 0.95, 28]]
function Planes({ c }) {
  return (
    <div className="absolute inset-0" style={{ color: c }}>
      {PLANES.map(([top, s, d], k) => (
        <span key={k} className={`pb-fly absolute left-0 block ${k >= 4 ? 'max-sm:hidden' : ''}`}
          style={{ top: `${top}%`, animationDuration: `${d}s`, animationDelay: `${-k * 7.3}s` }}>
          <span className="pb-bob block" style={{ animationDelay: `${-k * 1.1}s` }}>
            <svg viewBox="-160 -14 222 56" className="block h-auto overflow-visible" style={{ width: `calc(${s} * clamp(190px, 22vw, 380px))` }} fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
              <path d="M-156 30 C -118 8, -70 40, -4 16" strokeWidth="1.4" strokeDasharray="2 7" opacity=".8" />
              <path d="M0 0 L60 12 L22 15 Z" fill="currentColor" fillOpacity=".14" strokeWidth="1.4" />
              <path d="M22 15 L60 12 L8 25 Z" fill="currentColor" fillOpacity=".3" strokeWidth="1.4" />
              <path d="M22 15 L16 21" strokeWidth="1.1" />
            </svg>
          </span>
        </span>
      ))}
    </div>
  )
}

/* Ekatva: fine-line butterflies, wandering, wings slowly opening and closing */
const WING = (
  <>
    <path d="M0 23 C5 7 23 -1 37 4 C41 12 31 22 1 24.5 C17 25 30 32 26 44 C20 51 8 42 0 28" fill="currentColor" fillOpacity=".16" strokeWidth="1" />
    <path d="M2 21 C10 12 21 7 32 7 M2 27 C10 30 17 34 22 41" strokeWidth=".6" opacity=".7" />
  </>
)
const FLIERS = Array.from({ length: 10 }, (_, i) => ({
  x: 3 + ((i * 9.7 + rnd(i, 1) * 6) % 90), y: 6 + ((i * 23 + rnd(i, 2) * 20) % 82), s: 0.7 + rnd(i, 3) * 0.6,
  c: i % 3 === 1 ? 'rgba(255,255,255,.85)' : 'rgba(91,206,250,.85)', d: 18 + rnd(i, 4) * 12, f: 1.6 + rnd(i, 5) * 1.2, r: -25 + rnd(i, 6) * 50,
}))
function Butterflies() {
  return (
    <div className="absolute inset-0">
      {FLIERS.map((b, k) => (
        <div key={k} className={`absolute ${k % 2 ? 'max-sm:hidden' : ''}`} style={{ left: `${b.x}%`, top: `${b.y}%` }}>
          <div className="pb-flit" style={{ animationDuration: `${b.d}s`, animationDelay: `${-k * 3.1}s`, animationDirection: k % 2 ? 'alternate-reverse' : 'alternate' }}>
            <div className="relative flex [perspective:320px]" style={{ color: b.c, transform: `rotate(${b.r}deg)`, width: `calc(${b.s} * clamp(52px, 5vw, 84px))`, aspectRatio: '84 / 52' }}>
              <span className="pb-wing-l block h-full w-1/2 origin-right" style={{ animationDuration: `${b.f}s`, animationDelay: `${-k * 0.4}s` }}>
                <svg viewBox="0 0 42 52" className="block h-full w-full -scale-x-100 overflow-visible" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">{WING}</svg>
              </span>
              <span className="pb-wing-r block h-full w-1/2 origin-left" style={{ animationDuration: `${b.f}s`, animationDelay: `${-k * 0.4}s` }}>
                <svg viewBox="0 0 42 52" className="block h-full w-full overflow-visible" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">{WING}</svg>
              </span>
              <svg viewBox="0 0 10 52" className="absolute left-1/2 top-0 h-full -translate-x-1/2 overflow-visible" fill="none" stroke="rgba(22,75,114,.45)" strokeLinecap="round" style={{ width: '12%' }}>
                <path d="M5 14 L5 40" strokeWidth="2" />
                <path d="M5 14 C3 8 0 4 -3 1 M5 14 C7 8 10 4 13 1" strokeWidth=".7" />
              </svg>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

/* Navajeevana: faint contour lines of the hills, drifting very slowly behind the map */
const CONTOURS = [[1250, 120, 8, 1.3], [180, 820, 8, 4.1]].flatMap(([cx, cy, n, ph]) =>
  Array.from({ length: n }, (_, k) => {
    const R = 50 + k * 58
    let d = ''
    for (let i = 0; i <= 96; i++) {
      const t = (i / 96) * 2 * Math.PI
      const r = R * (1 + 0.12 * Math.sin(3 * t + ph + k * 0.2) + 0.06 * Math.sin(5 * t + ph * 2 - k * 0.15))
      d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(t) * 1.35).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`
    }
    return d + 'Z'
  }))
function Contours({ c }) {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="pb-drift absolute inset-[-4%] h-[108%] w-[108%]" fill="none" stroke={c} strokeLinejoin="round">
      {CONTOURS.map((d, k) => <path key={k} d={d} strokeWidth={k % 4 === 3 ? 1.1 : 0.7} />)}
    </svg>
  )
}

const KINDS = {
  prabodhini: () => <Letters c="rgba(22,75,114,.10)" />,
  kappiness: () => <Leaves c="rgba(123,74,44,.38)" />,
  'youth-for-action': () => <Planes c="rgba(233,212,126,.42)" />,
  ekatva: () => <Butterflies />,
  navajeevana: () => <Contours c="rgba(247,245,239,.09)" />,
}

export default function ProjectBackdrop({ slug }) {
  const K = KINDS[slug]
  if (!K) return null
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"><K /></div>
}
