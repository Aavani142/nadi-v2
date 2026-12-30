import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import NadiHero from '../components/NadiHero.jsx'
import SketchHero from '../components/SketchHero.jsx'

// Which landing opens the site: 'sketch' (the field-sketchbook page) or 'scene' (the previous one, the
// illustrated backwater with the name across the sky). To bring back the previous landing, set 'scene'.
const LANDING = 'scene'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'

// the grounds of the section each seam rises into (see the g-* tokens in index.css and tailwind.config.js)
const INK = '#10304D' // the homepage's deep navy (map, impact)
const IVORY = '#F7F5EF', NAVY_DEEP = '#183D31', NAVY = '#164B72', BLUE = '#164B72', DONATE = '#164B72', PAPER = '#F7F5EF'
import VisionMissionScroll from '../components/VisionMissionScroll.jsx'
import FocusSection from '../components/FocusSection.jsx'
import GlanceSection from '../components/GlanceSection.jsx'
import InitiativesSection, { scrollToInitiative } from '../components/InitiativesSection.jsx'
import DirectorSection from '../components/DirectorSection.jsx'
import SDGExperience from '../components/sdg/SDGExperience.jsx'
import EventsSection from '../components/events/EventsSection.jsx'
import ImpactSection from '../components/ImpactSection.jsx'
import KeralaMapExperience from '../components/keralamap/KeralaMapExperience.jsx'
import NetworkSection from '../components/NetworkSection.jsx'
import StoriesSection from '../components/StoriesSection.jsx'
import SupportSection from '../components/PartnershipSection.jsx'
import { useRevealed, prefersReducedMotion } from '../lib/intro.js'
import { scrollToHash } from '../lib/SmoothScroll.jsx'
import { ScrollTrigger } from '../lib/gsap.js'

/**
 * Homepage: who NADI is (hero, three core areas), what it does (five initiatives), who leads it
 * (Director's message), why it matters (SDGs, events, impact), who it works with (network, research),
 * what it looks like (stories, gallery), the people (team), and how to support it (Donate).
 */
export default function Home() {
  const { hash } = useLocation()
  const revealed = useRevealed()

  useEffect(() => { document.title = 'NADI Foundation — Equity, Equality & Innovation' }, [])
  useEffect(() => {
    if (!revealed) return
    ScrollTrigger.refresh()
    if (!hash) return
    // Content above the target keeps settling after mount (pin spacers, events loading in), so re-aim a few
    // times — but stop the moment the visitor scrolls themselves, so we never fight them.
    let userMoved = false
    const stop = () => { userMoved = true }
    const opts = { passive: true }
    window.addEventListener('wheel', stop, opts)
    window.addEventListener('touchstart', stop, opts)
    window.addEventListener('keydown', stop)
    const jump = () => {
      if (userMoved) return
      ScrollTrigger.refresh()
      // initiative panels are sticky on desktop, so their anchors need the stack-aware scroll
      if (hash.startsWith('#work-')) scrollToInitiative(hash.slice(6))
      else scrollToHash(hash, { immediate: true })
    }
    const timers = [120, 600, 1400].map((ms) => setTimeout(jump, ms))
    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener('wheel', stop, opts)
      window.removeEventListener('touchstart', stop, opts)
      window.removeEventListener('keydown', stop)
    }
  }, [revealed, hash])

  // The landing must open smoothly, so the rest of the page is not built while it plays: mounting every
  // section at once blocks the main thread for seconds. Once the landing has settled (or the moment the
  // visitor starts to scroll, or arrives at a section's link), the sections are built one per idle slot.
  const [shown, setShown] = useState(() => (hash || prefersReducedMotion() ? REST.length : 0))
  const [go, setGo] = useState(false)
  useEffect(() => { if (hash) setShown(REST.length) }, [hash])
  useEffect(() => {
    if (shown >= REST.length) return
    const all = () => setShown(REST.length)
    const start = () => setGo(true)
    const opts = { passive: true }
    window.addEventListener('nadi:settled', start)
    window.addEventListener('wheel', all, opts)
    window.addEventListener('touchmove', all, opts)
    window.addEventListener('keydown', all)
    const fallback = setTimeout(start, 12000)
    return () => {
      clearTimeout(fallback)
      window.removeEventListener('nadi:settled', start)
      window.removeEventListener('wheel', all, opts)
      window.removeEventListener('touchmove', all, opts)
      window.removeEventListener('keydown', all)
    }
  }, [shown])
  useEffect(() => {
    if (shown >= REST.length) { requestAnimationFrame(() => ScrollTrigger.refresh()); return }
    if (!go) return
    const ric = window.requestIdleCallback || ((f) => setTimeout(f, 50))
    const cic = window.cancelIdleCallback || clearTimeout
    const id = ric(() => setShown((n) => n + 1), { timeout: 400 })
    return () => cic(id)
  }, [go, shown])

  return (
    <main id="main" className="home-type">
      {/* each section rises over the last as a cut-paper ridgeline — the landing's hills, carried down the page */}
      <SeamDefs />
      {LANDING === 'sketch' ? <SketchHero /> : <NadiHero />}
      {REST.slice(0, shown).map((Section, i) => <Section key={i} />)}
    </main>
  )
}

// the sheet's top corners: rounded while it rises over the landing, square once it is up (--nh-r: 1 → 0)
const RISE = {
  borderTopLeftRadius: 'calc(var(--nh-r, 0) * 50%) calc(var(--nh-r, 0) * 18vw)',
  borderTopRightRadius: 'calc(var(--nh-r, 0) * 50%) calc(var(--nh-r, 0) * 18vw)',
  boxShadow: '0 -20px 40px -16px rgba(20,24,48,calc(var(--nh-r, 0) * .45))',
}

// the page below the landing, in the order it is built
const REST = [
  // 02 · who we are. The landing holds its scene for a while as it is scrolled (NadiHero); this section
  // is laid over the last screen of that hold, so it rises over the scene as a sheet of paper.
  // Still (reduced motion): no hold, so a seam instead.
  () => LANDING === 'sketch' || prefersReducedMotion()
    ? <><PaperSeam to={IVORY} seed={2} /><VisionMissionScroll id="vision" /><GlanceSection /></>
    : <><div className="relative z-[5] -mt-[100svh] overflow-hidden" style={RISE}><VisionMissionScroll id="vision" /></div><GlanceSection /></>,
  () => <><PaperSeam to={BLUE} seed={22} /><FocusSection /></>,
  () => <><PaperSeam to={IVORY} seed={17} /><InitiativesSection /></>,
  // the last initiative (Navajeevana) ends on night blue, so the map rises straight out of it
  () => <><PaperSeam to={INK} seed={19} /><KeralaMapExperience /></>,
  () => <><PaperSeam to={INK} seed={6} /><ImpactSection /></>,
  () => <><PaperSeam to="#164B72" seed={3} /><DirectorSection /></>,
  () => <><PaperSeam to={PAPER} seed={11} /><SDGExperience /><EventsSection /></>,
  () => <><PaperSeam to={BLUE} seed={4} /><NetworkSection /></>,
  () => <><PaperSeam to={IVORY} seed={7} /><StoriesSection /></>,
  () => <><PaperSeam to={BLUE} seed={13} /><SupportSection /></>,
]
