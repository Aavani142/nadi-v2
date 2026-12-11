import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGsap } from '../lib/gsap.js'
import ThreadHead from './thread/ThreadHead.jsx'
import { places } from '../data/places.js'

/**
 * WHERE WE WORK — Kerala as a cut-paper sheet, with NADI's places pinned down it and a dashed route
 * joining them north to south. Pick a place (on the map or in the list) and its work and photograph
 * come forward.
 *
 * Phones and tablets keep the map and the list side by side (Kerala is tall and narrow, so it sits
 * beside the names comfortably); the chosen place's story and photo run full width beneath.
 * Desktop: the map holds the left columns, the list and the story the right.
 *
 * Motion: the sheet rises, the route draws itself, the pins land one by one. Transform / stroke only.
 */

// Kerala's outline, projected from lon/lat (x = (lon − 74.7) × 98.5, y = (12.95 − lat) × 100), smoothed.
const KERALA = 'M15.8 17.0 C15.4 19.8 20.5 28.3 22.7 33.0 C24.8 37.7 26.4 41.0 28.6 45.0 C30.7 49.0 33.7 53.2 35.5 57.0 C37.3 60.8 37.8 64.3 39.4 68.0 C41.0 71.7 43.3 75.2 45.3 79.0 C47.3 82.8 48.9 87.2 51.2 91.0 C53.5 94.8 56.6 99.0 59.1 102.0 C61.6 105.0 63.2 106.2 66.0 109.0 C68.8 111.8 73.2 116.0 75.8 119.0 C78.5 122.0 79.6 123.7 81.8 127.0 C83.9 130.3 86.2 134.7 88.6 139.0 C91.1 143.3 93.7 148.0 96.5 153.0 C99.3 158.0 102.9 163.7 105.4 169.0 C107.9 174.3 109.5 179.7 111.3 185.0 C113.1 190.3 114.8 195.7 116.2 201.0 C117.7 206.3 118.5 212.0 120.2 217.0 C121.8 222.0 123.9 226.0 126.1 231.0 C128.2 236.0 130.7 241.8 133.0 247.0 C135.3 252.2 137.9 257.3 139.9 262.0 C141.8 266.7 143.3 270.7 144.8 275.0 C146.3 279.3 147.6 284.0 148.7 288.0 C149.9 292.0 150.7 294.5 151.7 299.0 C152.7 303.5 153.7 309.3 154.6 315.0 C155.6 320.7 156.8 327.7 157.6 333.0 C158.4 338.3 158.3 342.0 159.6 347.0 C160.9 352.0 163.3 357.7 165.5 363.0 C167.6 368.3 169.9 373.7 172.4 379.0 C174.8 384.3 178.1 390.5 180.3 395.0 C182.4 399.5 183.0 402.3 185.2 406.0 C187.3 409.7 190.8 413.8 193.1 417.0 C195.4 420.2 196.3 421.7 199.0 425.0 C201.6 428.3 205.9 433.5 208.8 437.0 C211.8 440.5 214.1 442.8 216.7 446.0 C219.3 449.2 222.1 453.2 224.6 456.0 C227.0 458.8 229.2 461.3 231.5 463.0 C233.8 464.7 236.4 465.2 238.4 466.0 C240.3 466.8 241.8 469.0 243.3 468.0 C244.8 467.0 247.1 463.3 247.2 460.0 C247.4 456.7 245.3 452.2 244.3 448.0 C243.3 443.8 241.5 439.2 241.3 435.0 C241.2 430.8 241.5 426.7 243.3 423.0 C245.1 419.3 251.3 416.8 252.2 413.0 C253.0 409.2 249.7 404.3 248.2 400.0 C246.7 395.7 243.3 391.2 243.3 387.0 C243.3 382.8 246.4 379.0 248.2 375.0 C250.0 371.0 252.8 367.2 254.1 363.0 C255.4 358.8 254.5 353.8 256.1 350.0 C257.7 346.2 262.3 343.5 264.0 340.0 C265.6 336.5 267.3 333.2 266.0 329.0 C264.6 324.8 258.6 319.3 256.1 315.0 C253.6 310.7 251.8 307.2 251.2 303.0 C250.5 298.8 252.7 294.7 252.2 290.0 C251.7 285.3 248.5 279.7 248.2 275.0 C247.9 270.3 252.2 265.7 250.2 262.0 C248.2 258.3 240.7 255.3 236.4 253.0 C232.1 250.7 228.2 250.7 224.6 248.0 C221.0 245.3 217.0 240.8 214.7 237.0 C212.4 233.2 210.5 229.0 210.8 225.0 C211.1 221.0 217.4 216.3 216.7 213.0 C216.0 209.7 210.5 207.7 206.8 205.0 C203.2 202.3 196.7 200.3 195.0 197.0 C193.4 193.7 198.0 189.0 197.0 185.0 C196.0 181.0 192.4 176.3 189.1 173.0 C185.8 169.7 180.9 166.8 177.3 165.0 C173.7 163.2 169.9 164.5 167.5 162.0 C165.0 159.5 162.2 153.7 162.5 150.0 C162.9 146.3 168.3 143.5 169.4 140.0 C170.6 136.5 171.4 132.3 169.4 129.0 C167.4 125.7 162.0 123.2 157.6 120.0 C153.2 116.8 146.9 113.3 142.8 110.0 C138.7 106.7 136.3 101.3 133.0 100.0 C129.7 98.7 126.4 102.5 123.1 102.0 C119.8 101.5 116.1 99.0 113.3 97.0 C110.5 95.0 109.2 92.8 106.4 90.0 C103.6 87.2 99.8 83.7 96.5 80.0 C93.2 76.3 89.6 72.2 86.7 68.0 C83.7 63.8 81.8 59.2 78.8 55.0 C75.8 50.8 72.2 46.7 69.0 43.0 C65.7 39.3 62.7 36.0 59.1 33.0 C55.5 30.0 51.4 27.3 47.3 25.0 C43.2 22.7 38.3 20.5 34.5 19.0 C30.7 17.5 27.7 16.3 24.6 16.0 C21.5 15.7 16.1 14.2 15.8 17.0Z'

// the route between the places, north to south
const ROUTE = 'M128 125 C126 200 150 255 160.6 295 C170 330 196 340 204.9 368 C214 396 208 420 221.6 442 C226 450 233 452 238.4 448'

function useWide() {
  const q = '(min-width: 640px)'
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q), on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide
}

function KeralaMap({ active, onPick, wide }) {
  return (
    // wide screens leave room either side of the state for the place names
    <svg viewBox={wide ? '-118 0 470 486' : '4 6 274 470'} className="km-map h-auto w-full overflow-visible" aria-hidden="true">
      <defs>
        <mask id="km-route-mask" maskUnits="userSpaceOnUse">
          <path className="km-draw" d={ROUTE} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </mask>
      </defs>

      <g className="km-shape">
        {/* the sheet's shadow, then the cut sheet with its paper edge */}
        <path d={KERALA} transform="translate(7 10)" fill="#1C3557" opacity="0.13" />
        <path d={KERALA} fill="#B2583A" stroke="#FFF8EF" strokeWidth="3.5" strokeLinejoin="round" />
      </g>

      <path d={ROUTE} fill="none" stroke="#FFF8EF" strokeWidth="2.2" strokeDasharray="5 6" strokeLinecap="round" mask="url(#km-route-mask)" />

      {places.map((p) => {
        const on = p.id === active
        return (
          <g key={p.id} className="km-pin cursor-pointer" onClick={() => onPick(p.id)}>
            <circle cx={p.x} cy={p.y} r="18" fill="transparent" />
            {on && <circle className="km-ring" cx={p.x} cy={p.y} r="11" fill="none" stroke="#F4B98A" strokeWidth="2" />}
            <circle cx={p.x} cy={p.y} r={on ? 8 : 5.5} fill={on ? '#1C3557' : '#FFF8EF'} stroke={on ? '#F4B98A' : '#1C3557'} strokeWidth={on ? 3 : 2.4}
              style={{ transition: 'r .45s cubic-bezier(.16,1,.3,1), fill .3s' }} />
          </g>
        )
      })}

      {wide && places.map((p) => {
        const on = p.id === active
        const right = p.side === 'right'
        return (
          <text key={p.id} className="km-label cursor-pointer" onClick={() => onPick(p.id)}
            x={right ? p.x + 15 : p.x - 15} y={p.y + (right ? 14 : 6)} textAnchor={right ? 'start' : 'end'}
            fill={on ? '#1C3557' : 'rgba(28,53,87,.62)'} stroke="#F6EFE4" strokeWidth="5" paintOrder="stroke" strokeLinejoin="round"
            style={{ font: `800 ${on ? 19 : 16}px Archivo, system-ui, sans-serif`, letterSpacing: '-0.02em', transition: 'fill .3s, font-size .3s' }}>
            {p.name}
          </text>
        )
      })}
    </svg>
  )
}

function Detail({ p }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.article key={p.id} aria-live="polite"
        initial="hide" animate="show" exit="out"
        variants={{ hide: {}, show: {}, out: { opacity: 0, transition: { duration: 0.25 } } }}
        className="grid gap-7 border-t border-fg/15 pt-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.78fr)] sm:gap-8 lg:pt-9">
        <div>
          <p className="folio text-accent">{p.where}</p>
          {/* long names (Thiruvananthapuram) step down a size so they never break mid-word */}
          <h3 className={`display mt-3 overflow-hidden text-heading leading-[0.95] ${p.name.length > 12
            ? 'text-[clamp(1.6rem,7.4vw,2.6rem)] sm:text-[clamp(1.6rem,4.6vw,2.6rem)] lg:text-[clamp(1.7rem,2.5vw,2.7rem)]'
            : 'text-[clamp(2.1rem,9vw,3.6rem)] lg:text-[clamp(2.3rem,3.6vw,3.6rem)]'}`}>
            <motion.span className="block" variants={{ hide: { y: '105%' }, show: { y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } } }}>{p.name}</motion.span>
          </h3>
          <motion.span aria-hidden="true" className="mt-4 block h-[3px] w-24 origin-left rounded-full bg-[#F2B27E]"
            variants={{ hide: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, delay: 0.15, ease: [0.76, 0, 0.24, 1] } } }} />
          <ul className="mt-6 grid gap-5">
            {p.work.map((w, i) => (
              <motion.li key={w.tag + i}
                variants={{ hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] } } }}>
                <p className="eyebrow text-heading/70">{w.tag}</p>
                <p className="mt-1.5 text-[15.5px] leading-relaxed text-fg/80">{w.text}</p>
              </motion.li>
            ))}
          </ul>
          {p.link && (
            <a href={p.link.href} target="_blank" rel="noopener noreferrer"
              className="group mt-7 inline-flex min-h-[44px] items-center gap-2 border-b border-heading/40 font-semibold text-heading hover:border-accent hover:text-accent">
              {p.link.label} <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>

        <figure>
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[4/5]" data-cursor="View">
            <motion.div className="absolute inset-0"
              variants={{ hide: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.2, delay: 0.1, ease: [0.76, 0, 0.24, 1] } } }}>
              <motion.img src={p.photo.src} srcSet={p.photo.srcSet} sizes="(min-width:1024px) 26vw, (min-width:640px) 40vw, 100vw" alt={p.photo.alt}
                loading="lazy" className="h-full w-full object-cover"
                variants={{ hide: { scale: 1.25 }, show: { scale: 1, transition: { duration: 1.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] } } }} />
            </motion.div>
          </div>
          <figcaption className="mt-2.5 text-[12.5px] text-fg/55">{p.caption}</figcaption>
        </figure>
      </motion.article>
    </AnimatePresence>
  )
}

export default function PlacesSection({ n = '03' }) {
  const ref = useRef(null)
  const wide = useWide()
  const [active, setActive] = useState('thiruvananthapuram')
  const p = places.find((x) => x.id === active)

  useGsap(ref, () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.km-map', start: 'top 80%', once: true } })
    tl.from('.km-shape', { y: 40, opacity: 0, duration: 1.3 })
      .from('.km-draw', { drawSVG: '0%', duration: 2.2, ease: 'power2.inOut' }, 0.4)
      .from('.km-pin', { scale: 0, transformOrigin: '50% 50%', duration: 0.8, stagger: 0.32 }, 0.55)
      .from('.km-label', { opacity: 0, x: -10, duration: 0.8, stagger: 0.32 }, 0.7)
    gsap.from('.km-row', { y: 20, opacity: 0, duration: 0.9, stagger: 0.07,
      scrollTrigger: { trigger: '.km-list', start: 'top 85%', once: true } })
  }, [wide])

  return (
    <section id="places" ref={ref} aria-labelledby="places-title" className="g-ivory relative overflow-hidden pb-24 pt-24 sm:pb-32 sm:pt-32 lg:pb-40 lg:pt-40">
      <div className="frame">
        <ThreadHead n={n} id="places-title" label="Where we work" layout="split" lines={['Across Kerala,', 'district by district.']}
          intro="From the hills of Wayanad to tribal classrooms in Amboori — NADI works in four districts, with its home in Thiruvananthapuram. Choose a place to see what happens there." />

        <div className="mt-14 grid grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] gap-x-5 gap-y-10 sm:mt-20 sm:gap-x-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5 lg:row-span-2">
            <div className="lg:sticky lg:top-28">
              <KeralaMap active={active} onPick={setActive} wide={wide} />
            </div>
          </div>

          <ol className="km-list self-center border-t border-fg/15 lg:col-span-6 lg:col-start-7 lg:self-start">
            {places.map((x, i) => {
              const on = x.id === active
              return (
                <li key={x.id} className="km-row border-b border-fg/15">
                  <button type="button" onClick={() => setActive(x.id)} aria-pressed={on}
                    className="group flex min-h-[52px] w-full items-center gap-3 py-3 text-left sm:gap-5 sm:py-4">
                    <span className={`font-mono text-[11px] tabular-nums transition-colors ${on ? 'text-accent' : 'text-fg/45'}`}>0{i + 1}</span>
                    <span className={`min-w-0 flex-1 break-words font-display font-bold leading-tight tracking-[-0.02em] transition-[color,transform] duration-500 ease-out text-[15px] sm:text-[1.5rem] lg:text-[1.65rem] ${on ? 'translate-x-1 text-heading' : 'text-heading/55 group-hover:translate-x-1 group-hover:text-heading'}`}>
                      {x.name}
                    </span>
                    <span aria-hidden="true" className={`hidden h-px bg-accent transition-all duration-500 sm:block ${on ? 'w-10' : 'w-0'}`} />
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="col-span-2 lg:col-span-6 lg:col-start-7">
            <Detail p={p} />
          </div>
        </div>
      </div>
    </section>
  )
}
