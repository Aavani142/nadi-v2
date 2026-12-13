import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useRevealed, prefersReducedMotion, useMedia } from '../lib/intro.js'
import { gsap, useGsap } from '../lib/gsap.js'
import { QuietDefs, Sky, Hills, Land, River, Near, Portrait } from './hero/QuietScene.jsx'

/**
 * Landing: the river (nadi) running through layered land at dusk, drawn as quiet abstract shapes in
 * UNDP blues (hero/QuietScene.jsx), and the name, set huge and heavy across the sky.
 *
 * Motion: the layers rise into place far-to-near and the name surfaces from behind the hills; ripples
 * slide downstream. Pointer and scroll move each layer at its own depth. Loops pause off-screen.
 * Reduced motion: the finished scene, still.
 */

const WORDS = ['Nadi', 'Foundation']
const DEPTH = [6, 10, 16, 20, 30] // pointer travel (px) per layer, far → near

/** A line about NADI written lightly on the land — no call to action, just who they are. */
function LandWords({ className = '' }) {
  return (
    <p className={`pointer-events-none absolute whitespace-nowrap ${className}`}>
      <span className="block font-display text-[clamp(13px,1.45vw,22px)] font-bold uppercase leading-tight tracking-[0.02em] text-white">A river of change, shaped by young people</span>
      <span className="mt-1.5 block font-display text-[clamp(11px,0.85vw,13px)] font-semibold text-white/60">Thiruvananthapuram · Kerala<span className="max-xl:hidden"> · since 2022</span></span>
    </p>
  )
}

export default function NadiHero() {
  const show = useRevealed()
  const ref = useRef(null)
  const title = useRef(null)
  const [off, setOff] = useState(false)
  // phones and upright tablets get their own framing of the scene
  const portrait = useMedia('(max-aspect-ratio: 9/10)', false)
  const portraitRef = useRef(portrait)
  portraitRef.current = portrait

  // NADI and FOUNDATION set to one width — a justified lockup, sized to the title box and capped by height
  useLayoutEffect(() => {
    const box = title.current
    const fit = () => {
      if (!box.offsetWidth) return
      // the one big word fills the width of the frame, capped by the height of the sky
      const ln = box.querySelector('.nh-big')
      ln.style.fontSize = '100px'
      const wn = ln.offsetWidth, H = ref.current.offsetHeight
      const sn = Math.min((100 * box.clientWidth) / wn, H * 0.6)
      ln.style.fontSize = `${sn}px`
      // the words on the land: landscape — the left bank (scene y 676 in the 1600×900 layer, slice-anchored bottom)
      const layer = ref.current.querySelector('.nh-l4'), land = ref.current.querySelector('.nh-land')
      if (layer && land && !portraitRef.current) {
        const Lw = layer.offsetWidth, Lh = layer.offsetHeight, k = Math.max(Lw / 1600, Lh / 900)
        land.style.top = `${Lh - 900 * k + 676 * k}px`
      }
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOff(!e.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  // starting state, before the intro hands over
  useGsap(ref, () => {
    gsap.set('.nh-l0', { opacity: 0, scale: 1.08 })
    gsap.set(['.nh-l1', '.nh-l2', '.nh-l3', '.nh-l4'], { yPercent: (i) => 10 + i * 5 })
    // the lines mask their words only while they rise — afterwards the letters and their shadow show whole
    gsap.set('.nh-line', { overflow: 'hidden' })
    gsap.set('.nh-word', { yPercent: 105 })
  })

  useGsap(ref, () => {
    if (!show) return
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .to('.nh-l0', { opacity: 1, scale: 1, duration: 1.8 }, 0)
      .to(['.nh-l1', '.nh-l2', '.nh-l3', '.nh-l4'], { yPercent: 0, duration: 1.9, stagger: 0.14 }, 0.15)
      .to('.nh-word', { yPercent: 0, duration: 1.4, stagger: 0.14 }, 0.6)
      .set('.nh-line', { overflow: 'visible' }, 1.95)

    // scroll away: the far world sinks slower than the near — and the name lifts out
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      .fromTo('.nh-s0', { yPercent: 0 }, { yPercent: 22, ease: 'none' }, 0)
      .fromTo('.nh-s1', { yPercent: 0 }, { yPercent: 16, ease: 'none' }, 0)
      .fromTo('.nh-s2', { yPercent: 0 }, { yPercent: 11, ease: 'none' }, 0)
      .fromTo('.nh-s3', { yPercent: 0 }, { yPercent: 6, ease: 'none' }, 0)
      .to('.nh-title', { yPercent: -40, opacity: 0.15, ease: 'none' }, 0)

    if (window.matchMedia('(pointer: fine)').matches) {
      const qs = ['.nh-l0', '.nh-l1', '.nh-l2', '.nh-l3', '.nh-l4'].map((c) => gsap.quickTo(c, 'x', { duration: 1.4, ease: 'power3.out' }))
      const tx = gsap.quickTo('.nh-title-in', 'x', { duration: 1.2, ease: 'power3.out' })
      const ty = gsap.quickTo('.nh-title-in', 'y', { duration: 1.2, ease: 'power3.out' })
      const move = (e) => {
        const dx = e.clientX / window.innerWidth - 0.5, dy = e.clientY / window.innerHeight - 0.5
        qs.forEach((q, i) => q(-dx * DEPTH[i] * 2))
        tx(dx * 14); ty(dy * 10)
      }
      window.addEventListener('pointermove', move, { passive: true })
      return () => window.removeEventListener('pointermove', move)
    }
  }, [show])

  // layers are oversized so parallax never shows an edge; ground stays on the bottom
  // phones have no pointer parallax, so their layers span the screen exactly and everyone stays in frame
  const L = `absolute ${portrait ? 'inset-x-0' : '-left-12 -right-12'} -top-32 bottom-0 will-change-transform`
  // phones: a scene of their own (hero/PhoneScene.jsx), in the same animated layers

  return (
    <section id="top" ref={ref} aria-label="NADI Foundation"
      className={`nh relative h-[100svh] ${portrait ? 'min-h-[560px]' : 'min-h-[420px]'} overflow-hidden bg-[#164B72] ${off ? 'is-off' : ''}`}>
      <QuietDefs />
      <Portrait.Provider value={portrait}>
      <div className="nh-s0 absolute inset-0"><div className={`nh-l0 ${L}`}><Sky /></div></div>
      <div className="nh-s1 absolute inset-0"><div className={`nh-l1 ${L}`}><Hills /></div></div>
      <div className="nh-s2 absolute inset-0"><div className={`nh-l2 ${L}`}>
        <Land />
        {!portrait && <LandWords className="nh-land left-[calc(5vw+48px)]" />}
      </div></div>

      {/* the name, huge and heavy across the sky; Foundation set small beneath */}
      <div className={`nh-title absolute inset-x-0 top-[13svh] px-[4vw] sm:top-[10svh] ${portrait ? 'z-[3]' : ''}`}>
        <div ref={title} className="nh-title-in w-full">
          {/* the heading shrinks to the word, so Foundation ends exactly where Nadi does */}
          <h1 className="inline-block">
            <span className="sr-only">NADI Foundation</span>
            <span aria-hidden="true" className="nh-line block">
              <span className="nh-word nh-big inline-block whitespace-nowrap">{WORDS[0]}</span>
            </span>
            <span aria-hidden="true" className="nh-line nh-subline flex items-center justify-end gap-4 pr-[0.5vw]">
              <span className="nh-word nh-sub flex items-center gap-4"><span className="h-[3px] w-10 bg-[#E9D47E] sm:w-16" />{WORDS[1]}</span>
            </span>
          </h1>
          {/* phones: the words sit under the name, in the open sky */}
          {portrait && <LandWords className="nh-word !static mt-[6svh] !whitespace-normal" />}
        </div>
      </div>

      <div className="nh-s3 absolute inset-0"><div className={`nh-l3 ${L}`}><River /></div></div>
      <div className={`nh-l4 z-[2] ${L}`}><Near /></div>
      </Portrait.Provider>
    </section>
  )
}
