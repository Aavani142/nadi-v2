import { Lines } from '../ui.jsx'

/**
 * How a section opens — the publication's typographic system.
 *
 *  Folio      the section's name after a short signal-yellow bar
 *  Headline   heavy condensed capitals, two lines; the second in the ground's accent colour
 *  Sign       the thread's drawing for the section, set beside (or above) its introduction
 *
 * Three compositions keep sections related but never identical:
 *  stack   headline, then the sign and introduction set in from the left (the default)
 *  split   headline on the left; sign and introduction at the foot of the right-hand columns
 *  poster  centred, the sign above a very large headline — for the section's big statements
 *
 * Signs and icons were retired: the type carries each section.
 */
export function Folio({ label, className = '' }) {
  return (
    <p className={`folio-label flex items-center gap-2.5 font-serif text-[17px] italic text-accent ${className}`}>
      <span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-[#E9D47E]" />
      <span>{label}</span>
    </p>
  )
}


export default function ThreadHead({ n, label, lines, intro, motif, id, children, className = '', layout = 'stack', size }) {
  const body = (intro || children) && (
    <>
      {intro && <p className="text-[16px] leading-relaxed text-fg/80 lg:text-[17px]">{intro}</p>}
      {children}
    </>
  )

  if (layout === 'poster') {
    return (
      <header className={`text-center ${className}`}>
        <Folio n={n} label={label} className="text-left" />
        <Lines id={id} className={`display mx-auto mt-10 max-w-[14ch] leading-[0.88] text-heading sm:mt-10 ${size ?? 'fs-h2'}`}
          style={{ fontVariationSettings: "'wdth' 76" }}
          lines={[lines[0], <span key="a" className="accent">{lines[1]}</span>]} />
        {body && <div className="mx-auto mt-8 max-w-[38rem] sm:mt-10">{body}</div>}
      </header>
    )
  }

  if (layout === 'split') {
    return (
      <header className={className}>
        <Folio n={n} label={label} />
        <div className="mt-6 grid gap-10 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Lines id={id} className={`display leading-[0.9] text-heading lg:col-span-7 ${size ?? 'fs-h2'}`}
            lines={[lines[0], <span key="a" className="accent">{lines[1]}</span>]} />
          {body && (
            <div data-thread-row className="flex items-start gap-5 sm:gap-7 lg:col-span-5 lg:pb-2">
              <div className="pt-1">{body}</div>
            </div>
          )}
        </div>
      </header>
    )
  }

  return (
    <header className={className}>
      <Folio n={n} label={label} />
      <div className="mt-4 grid gap-6 border-b border-heading/15 pb-8 lg:mt-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <Lines id={id} className={`display leading-[0.9] text-heading lg:col-span-7 ${size ?? 'fs-h2'}`}
          lines={[lines[0], <span key="a" className="accent">{lines[1]}</span>]} />
        {body && (
          <div data-thread-row className="max-w-[32rem] lg:col-span-5 lg:pb-1.5">{body}</div>
        )}
      </div>
    </header>
  )
}
