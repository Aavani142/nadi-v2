import { useEffect } from 'react'
import PageHero from '../components/PageHero.jsx'
import { photos } from '../data/nadi.js'
import KineticBand from '../components/motion/KineticBand.jsx'
import PhotoRiver from '../components/motion/PhotoRiver.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import FocusSection from '../components/FocusSection.jsx'
import InitiativesSection from '../components/InitiativesSection.jsx'
import PlacesSection from '../components/PlacesSection.jsx'
import SDGExperience from '../components/sdg/SDGExperience.jsx'
import ImpactSection from '../components/ImpactSection.jsx'
import SupportSection from '../components/PartnershipSection.jsx'

/** Our Work — the three areas, the five initiatives, the goals they serve and what they have achieved. */
export default function Work() {
  useEffect(() => { document.title = 'Our Work — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <PageHero photo={photos.campus} crumbs={['Our work']} eyebrow="Mental health · Tribal education · Youth & community"
        title={['Our work,', 'on the ground.']} next="#F2B27E"
        intro="Three areas and five initiatives — from a mental health café in Thiruvananthapuram to tribal classrooms in Amboori and a care network in Wayanad." />
      <KineticBand tone="saffron" words={["Kappiness","Prabodhini","Youth for Action","Ekatva","Navajeevana"]} words2={["Five initiatives","Four districts","One purpose"]} label="Five initiatives" />
      <PaperSeam to="rgb(246 239 228)" seed={22} />
      <FocusSection n="01" />
      <InitiativesSection n="02" />
      <PaperSeam to="rgb(246 239 228)" seed={34} />
      <PlacesSection n="03" />
      <PaperSeam to="#F2B27E" seed={6} />
      <ImpactSection n="04" />
      <PaperSeam to="#FCF8F1" seed={11} />
      <SDGExperience n="05" />
      <PaperSeam to="#B2583A" seed={13} />
      <SupportSection n="06" />
    </main>
  )
}
