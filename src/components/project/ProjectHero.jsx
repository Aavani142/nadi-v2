import { Link } from 'react-router-dom'
import { Img, PillLink } from '../ui.jsx'
import ProjectLineArt from '../motion/ProjectLineArt.jsx'

/**
 * Each project opens differently, from its own idea, and each opening stays about a screen tall:
 *
 *   kappiness          a face in profile, the line knotted inside the head and loosening; two photos pinned ahead of it
 *   prabodhini         an exercise book: a ruled page with a margin, the drawing inked on it, photos taped to the corner
 *   youth-for-action   a poster: "for" set in italic gold, photos fanned like flyers over the paper chain of volunteers
 *   ekatva             a butterfly: everything mirrored about the centre, photos as its two pairs of wings
 *   navajeevana        a pulse: the drawing runs edge to edge like a monitor trace, with a live dot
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

/* the top row every opening shares: where you are, and the project's logo */
function Top({ p, center = false }) {
  return (
    <div className={`pj-in flex items-center gap-4 ${center ? 'justify-center' : 'justify-between'}`}>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-[13px] font-semibold opacity-70">
          <li><Link to="/" className="hover:underline">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link to="/work" className="hover:underline">Our work</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{p.name}</li>
        </ol>
      </nav>
      <span className="inline-flex shrink-0 rounded-[10px] bg-white px-2 py-1 shadow-sm"><img src={p.logo} alt={`${p.name} logo`} className="h-8 w-auto" /></span>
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

const ink = (p) => (p.dark ? '#F7F5EF' : '#212D34')

/* ── Kappiness: a mind untangling ── */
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
        {/* the drawing in plain ink, with two photos pinned in the open space ahead of the face */}
        <div className="relative h-[clamp(240px,58vw,320px)] w-full lg:col-span-6 lg:h-[clamp(300px,28vw,400px)]">
          <ProjectLineArt slug={p.slug} color={ink(p)} viewBox="110 14 520 290" className="absolute inset-0 h-full w-full" />
          {p.photos[0] && <Print tape photo={p.photos[0][0]} rotate={-5} sizes="120px" className="pj-print absolute right-[20%] top-[8%] w-[17%]" />}
          {p.photos[1] && <Print tape photo={p.photos[1][0]} rotate={6} sizes="120px" className="pj-print absolute right-[1%] top-[16%] w-[17%]" />}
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
            <div className="relative h-[clamp(190px,46vw,240px)] lg:col-span-6 lg:h-[clamp(240px,22vw,300px)]">
              <ProjectLineArt slug={p.slug} color="#183D31" paper="#FBFAF6" className="absolute inset-0 h-full w-full" />
            </div>
          </div>
        </div>
      </div>
      {/* photos taped to the page's corner */}
      <div className="pointer-events-none absolute right-[6%] top-[30%] hidden gap-3 lg:flex">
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
        <div className="relative h-[clamp(240px,60vw,300px)] lg:col-span-6 lg:h-[clamp(290px,26vw,350px)]">
          {/* flyers, fanned above the chain */}
          <div className="absolute inset-x-[12%] -top-[4%] h-[40%]">
            {p.photos.slice(0, 3).map(([photo], k) => (
              <div key={k} className="absolute w-[22%]" style={{ left: `${[8, 39, 70][k]}%`, top: `${[6, 0, 8][k]}%`, zIndex: k === 1 ? 2 : 1 }}>
                <Print photo={photo} rotate={[-8, 2, 9][k]} sizes="130px" className="pj-print" />
              </div>
            ))}
          </div>
          <ProjectLineArt slug={p.slug} color={ink(p)} className="absolute inset-x-0 bottom-0 h-[58%] w-full" />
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
        <div className="relative h-[clamp(170px,42vw,230px)] lg:h-[clamp(220px,19vw,260px)]">
          <ProjectLineArt slug={p.slug} color={ink(p)} className="absolute inset-0 h-full w-full" />
        </div>
        <div className="grid gap-3">{wing(1, 1)}{wing(3, 1)}</div>
      </div>
      <Lede p={p} className="mx-auto mt-3" />
      <Ctas p={p} className="mt-5 justify-center" />
    </div>
  )
}

/* ── Navajeevana: a pulse ── */
function Pulse({ p }) {
  return (
    <div>
      <div className="frame">
        <Top p={p} />
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="pj-in inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.14em]" style={{ color: p.accent }}>
              <span className="relative flex h-2.5 w-2.5"><span className="absolute inset-0 rounded-full motion-safe:animate-ping" style={{ background: p.accent }} /><span className="relative h-2.5 w-2.5 rounded-full" style={{ background: p.accent }} /></span>
              In the community, every day
            </p>
            <Title p={p} className="mt-2" />
            <Focus p={p} className="mt-1" />
          </div>
          <div className="lg:col-span-5">
            <Lede p={p} />
            <Ctas p={p} className="mt-5" />
          </div>
        </div>
      </div>
      {/* the trace runs edge to edge */}
      <div className="relative mt-2 h-[clamp(150px,38vw,200px)] w-full lg:h-[clamp(190px,16vw,240px)]">
        <ProjectLineArt slug={p.slug} color={ink(p)} className="absolute inset-0 h-full w-full" />
        {p.photos[0] && <Print photo={p.photos[0][0]} rotate={-5} sizes="120px" className="pj-print absolute left-[5%] top-[2%] w-[14%] lg:w-[8%]" />}
        {p.photos[1] && <Print photo={p.photos[1][0]} rotate={4} sizes="120px" className="pj-print absolute right-[5%] top-[2%] w-[14%] lg:w-[8%]" />}
      </div>
    </div>
  )
}

const OPENINGS = { kappiness: CafeTable, prabodhini: ExerciseBook, 'youth-for-action': Poster, ekatva: Butterfly, navajeevana: Pulse }

export default function ProjectHero({ p }) {
  const Opening = OPENINGS[p.slug] || CafeTable
  return <Opening p={p} />
}
