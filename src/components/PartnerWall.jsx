import { useEffect, useRef } from 'react'
import { partners } from '../data/network.js'

/**
 * The collaborator wall — three rows of paper plates drifting past in alternating directions, like the
 * river. Each plate carries an organisation's logo, cropped from the Annual Report's collaborator pages
 * (see data/network.js).
 *
 * The logos rest in a muted grey so 86 different colour schemes read as one calm wall. Pointing at (or
 * tapping) a logo brings it to colour together with its neighbours: left and right in its row, and the
 * nearest above and below. While a logo is lit every row holds still, so the lit cluster stays put.
 * Reduced motion: a still, wrapping grid.
 */
function Plate({ p, hidden }) {
  const alt = p.name || 'A NADI Foundation collaborator'
  return (
    <li aria-hidden={hidden || undefined} title={p.name || undefined}
      className="pw-plate relative shadow-[0_1px_1px_rgba(40,28,16,.12),0_10px_18px_-8px_rgba(20,20,40,.35)] h-[84px] w-[140px] shrink-0 overflow-hidden rounded-[14px] bg-[#FFFDF9] sm:h-[104px] sm:w-[184px]">
      <img src={p.logo} alt={hidden ? '' : alt} loading="lazy" decoding="async" draggable="false"
        className="pw-logo absolute inset-3.5 h-[calc(100%-1.75rem)] w-[calc(100%-1.75rem)] object-contain sm:inset-4 sm:h-[calc(100%-2rem)] sm:w-[calc(100%-2rem)]" />
    </li>
  )
}

function Row({ items, reverse = false, speed = 120 }) {
  return (
    <div className="pw-row group relative overflow-hidden py-2 sm:py-2.5 motion-reduce:overflow-visible">
      <ul className="pw-track flex w-max gap-3 pr-3 sm:gap-4 sm:pr-4 motion-reduce:w-full motion-reduce:flex-wrap"
        style={{ animation: `drift ${speed}s linear infinite`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        {items.map((p) => <Plate key={p.logo} p={p} />)}
        {/* the same plates again, so the row loops without a seam */}
        {items.map((p) => <Plate key={p.logo + '-2'} p={p} hidden />)}
      </ul>
    </div>
  )
}

/** Light a plate and its neighbours (left, right, and the closest above and below). */
function useNeighbourLight(ref) {
  useEffect(() => {
    const wall = ref.current
    if (!wall) return
    let lit = [], timer = 0
    const clear = () => { lit.forEach((el) => el.classList.remove('is-lit', 'is-on')); lit = []; wall.classList.remove('is-held') }
    const light = (plate) => {
      clear()
      wall.classList.add('is-held') // rows hold still first, so the positions read below stay true
      const r = plate.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2
      const near = [plate]
      const rows = [...wall.querySelectorAll('.pw-row')]
      const row = plate.closest('.pw-row'), k = rows.indexOf(row)
      rows.forEach((rw, i) => {
        if (Math.abs(i - k) > 1) return
        const plates = [...rw.querySelectorAll('.pw-plate')].map((el) => { const q = el.getBoundingClientRect(); return { el, d: q.left + q.width / 2 - cx } })
        if (i === k) {
          // its left and right neighbours
          const left = plates.filter((x) => x.d < -1).sort((a, b) => b.d - a.d)[0], right = plates.filter((x) => x.d > 1).sort((a, b) => a.d - b.d)[0]
          ;[left, right].forEach((x) => x && near.push(x.el))
        } else {
          // the one straight above or below
          const best = plates.sort((a, b) => Math.abs(a.d) - Math.abs(b.d))[0]
          if (best && Math.abs(best.d) < r.width) near.push(best.el)
        }
      })
      near.forEach((el) => el.classList.add('is-lit'))
      plate.classList.add('is-on')
      lit = near
    }
    const over = (e) => { const pl = e.target.closest?.('.pw-plate'); if (pl && !pl.classList.contains('is-on')) light(pl) }
    const leave = () => clear()
    // touch: a tap lights the cluster; it fades back a few seconds later, or at the next tap elsewhere
    const tap = (e) => {
      if (e.pointerType === 'mouse') return
      const pl = e.target.closest?.('.pw-plate'); if (!pl) return
      light(pl); clearTimeout(timer); timer = setTimeout(clear, 2600)
    }
    const hover = window.matchMedia('(hover: hover)').matches
    if (hover) { wall.addEventListener('pointerover', over); wall.addEventListener('pointerleave', leave) }
    wall.addEventListener('pointerdown', tap)
    return () => { clearTimeout(timer); wall.removeEventListener('pointerover', over); wall.removeEventListener('pointerleave', leave); wall.removeEventListener('pointerdown', tap) }
  }, [ref])
}

export default function PartnerWall({ className = '' }) {
  const third = Math.ceil(partners.length / 3)
  const wallRef = useRef(null)
  useNeighbourLight(wallRef)
  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="eyebrow text-accent">Collaborators &amp; institutions</p>
        <p className="text-[12.5px] text-fg/60">{partners.length} organisations NADI has worked with</p>
      </div>
      {/* edges fade into the section, so the plates drift in and out of the paper */}
      <div ref={wallRef} className="pw relative -mx-5 mt-5 sm:-mx-8 lg:-mx-12 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <Row items={partners.slice(0, third)} speed={130} />
        <Row items={partners.slice(third, third * 2)} reverse speed={145} />
        <Row items={partners.slice(third * 2)} speed={125} />
      </div>
    </div>
  )
}
