import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGsap } from '../lib/gsap.js'
import { Img } from './ui.jsx'
import PaperSeam from './PaperSeam.jsx'

/**
 * The top of every inner page, in the same voice as the landing: warm ivory, the page's name in the
 * serif, the introduction, and a small collage of real photographs pinned beside the words as torn-paper
 * prints (never one giant image).
 *
 * Motion: words rise; each print is laid down with a little spin, then the prints drift at different
 * speeds as the page scrolls (depth). Reduced motion: still.
 */
function Print({ photo, className = '', rotate = 0, depth = 0, sizes }) {
  return (
    <figure className={`ph-print ${className}`} data-depth={depth} style={{ rotate: `${rotate}deg` }}>
      <div className="drop-shadow-[0_12px_16px_rgba(33,45,52,.2)]">
        <div className="paper-edge bg-[#FBFAF6] p-[5%]">
          <div className="paper-edge aspect-[4/5] overflow-hidden"><Img photo={photo} sizes={sizes} className="ph-img" /></div>
        </div>
      </div>
    </figure>
  )
}

export default function PageHero({ eyebrow, title, intro, photo, photos = [], next = '#F7F5EF', crumbs = [], children }) {
  const ref = useRef(null)
  const set = (photos.length ? photos : [photo]).filter(Boolean).slice(0, 3)

  useGsap(ref, () => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
    tl.from('.ph-word', { yPercent: 110, duration: 1.2, stagger: 0.08 }, 0)
      .from('.ph-fade', { y: 18, autoAlpha: 0, duration: 1, stagger: 0.07 }, 0.3)
    if (ref.current.querySelector('.ph-print')) {
      tl.from('.ph-print', { y: -40, autoAlpha: 0, rotate: '+=8', scale: 0.92, duration: 1.3, stagger: 0.14, ease: 'back.out(1.5)' }, 0.35)
        .fromTo('.ph-img', { scale: 1.25, filter: 'grayscale(1)' }, { scale: 1, filter: 'grayscale(0)', duration: 1.8, stagger: 0.14 }, 0.35)
      gsap.utils.toArray(ref.current.querySelectorAll('.ph-print')).forEach((el) => {
        gsap.to(el, { y: () => -Number(el.dataset.depth || 0), ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      })
    }
  })

  return (
    <>
      <section id="top" ref={ref} aria-labelledby="ph-title" className="g-ivory relative overflow-hidden pb-[clamp(40px,6vw,80px)] pt-[clamp(104px,14svh,150px)]">
        <div className="frame grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="ph-fade flex flex-wrap items-center gap-x-5 gap-y-2">
              {crumbs.length > 0 && (
                <nav aria-label="Breadcrumb">
                  <ol className="folio flex flex-wrap items-center gap-2 text-fg/60">
                    <li><Link to="/" className="hover:text-heading">Home</Link></li>
                    {crumbs.map((c) => <li key={c} className="flex items-center gap-2"><span aria-hidden="true">/</span><span aria-current="page" className="text-accent">{c}</span></li>)}
                  </ol>
                </nav>
              )}
              {eyebrow && <p className="folio text-fg/60">{eyebrow}</p>}
            </div>

            <h1 id="ph-title" className="display fs-hero mt-6 leading-[1] text-heading">
              <span className="block overflow-hidden pb-[0.06em]"><span className="ph-word block">{title[0]}</span></span>
              {title[1] && <span className="block overflow-hidden pb-[0.12em]"><span className="ph-word accent block text-accent">{title[1]}</span></span>}
            </h1>

            {intro && <p className="ph-fade mt-6 max-w-[40rem] text-[16.5px] leading-[1.65] text-fg/80 sm:text-[17.5px]">{intro}</p>}
            {children && <div className="ph-fade mt-7">{children}</div>}
          </div>

          {set.length > 0 && (
            <div className="relative mx-auto h-[clamp(240px,62vw,330px)] w-full max-w-[460px] lg:col-span-5 lg:h-[clamp(360px,34vw,460px)] lg:max-w-none" data-cursor="View">
              {set[0] && <Print photo={set[0]} rotate={-3.5} depth={30} sizes="(min-width:1024px) 20vw, 45vw" className="absolute left-[4%] top-[6%] w-[46%]" />}
              {set[1] && <Print photo={set[1]} rotate={4} depth={70} sizes="(min-width:1024px) 16vw, 38vw" className="absolute right-[4%] top-0 w-[40%]" />}
              {set[2] && <Print photo={set[2]} rotate={-1.5} depth={110} sizes="(min-width:1024px) 14vw, 34vw" className="absolute bottom-0 left-[38%] w-[34%]" />}
            </div>
          )}
        </div>
      </section>
      <PaperSeam to={next} seed={33} />
    </>
  )
}
