import { partners } from '../data/network.js'

/**
 * The collaborator wall — three rows of paper plates drifting past in alternating directions, like the
 * river. Each plate carries an organisation's logo, cropped from the Annual Report's collaborator pages
 * (see data/network.js).
 *
 * On devices with a mouse the logos rest in a muted grey so 86 different colour schemes read as one calm
 * wall, and come to full colour under the pointer; on touch screens (no hover) they stay in colour.
 * Hover / focus pauses a row. Reduced motion: a still, wrapping grid.
 */
function Plate({ p, hidden }) {
  const alt = p.name || 'A NADI Foundation collaborator'
  return (
    <li aria-hidden={hidden || undefined} title={p.name || undefined}
      className="pw-plate relative shadow-[0_1px_1px_rgba(40,28,16,.12),0_10px_18px_-8px_rgba(20,20,40,.35)] h-[84px] w-[140px] shrink-0 overflow-hidden rounded-[14px] bg-[#FFFDF9] sm:h-[104px] sm:w-[184px]">
      <img src={p.logo} alt={hidden ? '' : alt} loading="lazy" decoding="async" draggable="false"
        className="absolute inset-3.5 h-[calc(100%-1.75rem)] w-[calc(100%-1.75rem)] object-contain sm:inset-4 sm:h-[calc(100%-2rem)] sm:w-[calc(100%-2rem)] transition duration-500 [@media(hover:hover)]:opacity-70 [@media(hover:hover)]:grayscale [@media(hover:hover)]:hover:opacity-100 [@media(hover:hover)]:hover:grayscale-0" />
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

export default function PartnerWall({ className = '' }) {
  const third = Math.ceil(partners.length / 3)
  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="eyebrow text-accent">Collaborators &amp; institutions</p>
        <p className="text-[12.5px] text-fg/60">{partners.length} organisations NADI has worked with · Annual Report 2025–26</p>
      </div>
      {/* edges fade into the section, so the plates drift in and out of the paper */}
      <div className="pw relative -mx-5 mt-5 sm:-mx-8 lg:-mx-12 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <Row items={partners.slice(0, third)} speed={130} />
        <Row items={partners.slice(third, third * 2)} reverse speed={145} />
        <Row items={partners.slice(third * 2)} speed={125} />
      </div>
    </div>
  )
}
