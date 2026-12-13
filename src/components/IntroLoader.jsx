import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { criticalImages, logos } from '../data/nadi.js'
import { heroPreload } from './VideoHero.jsx'
import { gsap, reducedMotion } from '../lib/gsap.js'
import LogoMotion from './LogoMotion.jsx'
import { ridge } from './PaperSeam.jsx'

/*  Opening loader — in the site's own world: the landing's dusk-to-sunset sky, three cut-paper hills
    along the bottom (the landing's ridges), and NADI's sun rising behind them as the page loads. The
    logo assembles itself in the middle over a large running count, a fine progress line and the
    vision in the site's mono type. When ready, the hills sink and the whole sheet lifts away like a
    curtain onto the landing — whose sky it matches.
    Real loading: logo layers + first hero images + fonts. Never shorter than MIN_TIME, never longer
    than MAX_TIME; failed assets count as done. Transform / clip-path only. */
const MIN_TIME = 1.4
const MAX_TIME = 3
// back → front: landing ridge colours
const HILLS = [['#7480A0', 21, 6, 48], ['#5E6C8E', 5, 30, 72], ['#4E6B5A', 13, 56, 96]]

function useRealProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    let alive = true, done = 0
    const jobs = [...criticalImages.map((src) => ({ src })), logos.wave1, logos.wave2, logos.sun, logos.wordmarkOnDark].map((j) => (typeof j === 'string' ? { src: j } : j)).concat(heroPreload)
    const total = jobs.length + 1
    const tick = () => { done += 1; if (alive) setP(Math.min(done / total, 1)) }
    jobs.forEach(({ src, srcSet, sizes }) => {
      const i = new Image()
      i.onload = i.onerror = tick
      if (srcSet) { i.sizes = sizes; i.srcset = srcSet }
      i.src = src
    })
    ;(document.fonts?.ready ?? Promise.resolve()).then(tick, tick)
    return () => { alive = false }
  }, [])
  return p
}

export default function IntroLoader({ onReveal, onDone }) {
  const root = useRef(null)
  const barRef = useRef(null)
  const countRef = useRef(null)
  const sunRef = useRef(null)
  const progress = useRealProgress()
  const prog = useRef(0)
  prog.current = progress
  const finished = useRef({ reveal: false, done: false })
  const reveal = () => { if (!finished.current.reveal) { finished.current.reveal = true; onReveal() } }
  const done = () => { reveal(); if (!finished.current.done) { finished.current.done = true; onDone() } }

  useLayoutEffect(() => {
    const reduce = reducedMotion()
    let leaving = false
    const ctx = gsap.context(() => {
      const start = performance.now()
      const shown = { v: 0 }
      if (!reduce) {
        gsap.from('.ld-hill', { yPercent: 100, duration: 1.6, stagger: 0.12, ease: 'expo.out' })
        gsap.from('.ld-count', { yPercent: 100, duration: 1.1, ease: 'expo.out', delay: 0.5 })
        gsap.from('.ld-bar', { scaleX: 0, opacity: 0, duration: 0.8, ease: 'expo.out', delay: 0.9 })
        gsap.from('.ld-tag', { opacity: 0, y: 8, letterSpacing: '0.6em', duration: 1.4, ease: 'expo.out', delay: 1.1 })
      }
      const leave = () => {
        if (leaving) return
        leaving = true
        gsap.ticker.remove(tick)
        if (reduce) { gsap.to(root.current, { opacity: 0, duration: 0.4, onStart: reveal, onComplete: done }); return }
        gsap.timeline({ onComplete: done })
          .to('.ld-center', { yPercent: -12, opacity: 0, duration: 0.6, ease: 'power2.in' })
          .to('.ld-hill', { yPercent: 100, duration: 0.8, stagger: -0.07, ease: 'expo.in' }, 0)
          .add(reveal, 0.5)
          // the sheet lifts away like a curtain onto the landing
          .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, 0.45)
      }
      function tick() {
        const t = (performance.now() - start) / 1000
        const goal = t > MAX_TIME ? 1 : Math.min(prog.current, t / (reduce ? 0.3 : MIN_TIME))
        shown.v += (goal - shown.v) * 0.1
        if (goal - shown.v < 0.004) shown.v = goal
        if (barRef.current) barRef.current.style.transform = `scaleX(${shown.v})`
        if (countRef.current) countRef.current.textContent = String(Math.round(shown.v * 100)).padStart(2, '0')
        if (sunRef.current) sunRef.current.style.transform = `translate(-50%, ${22 + (1 - shown.v) * 50}%)`
        if (shown.v >= 1 && (t > MIN_TIME + 0.2 || reduce)) leave()
      }
      gsap.ticker.add(tick)
    }, root)
    const safety = setTimeout(done, (MAX_TIME + 4) * 1000) // frames pause in background tabs
    return () => { clearTimeout(safety); ctx.revert() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={root} role="status" aria-live="polite" className="fixed inset-0 z-[100] overflow-hidden"
      style={{ background: 'linear-gradient(180deg,#183D31 0%,#2E4470 38%,#4F5F86 60%,#A8D8D0 84%,#EFEBE0 100%)', clipPath: 'inset(0% 0% 0% 0%)' }}>
      <span className="sr-only">Loading NADI Foundation</span>

      {/* NADI's sun, rising behind the hills as the page loads */}
      <div ref={sunRef} aria-hidden="true" className="absolute bottom-[clamp(40px,9vw,120px)] left-1/2 aspect-square w-[min(58vw,360px)] rounded-full"
        style={{ transform: "translate(-50%, 72%)", background: 'radial-gradient(circle at 42% 38%, #FFE2A8 0%, #F7B36A 58%, #EE9A55 100%)', boxShadow: '0 0 140px 50px rgba(247,179,106,.3)' }} />

      {/* the landing's hills, cut from paper */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[clamp(130px,24vw,280px)]">
        {HILLS.map(([c, seed, lo, hi]) => (
          <svg key={seed} viewBox="0 0 1600 110" preserveAspectRatio="none" className="ld-hill absolute inset-0 h-full w-full" style={{ filter: 'drop-shadow(0 -3px 6px rgba(20,16,10,.22))' }}>
            <path d={ridge(seed, lo, hi).d} fill={c} />
          </svg>
        ))}
      </div>

      <div className="ld-center relative flex h-full flex-col items-center justify-center px-6 pb-[18vh]">
        <LogoMotion variant="dark" idle={false} delay={0.25} className="w-[min(70vw,360px)]" />
        <div className="mt-10 flex w-[min(70vw,360px)] items-end justify-between gap-6">
          <span className="block overflow-hidden"><span ref={countRef} className="ld-count display block text-[clamp(2.6rem,9vw,4rem)] leading-none tabular-nums text-[#FFFFFF]">00</span></span>
          <span className="folio pb-1 text-[#F2E4A6]">Loading</span>
        </div>
        <div className="ld-bar mt-3 h-px w-[min(70vw,360px)] overflow-hidden bg-[#F7F5EF]/20">
          <div ref={barRef} className="h-full origin-left bg-[#F2E4A6]" style={{ transform: 'scaleX(0)' }} />
        </div>
        <p className="ld-tag folio mt-6 text-center text-[#FFFFFF]/75">Equity · Equality · Innovation</p>
      </div>
    </div>
  )
}
