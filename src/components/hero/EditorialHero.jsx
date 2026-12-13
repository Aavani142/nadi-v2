import { useRef } from 'react'
import { org, photos } from '../../data/nadi.js'
import { useRevealed } from '../../lib/intro.js'
import { gsap, useGsap } from '../../lib/gsap.js'
import { Img, PillLink } from '../ui.jsx'
import KeralaScene from './KeralaScene.jsx'

/**
 * Landing: NADI's line set as an editorial headline on warm ivory, over a drawn Kerala backwater —
 * the river (nadi) itself. Two real photographs of NADI's work are pinned beside the words as torn
 * paper cut-outs, so the illustration never stands in for the people.
 *
 * Layout is plain flow: words, then (phones) the two photographs, then the scene. On wide screens the
 * photographs sit in the margins beside the words and never cover them.
 * Motion: one entrance — the words rise, the scene's layers lift into place far to near, the photographs
 * are laid down. The palms move very slightly. Reduced motion: still.
 */

function Torn({ photo, className = '', rotate = 0, sizes }) {
  return (
    <figure className={`eh-photo ${className}`} style={{ rotate: `${rotate}deg` }}>
      <div className="drop-shadow-[0_14px_18px_rgba(33,45,52,.22)]">
        <div className="paper-edge bg-[#FBFAF6] p-[6%]">
          <div className="paper-edge aspect-[4/5] overflow-hidden"><Img photo={photo} sizes={sizes} /></div>
        </div>
      </div>
    </figure>
  )
}

export default function EditorialHero() {
  const ref = useRef(null)
  const show = useRevealed()

  useGsap(ref, () => {
    gsap.set('.eh-in', { y: 28, autoAlpha: 0 })
    gsap.set('.hs-l', { yPercent: 6, autoAlpha: 0 })
    gsap.set('.eh-photo', { y: -30, autoAlpha: 0 })
  })
  useGsap(ref, () => {
    if (!show) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.to('.eh-in', { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.1 }, 0)
      .to('.hs-l', { yPercent: 0, autoAlpha: 1, duration: 1.6, stagger: 0.12, ease: 'power3.out' }, 0.25)
      .to('.eh-photo', { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.15, ease: 'back.out(1.4)' }, 0.7)
    // depth: the drawn layers drift apart as the page scrolls away
    gsap.utils.toArray('.hs-l').forEach((g) => {
      gsap.to(g, { y: () => -Number(g.dataset.depth || 0) * 1.4, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
    })
  }, [show])

  return (
    <section id="top" ref={ref} aria-labelledby="eh-title" className="g-ivory relative overflow-hidden">
      <div className="frame relative pt-[clamp(108px,15svh,150px)] text-center">
        <p className="eh-in eyebrow text-accent">NADI Foundation · Kerala</p>
        <h1 id="eh-title" className="eh-in display fs-hero mx-auto mt-4 max-w-[14ch] leading-[1.02] text-heading">A river of change, shaped by young people.</h1>
        <p className="eh-in mx-auto mt-5 max-w-[46ch] text-[16.5px] leading-[1.6] text-fg/80 sm:text-[17.5px]">{org.intro}</p>
        <div className="eh-in mt-7 flex flex-wrap justify-center gap-3">
          <PillLink to="/work" variant="blue">See our work</PillLink>
          <PillLink to="/donate" variant="ghost-ink">Support NADI</PillLink>
        </div>

        {/* wide screens: the photographs in the margins beside the words */}
        <Torn photo={photos.girlChildVolunteers} rotate={-4} sizes="16vw" className="absolute left-[2%] top-[22%] hidden w-[clamp(150px,14vw,230px)] xl:block" />
        <Torn photo={photos.prabodhiniGroup} rotate={3.5} sizes="16vw" className="absolute right-[2.5%] top-[34%] hidden w-[clamp(140px,13vw,215px)] xl:block" />
        {/* phones and tablets: the same two, side by side under the words */}
        <div className="mt-9 flex justify-center gap-4 xl:hidden">
          <Torn photo={photos.girlChildVolunteers} rotate={-3} sizes="40vw" className="w-[min(40vw,200px)]" />
          <Torn photo={photos.prabodhiniGroup} rotate={3} sizes="40vw" className="mt-6 w-[min(40vw,200px)]" />
        </div>
      </div>

      <KeralaScene className="mt-6 block h-[clamp(240px,34vw,470px)] w-full" />
    </section>
  )
}
