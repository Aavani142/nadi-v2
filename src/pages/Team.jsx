import { useEffect } from 'react'
import PageHero from '../components/PageHero.jsx'
import { photos } from '../data/nadi.js'
import KineticBand from '../components/motion/KineticBand.jsx'
import PhotoRiver from '../components/motion/PhotoRiver.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import TeamSection from '../components/TeamSection.jsx'
import DirectorSection from '../components/DirectorSection.jsx'
import SupportSection from '../components/PartnershipSection.jsx'

/** Team — the people behind NADI, and the Director's message. */
export default function Team() {
  useEffect(() => { document.title = 'Team — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <PageHero photo={photos.navTaskForce} crumbs={['Team']} eyebrow="Founded & led by young people"
        title={['Our team.', 'Young, and leading.']}
        intro="Founded and led by young people — a staff of 18 and 998+ active volunteers across Kerala (Annual Report 2025–2026)." />
      <TeamSection n="01" />
      <PaperSeam to="#B2583A" seed={26} />
      <KineticBand tone="terracotta" words={["Founded by youth","Led by youth","998+ volunteers"]} words2={["Staff of 18","Four districts","One team"]} label="The team in numbers" />
      <PaperSeam to="#0F6E67" seed={3} />
      <DirectorSection n="02" />
      <PaperSeam to="#B2583A" seed={13} />
      <SupportSection n="03" />
    </main>
  )
}
