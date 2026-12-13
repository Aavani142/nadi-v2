import { DISTRICTS, VIEWBOX } from '../../data/keralaGeo.js'
import { LOCATIONS } from '../../data/mapStories.js'

/**
 * A locator inset, the way an atlas marks a place: Kerala's real district outlines, the district
 * shaded, a dot at the place's surveyed position, and the place named beside it.
 * `id` is a LOCATIONS id from data/mapStories.js; `label` is the place as the report names it.
 */
export default function Locator({ id, ids, label, dark = false, className = '' }) {
  const locs = (ids || [id]).map((x) => LOCATIONS.find((l) => l.id === x)).filter(Boolean)
  const loc = locs[0]
  if (!loc) return null
  const districts = [...new Set(locs.map((l) => l.district))]
  const ink = dark ? '#F7F5EF' : '#183D31'
  return (
    <div className={`inline-flex items-center gap-3 ${dark ? 'bg-[#0F2E47]/85 text-[#F7F5EF]' : 'bg-[#F7F5EF]/90 text-[#183D31]'} py-2 pl-2 pr-4 backdrop-blur-sm ${className}`}>
      <svg viewBox={`-4 -4 ${VIEWBOX.w + 8} ${VIEWBOX.h + 8}`} className="h-[58px] w-auto shrink-0" aria-hidden="true">
        {DISTRICTS.map((d) => (
          <path key={d.name} d={d.d} fill={districts.includes(d.name) ? (dark ? '#E9D47E' : '#164B72') : ink} fillOpacity={districts.includes(d.name) ? 0.85 : 0.12}
            stroke={ink} strokeOpacity="0.35" strokeWidth="1.2" strokeLinejoin="round" />
        ))}
        {locs.map((l) => (
          <g key={l.id}>
            <circle cx={l.x} cy={l.y} r="16" fill="#E99A91" fillOpacity="0.35" />
            <circle cx={l.x} cy={l.y} r="8" fill="#A84E42" stroke={dark ? '#0F2E47' : '#F7F5EF'} strokeWidth="3" />
          </g>
        ))}
      </svg>
      <span className="leading-tight">
        <span className="block text-[13.5px] font-bold">{label || loc.name}</span>
        <span className="mt-0.5 block font-serif text-[12.5px] italic opacity-75">{districts.length > 1 ? `${districts.join(' & ')} districts` : `${loc.district} district`}, Kerala</span>
      </span>
    </div>
  )
}
