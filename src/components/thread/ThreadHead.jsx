import { Lines } from '../ui.jsx'

/**
 * How a section opens — the publication's typographic system.
 *
 *  Folio      a running head, as in a printed magazine: N° · the section · a rule · NADI
 *  Headline   heavy, condensed, two lines; the second in the serif italic voice
 *  Sign       the thread's drawing for the section, set beside (or above) its introduction
 *
 * Three compositions keep sections related but never identical:
 *  stack   headline, then the sign and introduction set in from the left (the default)
 *  split   headline on the left; sign and introduction at the foot of the right-hand columns
 *  poster  centred, the sign above a very large headline — for the section's big statements
 *
 * Signs and icons were retired: the type carries each section.
 */
export function Folio({ n, label, className = '' }) {
  return (
    <p className={`folio flex items-center gap-3 text-accent ${className}`}>
      {n && <span className="tabular-nums">N° {n}</span>}
      <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
      <span className="shrink-0">{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-current opacity-25" />
      <span aria-hidden="true" className="hidden opacity-60 sm:inline">NADI</span>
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
        <Lines id={id} className={`display mx-auto mt-10 max-w-[14ch] leading-[0.88] text-heading sm:mt-10 ${size ?? 'text-[clamp(3rem,14vw,8.4rem)] lg:text-[clamp(4rem,8.6vw,9rem)]'}`}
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
          <Lines id={id} className={`display leading-[0.9] text-heading lg:col-span-7 ${size ?? 'text-[clamp(2.9rem,12.5vw,6.6rem)] lg:text-[clamp(3rem,6.4vw,6.6rem)]'}`}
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
      <Lines id={id} className={`display mt-6 leading-[0.9] text-heading lg:mt-8 ${size ?? 'text-[clamp(2.9rem,12.5vw,6.6rem)] lg:text-[clamp(3rem,6.6vw,6.6rem)]'}`}
        lines={[lines[0], <span key="a" className="accent">{lines[1]}</span>]} />
      {body && (
        <div data-thread-row className="mt-10 flex items-start gap-5 sm:mt-12 sm:gap-8 lg:ml-[41.666%] lg:mt-16">
          <div className="max-w-[36rem] pt-1">{body}</div>
        </div>
      )}
    </header>
  )
}
