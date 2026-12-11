import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGsap } from '../lib/gsap.js'
import PaperSeam from './PaperSeam.jsx'

/**
 * The top of every inner page — editorial, not a second landing. A deep ink ground, the page's name set
 * very large (the second line in the serif voice), the introduction, and a wide documentary photograph
 * that opens like a curtain and drifts slowly as the page scrolls. The landing keeps its river scene;
 * inner pages get straight to the point.
 *
 * Motion: words rise from their lines, the photograph's curtain wipes open as the image settles from a
 * zoom, then the image parallaxes inside its frame. Transform / clip-path only.
 */
export default function PageHero({ eyebrow, title, intro, photo, next = 'rgb(246 239 228)', crumbs = [], children }) {
  const ref = useRef(null)

  useGsap(ref, () => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
    tl.from('.ph-word', { yPercent: 112, duration: 1.3, stagger: 0.09 }, 0)
      .from('.ph-fade', { y: 18, opacity: 0, duration: 1, stagger: 0.07 }, 0.35)
      .from('.ph-rule', { scaleX: 0, duration: 1.4, ease: 'expo.inOut' }, 0.2)
    if (ref.current.querySelector('.ph-photo')) {
      tl.fromTo('.ph-photo', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' }, 0.4)
        .fromTo('.ph-photo img', { scale: 1.35 }, { scale: 1.12, duration: 2.4 }, 0.4)
      // the picture drifts inside its frame as the page moves on
      gsap.fromTo('.ph-photo img', { yPercent: -6 }, { yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: '.ph-photo', start: 'top bottom', end: 'bottom top', scrub: true } })
    }
  })

  return (
    <>
      <section id="top" ref={ref} aria-labelledby="ph-title" className="g-ink relative overflow-hidden pb-[clamp(56px,8vw,110px)] pt-[clamp(112px,16svh,170px)]">
        <div className="frame">
          <div className="ph-fade flex flex-wrap items-center justify-between gap-4">
            {crumbs.length > 0 && (
              <nav aria-label="Breadcrumb">
                <ol className="folio flex flex-wrap items-center gap-2 text-[#FFF8EF]/60">
                  <li><Link to="/" className="hover:text-white">Home</Link></li>
                  {crumbs.map((c) => <li key={c} className="flex items-center gap-2"><span aria-hidden="true">/</span><span aria-current="page" className="text-[#F4B98A]">{c}</span></li>)}
                </ol>
              </nav>
            )}
            {eyebrow && <p className="folio text-[#FFF8EF]/60">{eyebrow}</p>}
          </div>
          <div className="ph-rule mt-5 h-px origin-left bg-[#FFF8EF]/20" />

          <h1 id="ph-title" className="display mt-8 text-[clamp(3.4rem,16vw,11rem)] leading-[0.86] text-[#FFF8EF] sm:mt-12 lg:text-[clamp(5rem,10.5vw,11rem)]" style={{ fontVariationSettings: "'wdth' 74" }}>
            <span className="block overflow-hidden pb-[0.04em]"><span className="ph-word block">{title[0]}</span></span>
            {title[1] && <span className="block overflow-hidden pb-[0.12em]"><span className="ph-word accent block text-[#F4B98A]" style={{ fontVariationSettings: 'normal' }}>{title[1]}</span></span>}
          </h1>

          <div className="mt-8 grid gap-8 sm:mt-12 lg:grid-cols-12 lg:items-end">
            {intro && <p className="ph-fade max-w-[36rem] text-[16.5px] leading-relaxed text-[#FFF8EF]/80 sm:text-[18px] lg:col-span-6 lg:col-start-7">{intro}</p>}
            {children && <div className="ph-fade lg:col-span-6 lg:col-start-7">{children}</div>}
          </div>

          {photo && (
            <div className="ph-photo relative mt-12 aspect-[4/3] overflow-hidden sm:mt-16 sm:aspect-[16/8] lg:aspect-[21/8]" data-cursor="View">
              <img src={photo.src} srcSet={photo.srcSet} sizes="100vw" alt={photo.alt} className="absolute inset-0 h-full w-full object-cover will-change-transform" />
            </div>
          )}
        </div>
      </section>
      <PaperSeam to={next} seed={33} />
    </>
  )
}
