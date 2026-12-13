import { createContext, useContext } from 'react'

/**
 * The landing, toned down: the same river (nadi) running through layered land, but abstract and quiet.
 * No figures, kites, palms, boat, sun or paper texture: flat bands of UNDP blue darkening toward the
 * viewer, a pale river through the middle. Landscape and portrait framings share one palette.
 *
 * Layer classes and depth are driven by NadiHero (rise-in, parallax, scroll).
 */
export const Portrait = createContext(false)

// flat bands, darkening toward the viewer, like a screen-printed poster: no gradients
const C = {
  sky: '#164B72', hill1: '#1C5A85', hill2: '#123D5E',
  land1: '#183D31', land2: '#143328',
  near1: '#183D31', near2: '#10291F', river: '#A8D8D0',
}

/** Landscape: 1600×900, anchored bottom-right. Portrait: 400×860, anchored bottom-centre. */
function Layer({ children }) {
  const portrait = useContext(Portrait)
  return (
    <svg viewBox={portrait ? '0 0 400 860' : '0 0 1600 900'} preserveAspectRatio={portrait ? 'xMidYMax slice' : 'xMaxYMax slice'}
      className="absolute inset-0 h-full w-full" aria-hidden="true">{children}</svg>
  )
}

/** Kept so NadiHero's markup stays the same; the scene no longer needs shared gradients. */
export function QuietDefs() { return null }

export function Sky() {
  const portrait = useContext(Portrait)
  return (
    <Layer>
      {portrait
        ? <rect y="-500" width="400" height="1360" fill={C.sky} />
        : <rect y="-400" width="1600" height="1300" fill={C.sky} />}
    </Layer>
  )
}

export function Hills() {
  const portrait = useContext(Portrait)
  return (
    <Layer>
      {portrait ? (
        <>
          <path d="M0 566 C70 532 140 526 200 546 S330 538 400 520 L400 720 L0 720 Z" fill={C.hill1} />
          <path d="M0 598 C80 572 150 582 200 592 C260 580 330 566 400 588 L400 720 L0 720 Z" fill={C.hill2} />
        </>
      ) : (
        <>
          <path d="M0 590 C110 540 220 506 340 530 S560 590 700 548 S900 480 1040 520 S1300 584 1420 540 S1560 500 1600 520 L1600 720 L0 720 Z" fill={C.hill1} />
          <path d="M0 630 C160 600 300 586 460 606 S760 640 900 616 S1160 584 1320 606 S1520 630 1600 612 L1600 720 L0 720 Z" fill={C.hill2} />
        </>
      )}
    </Layer>
  )
}

export function Land() {
  const portrait = useContext(Portrait)
  return (
    <Layer>
      {portrait ? (
        <>
          <path d="M0 622 C90 606 160 612 196 618 C240 612 320 604 400 616 L400 860 L0 860 Z" fill={C.land1} />
          <path d="M208 618 C290 610 350 610 400 616 L400 860 L262 860 Z" fill={C.land2} />
        </>
      ) : (
        <>
          <path d="M0 650 C200 618 420 626 640 652 C760 666 860 670 968 668 L1000 700 L1000 900 L0 900 Z" fill={C.land1} />
          <path d="M930 720 C980 680 1010 666 1050 662 C1200 640 1400 628 1600 636 L1600 900 L930 900 Z" fill={C.land2} />
        </>
      )}
    </Layer>
  )
}

const RIVER_L = 'M968 666 C840 712 560 758 320 812 C180 846 60 872 -20 900 L760 900 C820 860 900 806 980 760 C1020 728 1050 690 1052 662 Z'
const RIVER_P = 'M194 618 C186 652 214 680 192 716 C164 760 134 786 116 822 L288 822 C270 790 252 756 240 716 C226 676 210 650 208 618 Z'
export function River() {
  const portrait = useContext(Portrait)
  const d = portrait ? RIVER_P : RIVER_L
  return (
    <Layer>
      <path d={d} fill={C.river} />
    </Layer>
  )
}

export function Near() {
  const portrait = useContext(Portrait)
  return (
    <Layer>
      {portrait
        ? <path d="M0 794 C90 786 160 802 200 798 C260 794 330 784 400 792 L400 860 L0 860 Z" fill={C.near1} />
        : <>
            <path d="M560 900 C700 860 860 800 1040 770 C1200 746 1400 736 1600 730 L1600 900 Z" fill={C.near1} />
            <path d="M0 830 C80 836 170 862 240 900 L0 900 Z" fill={C.near2} />
          </>}
    </Layer>
  )
}
