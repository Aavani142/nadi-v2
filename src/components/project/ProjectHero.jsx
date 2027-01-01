import { useRef } from 'react'
import { Img, PillLink } from '../ui.jsx'
import { gsap, useGsap } from '../../lib/gsap.js'
import { DISTRICTS, project } from '../../data/keralaGeo.js'

/**
 * Each project opens differently, from its own idea, and each opening stays about a screen tall.
 * Photographs only (no drawings); behind each, a quiet moving background (ProjectBackdrop.jsx):
 *
 *   kappiness          the garden path large, two rooms pinned over it; ripples behind
 *   prabodhini         an exercise book: a ruled page with a margin, a photo on it, more taped to the corner; letters behind
 *   youth-for-action   a poster: "for" set in italic gold, flyers fanned over a large photograph; halftone behind
 *   ekatva             a butterfly: a photograph at the centre, prints as its two pairs of wings; soft light behind
 *   navajeevana        a map of Wayanad drawn in fine line, Thavinhal marked, the photographs pinned on it
 *
 * All of them keep the class hooks (pj-in, pj-word, pj-print, pj-img) that Project.jsx animates.
 */

const handle = (url) => url?.match(/instagram\.com\/([^/]+)/)?.[1]
const TITLE = 'text-[clamp(2.6rem,5vw,4.4rem)]'

export function Print({ photo, rotate, className = '', sizes, caption, tape = false }) {
  return (
    <figure className={className} style={{ rotate: `${rotate}deg` }}>
      <div className="relative drop-shadow-[0_12px_16px_rgba(0,0,0,.2)]">
        {tape && <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-4 w-[46%] -translate-x-1/2 rotate-[-3deg] bg-[#F7F5EF]/75 shadow-sm" />}
        <div className="paper-edge bg-[#FBFAF6] p-[6%] pb-[7%]">
          <div className="paper-edge aspect-[4/5] overflow-hidden"><Img photo={photo} sizes={sizes} className="pj-img" /></div>
          {caption && <figcaption className="mt-2 line-clamp-2 font-serif text-[12.5px] italic leading-snug text-[#212D34]/75">{caption}</figcaption>}
        </div>
      </div>
    </figure>
  )
}

/** A large photograph with a torn paper edge, lifted off the page. */
function Sheet({ photo, className = '', aspect = 'aspect-[5/4]', sizes = '(min-width:1024px) 44vw, 90vw' }) {
  return (
    <div className={`paper-lift ${className}`}>
      <div className={`paper-edge overflow-hidden ${aspect}`}><Img photo={photo} sizes={sizes} className="pj-img" /></div>
    </div>
  )
}

/* the top row every opening shares: the project's logo */
function Top({ p, center = false }) {
  return (
    <div className={`pj-in flex items-center gap-4 ${center ? 'justify-center' : 'justify-end'}`}>
      <span className="inline-flex shrink-0 rounded-[10px] bg-white px-2 py-1 shadow-sm"><img src={p.logo} alt={`${p.name} logo`} className="h-12 w-auto sm:h-14" /></span>
    </div>
  )
}

function Title({ p, className = '' }) {
  // a short joining word ("for") is set in italic, in the project's accent
  const words = p.name.split(' ')
  return (
    <h1 id="pj-title" className={`display leading-[0.98] ${TITLE} ${className}`}>
      <span className="block overflow-hidden pb-[0.08em]">
        <span className="pj-word block">
          {words.map((w, k) => (
            <span key={k}>
              {k > 0 && ' '}
              {w.length <= 3 && words.length > 1 ? <em className="font-serif" style={{ color: p.accent }}>{w}</em> : w}
            </span>
          ))}
        </span>
      </span>
    </h1>
  )
}

const Focus = ({ p, className = '' }) => <p className={`pj-in font-serif text-[clamp(1.1rem,1.5vw,1.35rem)] italic leading-snug ${className}`} style={{ color: p.accent }}>{p.focus}</p>
const Lede = ({ p, className = '' }) => <p className={`pj-in max-w-[52ch] text-[15.5px] leading-[1.6] opacity-85 ${className}`}>{p.lede}</p>

function Ctas({ p, className = '', light = p.dark }) {
  const ig = p.instagram
  return (
    <div className={`pj-in flex flex-wrap gap-3 ${className}`}>
      {ig && <PillLink href={ig} external variant={light ? 'ivory' : 'blue'}>Follow @{handle(ig)}</PillLink>}
      <PillLink to="/donate" variant={light ? 'ghost' : 'ghost-ink'}>Support {p.name}</PillLink>
    </div>
  )
}

/* ── Kappiness: the café, in photographs ── */
function CafeTable({ p }) {
  return (
    <div className="frame">
      <Top p={p} />
      <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Title p={p} />
          <Focus p={p} className="mt-1" />
          <Lede p={p} className="mt-4" />
          <Ctas p={p} className="mt-6" />
        </div>
        {/* the café itself, in photographs: the garden path large, the reading corner and a counselling room pinned over it */}
        <div className="relative w-full pb-[8%] lg:col-span-6">
          <div className="paper-lift ml-[8%]">
            <div className="paper-edge aspect-[5/4] overflow-hidden"><Img photo={p.photos[0][0]} sizes="(min-width:1024px) 44vw, 90vw" className="pj-img" /></div>
          </div>
          {p.photos[1] && <Print tape photo={p.photos[1][0]} rotate={-4} sizes="200px" className="pj-print absolute bottom-0 left-0 w-[30%]" />}
          {p.photos[2] && <Print tape photo={p.photos[2][0]} rotate={5} sizes="180px" className="pj-print absolute -right-[2%] top-[4%] w-[22%]" />}
        </div>
      </div>
    </div>
  )
}

/* ── Prabodhini: an exercise book ── */
function ExerciseBook({ p }) {
  const lines = 'repeating-linear-gradient(to bottom, transparent 0, transparent 31px, rgba(22,75,114,.16) 31px, rgba(22,75,114,.16) 32px)'
  return (
    <div className="frame relative">
      <Top p={p} />
      <div className="relative mt-5 rotate-[-0.5deg] drop-shadow-[0_18px_24px_rgba(24,61,49,.18)]">
        <div className="paper-edge relative bg-[#FBFAF6] px-6 py-8 text-[#212D34] sm:pl-16 lg:pl-24" style={{ backgroundImage: lines, backgroundPosition: '0 10px' }}>
          {/* the margin, and the ring holes */}
          <span aria-hidden="true" className="absolute inset-y-0 left-10 hidden w-[2px] bg-[#E99A91] sm:block lg:left-16" />
          <span aria-hidden="true" className="absolute inset-y-8 left-3 hidden flex-col justify-around sm:flex lg:left-6">
            {[0, 1, 2].map((k) => <span key={k} className="h-3.5 w-3.5 rounded-full bg-[#E9D47E] shadow-inner" />)}
          </span>
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Title p={p} className="text-[#183D31]" />
              <Focus p={p} className="mt-1" />
              <Lede p={p} className="mt-3" />
              <Ctas p={p} light={false} className="mt-5" />
            </div>
            <div className="relative lg:col-span-5 lg:col-start-7">
              {p.photos[4] && <Sheet photo={p.photos[4][0]} aspect="aspect-[4/3]" className="rotate-[1.5deg]" />}
            </div>
          </div>
        </div>
      </div>
      {/* photos taped to the page's corner */}
      <div className="pointer-events-none absolute right-[3%] top-[18%] hidden gap-3 lg:flex">
        {p.photos.slice(0, 2).map(([photo], k) => (
          <Print key={k} tape photo={photo} rotate={k ? 6 : -4} sizes="110px" className={`pj-print w-[clamp(78px,6.5vw,104px)] ${k ? 'mt-5' : ''}`} />
        ))}
      </div>
    </div>
  )
}

/* ── Youth for Action: a poster ── */
function Poster({ p }) {
  return (
    <div className="frame">
      <Top p={p} />
      <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Title p={p} />
          <Focus p={p} className="mt-1" />
          <Lede p={p} className="mt-4" />
          <Ctas p={p} className="mt-6" />
        </div>
        <div className="relative pb-[10%] pt-[6%] lg:col-span-6">
          <Sheet photo={p.photos[0][0]} aspect="aspect-[16/10]" className="ml-[6%] rotate-[-1deg]" />
          {/* flyers, fanned over the photograph's foot */}
          {p.photos.slice(1, 4).map(([photo], k) => (
            <div key={k} className="absolute w-[22%]" style={{ left: `${[0, 38, 76][k]}%`, bottom: `${[0, -4, 2][k]}%`, zIndex: 2 }}>
              <Print photo={photo} rotate={[-8, 3, 9][k]} sizes="140px" className="pj-print" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Ekatva: a butterfly ── */
function Butterfly({ p }) {
  const wing = (k, side) => p.photos[k] && (
    <Print photo={p.photos[k][0]} rotate={side * (k < 2 ? 8 : -6)} sizes="110px"
      className={`pj-print ${k >= 2 ? `w-[74%] ${side < 0 ? 'ml-auto' : ''}` : 'w-full'}`} />
  )
  return (
    <div className="frame text-center">
      <Top p={p} center />
      <Title p={p} className="mt-5" />
      <Focus p={p} className="mx-auto mt-1 max-w-[44ch]" />
      <div className="mx-auto mt-3 grid max-w-[860px] grid-cols-[15%_1fr_15%] items-center gap-3 lg:grid-cols-[12%_1fr_12%] lg:gap-8">
        <div className="grid gap-3">{wing(0, -1)}{wing(2, -1)}</div>
        <div className="relative">
          {p.photos[4] && <Sheet photo={p.photos[4][0]} aspect="aspect-[16/9]" sizes="(min-width:1024px) 40vw, 60vw" />}
        </div>
        <div className="grid gap-3">{wing(1, 1)}{wing(3, 1)}</div>
      </div>
      <Lede p={p} className="mx-auto mt-3" />
      <Ctas p={p} className="mt-5 justify-center" />
    </div>
  )
}

/* ── Navajeevana: a map of Wayanad ──
   The district drawn in fine line from its real boundary, its neighbours faint around it, a graticule,
   north and a scale; Thavinhal Panchayat marked (a still mark — nothing blinks), and the two photographs
   pinned on the map, joined to it by dotted lines. */
const WYD = DISTRICTS.find((d) => d.name === 'Wayanad')
const NEAR = DISTRICTS.filter((d) => d.name !== 'Wayanad')
const [TX, TY] = project(11.79, 75.93) // Thavinhal
const VB = [80, 72, 100, 84] // the map's window onto the state drawing
function WayanadMap({ p }) {
  const ref = useRef(null)
  useGsap(ref, () => {
    const q = gsap.utils.selector(ref)
    gsap.timeline({ delay: 0.5 })
      .from(q('.wm-near, .wm-grid, .wm-note'), { autoAlpha: 0, duration: 1.2, stagger: 0.04, ease: 'sine.out' }, 0)
      .from(q('.wm-line'), { drawSVG: '0%', duration: 2.4, ease: 'power2.inOut' }, 0.1)
      .from(q('.wm-fill'), { autoAlpha: 0, duration: 1, ease: 'sine.out' }, 1.8)
      .from(q('.wm-mark'), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(2)' }, 2.2)
      .from(q('.wm-label'), { autoAlpha: 0, x: -4, duration: 0.7, ease: 'expo.out' }, 2.5)
      .from(q('.wm-link'), { autoAlpha: 0, duration: 0.9, stagger: 0.2, ease: 'sine.out' }, 2.7)
  }, [])
  const ink = '#F7F5EF'
  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[760px]" style={{ aspectRatio: `${VB[2]} / ${VB[3]}` }}>
      <svg viewBox={VB.join(' ')} className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_at_center,#000_58%,transparent_78%)]" fill="none" aria-hidden="true">
        {/* the graticule, every quarter degree */}
        <g className="wm-grid" stroke={ink} strokeOpacity=".12" strokeWidth=".12" strokeDasharray=".6 .9">
          {[12, 11.75, 11.5].map((lat) => { const y = project(lat, 75)[1]; return <line key={lat} x1={VB[0]} x2={VB[0] + VB[2]} y1={y} y2={y} /> })}
          {[75.75, 76, 76.25].map((lon) => { const x = project(12, lon)[0]; return <line key={lon} y1={VB[1]} y2={VB[1] + VB[3]} x1={x} x2={x} /> })}
        </g>
        <g className="wm-grid" fill={ink} fillOpacity=".35" fontSize="2" letterSpacing=".1">
          <text x={VB[0] + 0.6} y={project(11.75, 75)[1] - 0.6}>11°45′N</text>
          <text x={project(12, 76)[0] + 0.6} y={VB[1] + VB[3] - 0.8}>76°E</text>
        </g>
        {/* neighbours, faint */}
        <g className="wm-near" stroke={ink} strokeOpacity=".22" strokeWidth=".18" strokeLinejoin="round">
          {NEAR.map((d) => <path key={d.name} d={d.d} />)}
        </g>
        <g className="wm-note font-serif" fill={ink} fillOpacity=".4" fontSize="2.3" letterSpacing=".5" fontStyle="italic">
          <text x="92" y="98">Kannur</text>
          <text x="109" y="143">Kozhikode</text>
          <text x="140" y="148">Malappuram</text>
        </g>
        <g className="wm-note" fill={ink} fillOpacity=".38" fontSize="2.1" letterSpacing="1.2">
          <text x="117" y="78">KARNATAKA</text>
          <text x="150" y="139">TAMIL NADU</text>
        </g>
        {/* Wayanad itself */}
        <path className="wm-fill" d={WYD.d} fill={ink} fillOpacity=".06" />
        <path className="wm-line" d={WYD.d} stroke={ink} strokeOpacity=".9" strokeWidth=".32" strokeLinejoin="round" />
        <text className="wm-note" x="117" y="122" fill={ink} fillOpacity=".55" fontSize="2.6" letterSpacing="1.6">WAYANAD</text>
        {/* north and scale (0.09° of latitude ≈ 10 km) */}
        <g className="wm-note" stroke={ink} strokeOpacity=".55" strokeWidth=".2" fill={ink} fillOpacity=".55">
          <path d="M95 86 L95 79 M93.6 81 L95 78.6 L96.4 81" fill="none" />
          <text x="94" y="90" fontSize="2.2" stroke="none">N</text>
          <path d="M124 150 L133 150 M124 149.2 L124 150.8 M133 149.2 L133 150.8" fill="none" />
          <text x="135" y="150.8" fontSize="2" stroke="none">10 km</text>
        </g>
        {/* dotted lines from Thavinhal to the prints */}
        <g stroke={p.accent} strokeOpacity=".85" strokeWidth=".28" strokeDasharray=".1 1.1" strokeLinecap="round">
          <path className="wm-link" d={`M${TX + 1} ${TY - 1} C ${TX + 18} ${TY - 14}, 140 90, 155 92`} />
          <path className="wm-link" d={`M${TX - 1} ${TY + 1.5} C ${TX - 6} ${TY + 10}, 104 116, 101 123`} />
        </g>
        {/* Thavinhal, marked and named */}
        <g className="wm-mark">
          <circle cx={TX} cy={TY} r="2.4" stroke={p.accent} strokeWidth=".25" />
          <circle cx={TX} cy={TY} r="1" fill={p.accent} />
        </g>
        <text className="wm-label font-serif" x={TX + 3.6} y={TY + 0.9} fill={p.accent} fontSize="3.1" fontStyle="italic">Thavinhal Panchayat</text>
      </svg>
      {p.photos[0] && <Print photo={p.photos[0][0]} caption={p.photos[0][1]} rotate={4} sizes="(min-width:1024px) 200px, 30vw" className="pj-print absolute right-0 top-[3%] w-[25%]" />}
      {p.photos[1] && <Print photo={p.photos[1][0]} caption={p.photos[1][1]} rotate={-5} sizes="(min-width:1024px) 190px, 28vw" className="pj-print absolute bottom-[3%] left-[3%] w-[23%]" />}
    </div>
  )
}

function MapOpening({ p }) {
  return (
    <div className="frame">
      <Top p={p} />
      <div className="mt-4 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="pj-in text-[12.5px] font-bold uppercase tracking-[0.14em]" style={{ color: p.accent }}>{p.place}</p>
          <Title p={p} className="mt-2" />
          <Focus p={p} className="mt-1" />
          <Lede p={p} className="mt-4" />
          <Ctas p={p} className="mt-6" />
        </div>
        <div className="lg:col-span-7"><WayanadMap p={p} /></div>
      </div>
    </div>
  )
}

const OPENINGS = { kappiness: CafeTable, prabodhini: ExerciseBook, 'youth-for-action': Poster, ekatva: Butterfly, navajeevana: MapOpening }

export default function ProjectHero({ p }) {
  const Opening = OPENINGS[p.slug] || CafeTable
  return <Opening p={p} />
}
