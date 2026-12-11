import { pictogram } from './motifs.js'

/**
 * (The scrolling thread was retired: it didn't suit the site.) Section signs are now EMBLEMS — a printed
 * pictogram on a square of paper, in the manner of the UN's goal icons: a quiet, institutional mark that
 * says what a section is about at a glance. The tile takes the section's own colours (heading ink on
 * light grounds, paper on dark ones), lies on the page with a soft paper shadow, and lifts on hover.
 */
export default function Thread() { return null }

export function Emblem({ motif, className = '', style }) {
  return (
    <div aria-hidden="true" className={`emblem ${className}`} style={style}>
      <svg viewBox="-24 -24 148 148" className="block h-full w-full" fill="none" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={pictogram(motif)} />
      </svg>
    </div>
  )
}

/** Where a section shows its sign. */
export function ThreadMark({ motif, className = '', ...rest }) {
  // eslint-disable-next-line no-unused-vars
  const { 'data-exit': _x, ...attrs } = rest
  return <Emblem motif={motif} className={className} {...attrs} />
}
