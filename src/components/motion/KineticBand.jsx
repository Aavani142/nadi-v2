import { useRef } from 'react'
import { gsap, useGsap, ScrollTrigger } from '../../lib/gsap.js'

/**
 * A kinetic type band — the site's festival voice, between sections. Two rows of very large words run in
 * opposite directions (one solid, one outlined); scrolling pushes them faster and leans them into the
 * motion, then they ease back to a drift. Each row is a single GSAP tween on a transform — cheap on any
 * phone — and it only listens to scroll while the band is on screen. Reduced motion: still rows.
 *
 * tone: 'terracotta' | 'ink' | 'saffron' | 'paper' — one of the site's colour fields.
 */
const TONES = {
  terracotta: { bg: '#164B72', fg: '#FFF4E8', line: '#F2E4A6', dot: '#F2E4A6' },
  ink: { bg: '#183D31', fg: '#FFFFFF', line: '#E9D47E', dot: '#EFEBE0' },
  saffron: { bg: '#EFEBE0', fg: '#183D31', line: '#123D5E', dot: '#164B72' },
  paper: { bg: '#F7F5EF', fg: '#183D31', line: '#164B72', dot: '#164B72' },
}

function Row({ words, outline, t, className = '' }) {
  const items = [...words, ...words]
  return (
    <div className={`kb-row flex w-max items-center will-change-transform ${className}`}>
      {[0, 1].map((copy) => (
        <div key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center">
          {items.map((w, i) => (
            <span key={i} className="flex items-center">
              <span className="display whitespace-nowrap px-[0.28em] text-[clamp(3rem,13vw,9.5rem)] uppercase leading-[0.95]"
                style={outline ? { color: 'transparent', WebkitTextStroke: `1.5px ${t.line}`, fontVariationSettings: "'wdth' 70" } : { color: t.fg, fontVariationSettings: "'wdth' 70" }}>{w}</span>
              <span aria-hidden="true" className="inline-block h-[0.6em] w-[0.6em] shrink-0 rounded-full text-[clamp(1.2rem,4vw,2.6rem)]" style={{ background: t.dot }} />
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function KineticBand({ words, words2, tone = 'terracotta', label }) {
  const ref = useRef(null)
  const t = TONES[tone]
  useGsap(ref, () => {
    const rows = gsap.utils.toArray('.kb-row', ref.current)
    // each row loops by half its width (it holds two copies), in its own direction
    const loops = rows.map((r, i) => gsap.fromTo(r, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 38 + i * 6, ease: 'none', repeat: -1 }))
    const skew = rows.map((r) => gsap.quickTo(r, 'skewX', { duration: 0.6, ease: 'power3.out' }))
    let settle
    const st = ScrollTrigger.create({
      trigger: ref.current, start: 'top bottom', end: 'bottom top',
      onToggle: (self) => loops.forEach((l) => (self.isActive ? l.resume() : l.pause())),
      onUpdate: (self) => {
        const v = self.getVelocity() // px/s
        const boost = 1 + Math.min(5, Math.abs(v) / 500)
        loops.forEach((l) => gsap.to(l, { timeScale: boost, duration: 0.25, overwrite: true }))
        skew.forEach((q, i) => q(gsap.utils.clamp(-10, 10, (v / 300) * (i % 2 ? 1 : -1))))
        clearTimeout(settle)
        settle = setTimeout(() => { loops.forEach((l) => gsap.to(l, { timeScale: 1, duration: 1.2, ease: 'power2.out', overwrite: true })); skew.forEach((q) => q(0)) }, 140)
      },
    })
    return () => { clearTimeout(settle); st.kill() }
  })
  return (
    <section ref={ref} aria-label={label ?? words.join(', ')} className="relative overflow-hidden py-[clamp(28px,5vw,64px)]" style={{ background: t.bg }}>
      <Row words={words} t={t} />
      <Row words={words2 ?? words} outline t={t} className="mt-1" />
    </section>
  )
}
