import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap.js'
import { GRAIN } from './RiverScene.jsx'
import { useTear } from './Opening.jsx'

/**
 * The opening. On a sheet of ivory paper NADI's mark gathers in its own blues: the two waves slide
 * in and the sun rises between them, the name set beneath, while a thin line along the foot of the
 * page measures the load. Then the sheet tears along a rough edge and the two halves pull apart,
 * opening onto the landing (NadiHero carries on: the near bank rises in, the name surfaces, the
 * lights come on).
 *
 * Smoothness: the page is never re-laid-out while this plays (scrolling is held by cancelling the
 * scroll inputs, not by hiding the scrollbar, so nothing jumps sideways when it ends); the halves only
 * move by transform; and the mark doesn't start until the page is drawing smoothly, so the scene's
 * first paint underneath never stalls it.
 *
 * onReveal: the sheet is tearing — start the landing. onDone: the opening has gone.
 */
const PAPER = '#F7F5EF'

export default function Dawn({ portrait, onReveal, onDone }) {
  const ref = useRef(null)
  const tear = useTear()

  useLayoutEffect(() => {
    const root = ref.current
    const q = gsap.utils.selector(root)

    // hold the page still without touching its layout
    window.scrollTo(0, 0)
    const stop = (e) => e.preventDefault()
    const keys = (e) => { if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) e.preventDefault() }
    window.addEventListener('wheel', stop, { passive: false })
    window.addEventListener('touchmove', stop, { passive: false })
    window.addEventListener('keydown', keys)
    const release = () => {
      window.removeEventListener('wheel', stop); window.removeEventListener('touchmove', stop); window.removeEventListener('keydown', keys)
    }

    const tl = gsap.timeline({ paused: true, onComplete: () => { release(); onDone?.() } })
    tl.to(q('.dw-line'), { scaleX: 1, duration: 2.0, ease: 'power2.inOut' }, 0)
      // the mark gathers: waves slide in, the sun rises between them
      .fromTo(q('.dw-w2'), { x: 70, opacity: 0 }, { x: 0, opacity: 1, duration: 1.4, ease: 'expo.out' }, 0.15)
      .fromTo(q('.dw-w1'), { x: -70, opacity: 0 }, { x: 0, opacity: 1, duration: 1.4, ease: 'expo.out' }, 0.27)
      .fromTo(q('.dw-sun'), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.6, ease: 'expo.out' }, 0.5)
      .fromTo(q('.dw-word'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, 0.9)
      .to(q('.dw-line'), { opacity: 0, duration: 0.3 }, 2.0)
      // the sheet tears: a small give first, then the halves pull apart
      .addLabel('tear', 2.3)
      .to(q('.dw-top'), { y: -6, rotate: -0.4, duration: 0.25, ease: 'power2.out' }, 'tear')
      .to(q('.dw-bot'), { y: 6, rotate: 0.4, duration: 0.25, ease: 'power2.out' }, 'tear')
      .call(() => onReveal?.(), null, 'tear+=0.1')
      .to(q('.dw-top'), { yPercent: -112, rotate: -2, duration: 1.4, ease: 'expo.inOut' }, 'tear+=0.2')
      .to(q('.dw-bot'), { yPercent: 112, rotate: 1.5, duration: 1.4, ease: 'expo.inOut' }, 'tear+=0.2')

    let started = false
    const go = () => { if (!started) { started = true; tl.play() } }
    // start only once the page is drawing smoothly: the scene under this sheet is painted for the
    // first time while the sheet is still plain, so that first paint never stalls the mark mid-move
    // (and the mark's artwork has loaded, so it draws whole)
    let raf = 0
    const smooth = new Promise((res) => {
      const t0 = performance.now(); let last = t0, ok = 0
      const f = (n) => { ok = n - last < 34 ? ok + 1 : 0; last = n; if (ok >= 5 || n - t0 > 3500) res(); else raf = requestAnimationFrame(f) }
      raf = requestAnimationFrame(f)
    })
    const imgs = q('img')
    const loaded = Promise.race([
      Promise.all(imgs.map((im) => (im.complete ? Promise.resolve() : new Promise((r) => { im.onload = r; im.onerror = r })))),
      new Promise((r) => setTimeout(r, 2000)),
    ])
    Promise.all([smooth, loaded]).then(go)
    // tap / click / key: straight to the tear
    const skip = () => { cancelAnimationFrame(raf); go(); if (tl.time() < tl.labels.tear - 0.4) tl.seek(tl.labels.tear - 0.4) }
    root.addEventListener('pointerdown', skip)
    window.addEventListener('keydown', skip)
    return () => {
      cancelAnimationFrame(raf); tl.kill(); release()
      root.removeEventListener('pointerdown', skip); window.removeEventListener('keydown', skip)
    }
  }, [onReveal, onDone])

  const mark = 'absolute inset-0 h-full w-full object-contain'
  const sheet = (clip) => (
    <div className="absolute inset-0" style={{ background: PAPER, clipPath: clip }}>
      <div className="absolute inset-0 opacity-[.3] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
    </div>
  )
  return (
    <div ref={ref} className="fixed inset-0 z-[90] cursor-pointer" aria-hidden="true">
      {/* bottom half (under), then top half; each casts a soft shadow along the tear */}
      <div className="dw-bot absolute inset-0 isolate will-change-transform [filter:drop-shadow(0_-6px_14px_rgba(0,0,0,.18))]">
        {sheet(tear.bottom)}
        {/* the load, measured along the foot of the page */}
        <span className="dw-line absolute bottom-[5svh] left-[5vw] right-[5vw] block h-px origin-left scale-x-0 bg-[#006EB5]/45" />
      </div>
      <div className="dw-top absolute inset-0 isolate will-change-transform [filter:drop-shadow(0_8px_16px_rgba(0,0,0,.2))]">
        {sheet(tear.top)}
        {/* NADI's mark, in its own blues: sun over two waves, and the name beneath; it leaves with the top half */}
        <div className={`absolute inset-x-0 flex flex-col items-center ${portrait ? 'top-[28svh]' : 'top-[27svh]'}`}>
          <div className="relative aspect-[321/225] w-[min(38vw,220px)]">
            <img src="/assets/logos/nadi-mark-wave2.png" alt="" className={`dw-w2 ${mark}`} style={{ opacity: 0 }} />
            <img src="/assets/logos/nadi-mark-wave1.png" alt="" className={`dw-w1 ${mark}`} style={{ opacity: 0 }} />
            <img src="/assets/logos/nadi-mark-sun.png" alt="" className={`dw-sun ${mark}`} style={{ opacity: 0 }} />
          </div>
          <p className="dw-word mt-7 pl-[0.42em] font-sans text-[11px] font-semibold uppercase tracking-[0.42em] text-[#164B72] sm:text-[13px]" style={{ opacity: 0 }}>NADI Foundation</p>
        </div>
      </div>
    </div>
  )
}
