import { DISTRICTS, VIEWBOX } from '../../data/keralaGeo.js'
import { OPERATIONAL } from '../../data/mapStories.js'

/**
 * Kerala, drawn fine: the 14 district boundaries as hairlines on the night-blue canvas, the four
 * districts NADI works in a shade brighter, and NADI's places as small yellow points that glow.
 * Geometry: data/keralaGeo.js (real boundaries, projected). Purely visual — the accessible controls
 * for the places are the buttons in the location list.
 */
export default function KeralaMapSVG({ locations, active = -1, hover = -1, onPick, onHover, labels = true, compact = false, className = '' }) {
  const focus = hover >= 0 ? hover : active
  return (
    <svg viewBox={`-6 -6 ${VIEWBOX.w + 12} ${VIEWBOX.h + 12}`} className={`overflow-visible ${className}`} aria-hidden="true">
      <g className="ks-geo">
        {/* the state's outline: every district's edge drawn thick beneath, so only the outer edge shows */}
        <g className="ks-outline" fill="none" stroke="#A8D8D0" strokeWidth={compact ? 3 : 2.2} strokeLinejoin="round" opacity=".55">
          {DISTRICTS.map((d) => <path key={d.name} d={d.d} />)}
        </g>
        <g className="ks-districts" strokeLinejoin="round">
          {DISTRICTS.map((d) => {
            const op = OPERATIONAL.includes(d.name)
            return <path key={d.name} className="ks-district" d={d.d} fill={op ? '#2A5545' : '#21483B'} stroke="#A8D8D0" strokeOpacity={op ? 0.55 : 0.28} strokeWidth={compact ? 0.9 : 0.6} />
          })}
        </g>
        {labels && (
          <g className="ks-dlabels" fontFamily="'Jost Variable', Jost, sans-serif" fontWeight="700" fontSize="6.4" letterSpacing=".6" textAnchor="middle">
            {DISTRICTS.map((d) => (
              <text key={d.name} x={d.cx} y={d.cy} fill="#B8C5B2" opacity={OPERATIONAL.includes(d.name) ? 0.75 : 0.35}>{d.name.toUpperCase()}</text>
            ))}
          </g>
        )}
      </g>

      <g className="ks-markers">
        {locations.map((l, i) => {
          const on = i === focus
          const dim = focus >= 0 && !on
          const left = l.x > 200
          return (
            <g key={l.id} className="ks-marker cursor-pointer" style={{ opacity: dim ? 0.45 : 1, transition: 'opacity .35s' }}
              onClick={() => onPick?.(i)} onPointerEnter={() => onHover?.(i)} onPointerLeave={() => onHover?.(-1)}>
              <circle cx={l.x} cy={l.y} r={compact ? 14 : 11} fill="transparent" />
              <circle className="ks-glow" cx={l.x} cy={l.y} r={on ? 9 : 6} fill="#E9D47E" opacity={on ? 0.28 : 0.16} style={{ transition: 'r .35s, opacity .35s' }} />
              {on && <circle className="ks-ring" cx={l.x} cy={l.y} r="6" fill="none" stroke="#E9D47E" strokeWidth="1" />}
              <circle cx={l.x} cy={l.y} r={compact ? 4.4 : on ? 3.6 : 2.8} fill="#E9D47E" style={{ transition: 'r .35s' }} />
              {labels && on && (
                <g className="pointer-events-none" fontFamily="'Jost Variable', Jost, sans-serif">
                  <text x={left ? l.x - 12 : l.x + 12} y={l.y + 3} textAnchor={left ? 'end' : 'start'} fontSize="10" fontWeight="800" fill="#FFFFFF"
                    stroke="#183D31" strokeWidth="3" paintOrder="stroke">{l.name}</text>
                </g>
              )}
            </g>
          )
        })}
      </g>
    </svg>
  )
}
