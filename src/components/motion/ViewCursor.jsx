import { useEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../../lib/gsap.js'

/**
 * Over any photograph ([data-cursor]), a round label follows the pointer — "View" — and grows in;
 * elsewhere it stays hidden and the normal cursor is untouched. Desktop / fine pointers only. One fixed
 * element, moved with quickTo (transform), so it costs nothing while you read.
 */
export default function ViewCursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || reducedMotion()) return
    const el = ref.current, label = el.querySelector('span')
    const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
    const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })
    let on = false
    const move = (e) => {
      x(e.clientX); y(e.clientY)
      const t = e.target.closest?.('[data-cursor]')
      if (!!t !== on) {
        on = !!t
        if (t) label.textContent = t.dataset.cursor
        gsap.to(el, { scale: on ? 1 : 0, opacity: on ? 1 : 0, duration: 0.45, ease: on ? 'expo.out' : 'power2.in', overwrite: 'auto' })
      }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <div ref={ref} aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[95] -ml-11 -mt-11 grid h-[88px] w-[88px] scale-0 place-items-center rounded-full bg-[#F2B27E] opacity-0 mix-blend-normal shadow-[0_10px_30px_-10px_rgba(0,0,0,.4)]">
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#1C3557]">View</span>
    </div>
  )
}
