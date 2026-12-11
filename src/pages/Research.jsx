import { useEffect } from 'react'
import PageHero from '../components/PageHero.jsx'
import { photos } from '../data/nadi.js'
import KineticBand from '../components/motion/KineticBand.jsx'
import PhotoRiver from '../components/motion/PhotoRiver.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import ResearchSection from '../components/ResearchSection.jsx'
import ImpactSection from '../components/ImpactSection.jsx'
import SupportSection from '../components/PartnershipSection.jsx'

/** Research — field learning by NADI's young volunteers, and the numbers behind it. */
export default function Research() {
  useEffect(() => { document.title = 'Research — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <PageHero photo={photos.communityVisit} crumbs={['Research']} eyebrow="Youth for Action · Field research" next="#4A5E88"
        title={['Research.', 'Evidence, first-hand.']}
        intro="Young people studying community realities first-hand — and taking what they find to the people who can act on it." />
      <ResearchSection n="01" />
      <PaperSeam to="#1C3557" seed={25} />
      <PhotoRiver title={['In the', 'field.']} kicker="Visits, sessions and campaigns" />
      <PaperSeam to="#F2B27E" seed={6} />
      <ImpactSection n="02" />
      <PaperSeam to="#B2583A" seed={13} />
      <SupportSection n="03" />
    </main>
  )
}
