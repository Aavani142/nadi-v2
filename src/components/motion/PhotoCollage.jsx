import { useRef } from 'react'
import { gsap, useGsap } from '../../lib/gsap.js'
import { Img } from '../ui.jsx'

/**
 * A small-print collage: five or six real photographs pinned as torn-paper prints in a loose, staggered
 * grid, each with a plain caption. Kept deliberately small (no print wider than ~300px) so a page can
 * carry many images without any one of them taking over the screen.
 *
 * Motion, once, as the band comes into view: each print "develops" — the paper drops in and settles
 * its tilt, the photograph wipes open from the top and moves from grey to colour. While scrolling the
 * prints drift at different depths. Hover straightens and lifts a print. Reduced motion: still.
 *
 * items: [{ photo, caption }]
 */
const TILT = [-3, 2.5, -1.5, 3.5, -2.5, 1.5]
const DEPTH = [40, 90, 20, 70, 110, 50]
// column placement on wide screens (12-col grid): a loose, uneven rhythm rather than a uniform row
const SPOT = [
  'lg:col-span-3 lg:col-start-1 lg:mt-10',
  'lg:col-span-2 lg:col-start-4 lg:mt-0',
  'lg:col-span-3 lg:col-start-6 lg:mt-16',
  'lg:col-span-2 lg:col-start-9 lg:mt-4',
  'lg:col-span-2 lg:col-start-11 lg:mt-20',
  'lg:col-span-2 lg:col-start-3 lg:-mt-2',
]
const ASPECT = ['aspect-[4/5]', 'aspect-[1/1]', 'aspect-[4/3]', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-[4/3]']

export default function PhotoCollage({ items, eyebrow, title, intro, tone = 'ivory', id }) {
  const ref = useRef(null)
  const dark = tone === 'forest'

  useGsap(ref, () => {
    const prints = gsap.utils.toArray(ref.current.querySelectorAll('.pc-print'))
    gsap.timeline({ scrollTrigger: { trigger: ref.current.querySelector('.pc-grid'), start: 'top 82%', once: true } })
      .from('.pc-head > *', { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, 0)
      .from(prints, { y: -36, autoAlpha: 0, rotate: (i) => TILT[i % 6] * 3, scale: 0.9, duration: 1.2, stagger: 0.1, ease: 'back.out(1.6)' }, 0.1)
      .fromTo(ref.current.querySelectorAll('.pc-win'), { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, stagger: 0.1, ease: 'expo.inOut' }, 0.3)
      .fromTo(ref.current.querySelectorAll('.pc-win img'), { scale: 1.3, filter: 'grayscale(1) contrast(1.1)' },
        { scale: 1, filter: 'grayscale(0) contrast(1)', duration: 1.8, stagger: 0.1, ease: 'expo.out' }, 0.3)
      .from('.pc-cap', { y: 10, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.9)
    // the prints drift at their own depths as the page scrolls (gentler on small screens)
    const k = window.matchMedia('(min-width:1024px)').matches ? 0.5 : 0.25
    prints.forEach((el, i) => {
      gsap.fromTo(el, { y: DEPTH[i % 6] * k }, { y: -DEPTH[i % 6] * k, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  })

  return (
    <section id={id} ref={ref} aria-labelledby={title ? `${id || 'pc'}-title` : undefined}
      className={`relative overflow-hidden py-[clamp(56px,8vw,112px)] ${dark ? 'bg-[#183D31] text-[#F7F5EF]' : 'g-ivory'}`}>
      <div className="frame">
        {title && (
          <div className="pc-head grid gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              {eyebrow && <p className={`eyebrow ${dark ? 'text-[#E9D47E]' : 'text-accent'}`}>{eyebrow}</p>}
              <h2 id={`${id || 'pc'}-title`} className={`display fs-h2 mt-4 leading-[1] ${dark ? '' : 'text-heading'}`}>
                {title[0]}{title[1] && <span className={`accent block ${dark ? 'text-[#E9D47E]' : 'text-accent'}`}>{title[1]}</span>}
              </h2>
            </div>
            {intro && <p className={`max-w-[44ch] text-[16px] leading-[1.65] lg:col-span-5 lg:col-start-8 ${dark ? 'text-[#F7F5EF]/75' : 'text-fg/75'}`}>{intro}</p>}
          </div>
        )}

        <ul className="pc-grid mt-12 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-7 lg:mt-16 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-10">
          {items.slice(0, 6).map(({ photo, caption }, i) => (
            <li key={caption + i} className={`${SPOT[i]} ${i % 2 ? 'mt-8 sm:mt-0' : ''} ${i === 5 ? 'lg:hidden xl:block' : ''}`}>
              <figure className="pc-print group mx-auto max-w-[300px] transition-transform duration-500 ease-out" style={{ rotate: `${TILT[i % 6]}deg` }} data-cursor="View">
                <div className="drop-shadow-[0_10px_14px_rgba(33,45,52,.18)] transition-[transform,filter] duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-[calc(var(--r,0deg))] group-hover:drop-shadow-[0_22px_22px_rgba(33,45,52,.24)]">
                  <div className="paper-edge bg-[#FBFAF6] p-[5%]">
                    <div className={`pc-win paper-edge overflow-hidden ${ASPECT[i % 6]}`}>
                      <Img photo={photo} sizes="(min-width:1024px) 18vw, (min-width:640px) 30vw, 45vw" className="transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
                    </div>
                  </div>
                </div>
                <figcaption className={`pc-cap mt-3 text-[12.5px] font-semibold leading-snug ${dark ? 'text-[#F7F5EF]/70' : 'text-fg/65'}`}>{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
