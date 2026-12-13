import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useRevealed } from '../../lib/intro.js'
import { gsap, useGsap } from '../../lib/gsap.js'
import { Img } from '../ui.jsx'
import { org, photos } from '../../data/nadi.js'

/**
 * Landing: the name, cut by a river. NADI means river, so a live waterline runs straight through a very
 * large serif "NADI". Above the water the page is ivory and the letters are UNDP blue (the blue of
 * NADI's logo); below it the page is a body of that blue, with NADI's young volunteers seen faintly
 * through it, and the letters turn ivory. The surface rolls on its own, ripples where the cursor or a
 * finger passes, and rises to fill the screen as the page is scrolled.
 *
 * Two copies of the wordmark sit in the same place: the blue one on the paper, the ivory one inside the
 * water layer, which is clipped to the shape of the water every frame.
 * Reduced motion: the water rests, still.
 */

const BLUE = '#006EB5' // UNDP blue
const DEEP = '#004A80'
const SERIF = "'Instrument Serif', 'DM Serif Display', Georgia, serif"
const SINK = 0.42 // the waterline sits this far up the letters, as a share of their height

// the wordmark's tight box, from the font's own measurements (a close guess until it has loaded)
function metrics() {
  const c = document.createElement('canvas').getContext('2d')
  c.font = `400 100px ${SERIF}`
  const m = c.measureText('NADI')
  return { l: m.actualBoundingBoxLeft, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent }
}

function Mark({ ink, m }) {
  const top = m.a + 22 // room above the letters for "Foundation"
  return (
    <svg viewBox={`${-m.l} ${-top} ${m.w} ${top + 1}`} preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <text x="0" y="0" fontSize="100" fill={ink} style={{ fontFamily: SERIF }}>NADI</text>
      <text x={m.w - m.l} y={-m.a - 6} textAnchor="end" fontSize="13" fill={ink} style={{ fontFamily: SERIF, fontStyle: 'italic' }}>Foundation</text>
    </svg>
  )
}

export default function WaterHero() {
  const ref = useRef(null)
  const slot = useRef(null)
  const water = useRef(null)
  const back = useRef(null)
  const crest = useRef(null)
  const geo = useRef(null) // where the letters are, in px from the section's corner
  const rise = useRef({ v: 0 }) // 0 = water below the screen, 1 = resting; tweened on reveal
  const [m, setM] = useState({ l: 0, w: 250, a: 70 })
  const [slotBox, setSlotBox] = useState(null)
  const show = useRevealed()

  // measure the font, then keep the geometry in step with the layout
  useLayoutEffect(() => {
    let on = true
    const read = () => on && setM(metrics())
    read()
    document.fonts?.load(`100px ${SERIF}`).then(read)
    document.fonts?.ready.then(read)
    return () => { on = false }
  }, [])
  // where the letters are, read fresh each frame (cheap) so the water and both copies always agree
  const mRef = useRef(m)
  mRef.current = m
  const lastBox = useRef('')
  const measure = () => {
    const s = ref.current?.getBoundingClientRect(), r = slot.current?.getBoundingClientRect()
    if (!s || !r || !r.width) return null
    const mm = mRef.current, top = mm.a + 22
    const k = Math.min(r.width / mm.w, r.height / (top + 1))
    const bottom = r.bottom - s.top
    const box = { left: r.left - s.left, top: r.top - s.top, width: r.width, height: r.height }
    const key = Object.values(box).map(Math.round).join()
    if (key !== lastBox.current) { lastBox.current = key; setSlotBox(box) }
    return (geo.current = { w: s.width, h: s.height, capTop: bottom - mm.a * k, bottom, k })
  }
  useLayoutEffect(() => { measure() }, [m]) // eslint-disable-line react-hooks/exhaustive-deps

  // the water, every frame while the hero is on screen
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ripple = { x: 0, amp: 0, tx: 0 }
    let lift = 0, tilt = 0, raf = 0, last = null

    const yAt = (g, x, t, y0, ph, amp) => {
      const dx = x - ripple.x
      const r = ripple.amp * Math.exp(-(dx * dx) / (g.w * g.w * 0.012)) * Math.sin(dx * 0.045 - t * 6)
      return y0 + amp * Math.sin((x / g.w) * 7 + t * 0.9 + ph) + amp * 0.5 * Math.sin((x / g.w) * 17 - t * 1.6 + ph * 2) + r
    }
    const paint = (t) => {
      const g = measure()
      if (!g) return
      const rest = g.bottom - (g.bottom - g.capTop) * SINK
      const y0 = g.h + 40 - (g.h + 40 - rest) * rise.current.v - lift * (rest + 30) + tilt
      const amp = Math.max(5, g.h * 0.008)
      let top = '', bk = ''
      const n = 90
      for (let i = 0; i <= n; i++) {
        const x = (i / n) * g.w
        top += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + yAt(g, x, t, y0, 0, amp).toFixed(1)
        bk += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + yAt(g, x, t, y0 - amp * 1.6, 2.2, amp * 1.2).toFixed(1)
      }
      const close = `L${g.w} ${g.h + 2}L0 ${g.h + 2}Z`
      if (water.current) water.current.style.clipPath = `path('${top}${close}')`
      back.current?.setAttribute('d', bk + close)
      crest.current?.setAttribute('d', top)
    }

    if (still) {
      rise.current.v = 1
      const id = setInterval(() => paint(0), 300) // follows layout changes without animating
      paint(0)
      return () => clearInterval(id)
    }

    const el = ref.current
    const at = (cx, cy) => {
      const s = el.getBoundingClientRect(), g = geo.current
      if (!g) return
      const x = cx - s.left
      if (last != null) ripple.amp = Math.min(g.h * 0.03, ripple.amp + Math.abs(x - last) * 0.12)
      last = x
      ripple.tx = x
      tilt = Math.max(-1, Math.min(1, (cy - s.top - g.bottom) / (g.bottom - g.capTop))) * 8
    }
    const onMove = (e) => at(e.clientX, e.clientY)
    const onTouch = (e) => { const p = e.touches[0]; if (p) at(p.clientX, p.clientY) }
    const onLeave = () => { last = null; tilt = 0 }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('touchmove', onTouch, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('touchend', onLeave)

    const t0 = performance.now()
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const h = el.offsetHeight || 800
      if (window.scrollY > h * 1.2) return // off screen: rest
      ripple.x += (ripple.tx - ripple.x) * 0.1
      ripple.amp *= 0.95
      lift += (Math.min(1, Math.max(0, window.scrollY / (h * 0.8))) - lift) * 0.1
      paint((now - t0) / 1000)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('touchmove', onTouch)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('touchend', onLeave)
    }
  }, [])

  // entrance: the name settles in, then the river rises through it
  useGsap(ref, () => {
    rise.current.v = 0
    gsap.set('.wh-mark', { yPercent: 14, autoAlpha: 0 })
    gsap.set('.wh-in', { y: 24, autoAlpha: 0 })
  })
  useGsap(ref, () => {
    if (!show) return
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .to('.wh-mark', { yPercent: 0, autoAlpha: 1, duration: 1.4 }, 0)
      .to(rise.current, { v: 1, duration: 2.4, ease: 'power3.inOut' }, 0.35)
      .to('.wh-in', { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.09 }, 1.3)
  }, [show])

  return (
    <section id="top" ref={ref} aria-labelledby="wh-title" className="relative isolate overflow-hidden bg-[#F7F5EF]">
      <h1 id="wh-title" className="sr-only">NADI Foundation</h1>

      {/* the water: UNDP blue, with NADI's volunteers seen through it, and the ivory copy of the name */}
      <div ref={water} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10" style={{ clipPath: 'inset(100% 0 0 0)' }}>
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${BLUE} 0%, #0A5E9E 55%, ${DEEP} 100%)` }} />
        <Img photo={photos.volunteersMural} priority sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-[.22] mix-blend-luminosity" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_80%_100%,rgba(233,154,145,.28),transparent_60%)]" />
        {slotBox && <div className="wh-mark absolute" style={slotBox}><Mark ink="#F7F5EF" m={m} /></div>}
      </div>
      {/* a paler swell just behind the surface, and the bright line of the crest */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] h-full w-full">
        <path ref={back} fill={BLUE} fillOpacity=".1" />
      </svg>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-[11] h-full w-full">
        <path ref={crest} fill="none" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="frame relative flex min-h-[100svh] flex-col pb-[clamp(24px,4svh,44px)] pt-[clamp(96px,13svh,128px)]">
        {/* above the water */}
        <div className="wh-in relative z-0 flex items-baseline justify-between gap-6">
          <p className="eyebrow text-[#C2543F]">Kerala · India</p>
          <p className="text-[clamp(14px,1.2vw,17px)] text-[#004A80]/70" style={{ fontFamily: SERIF }}><em>nadi</em> (നദി) — a river</p>
        </div>

        {/* the name: sized to the space left, sitting on the water */}
        <div ref={slot} className="relative mt-[clamp(16px,4svh,48px)] min-h-[34vw] flex-1 sm:min-h-[26vw] lg:min-h-[180px]">
          <div className="wh-mark absolute inset-0"><Mark ink={BLUE} m={m} /></div>
        </div>

        {/* in the water: the line, the intro and the way in */}
        <div className="relative z-20 mt-[clamp(28px,6svh,72px)] grid items-end gap-6 text-white md:grid-cols-12 md:gap-8">
          <p className="wh-in text-[clamp(1.9rem,3.2vw,3.1rem)] leading-[1.02] md:col-span-6 lg:col-span-5" style={{ fontFamily: SERIF }}>
            A river of change, shaped by <em className="text-[#E9D47E]">young people.</em>
          </p>
          <p className="wh-in max-w-[44ch] text-[15px] leading-[1.65] text-white/80 md:col-span-6 lg:col-span-4">{org.intro}</p>
          <div className="wh-in flex flex-wrap gap-3 md:col-span-12 lg:col-span-3 lg:justify-end">
            <Link to="/about" className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#F7F5EF] py-1.5 pl-5 pr-1.5 text-[15px] font-bold text-[#004A80] transition-colors hover:bg-[#E9D47E]">
              Who we are<span className="grid h-9 w-9 place-items-center rounded-full bg-[#006EB5] text-white transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight size={16} /></span>
            </Link>
            <Link to="/donate" className="inline-flex min-h-[48px] items-center rounded-full border border-white/45 px-5 text-[15px] font-bold transition-colors hover:bg-white hover:text-[#004A80]">Support NADI</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
