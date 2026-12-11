import { useEffect } from 'react'
import PageHero from '../components/PageHero.jsx'
import { photos } from '../data/nadi.js'
import KineticBand from '../components/motion/KineticBand.jsx'
import PhotoRiver from '../components/motion/PhotoRiver.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import NetworkSection from '../components/NetworkSection.jsx'
import ResearchSection from '../components/ResearchSection.jsx'
import SupportSection from '../components/PartnershipSection.jsx'

/** Our Network — every collaborator listed in the Annual Report, the logo wall, and partnering with NADI. */
export default function Network() {
  useEffect(() => { document.title = 'Our Network — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <PageHero photo={photos.volunteersMural} crumbs={['Our network']} eyebrow="Collaborators & partners" next="#4A5E88"
        title={['Our network.', 'Partners in change.']}
        intro="Government bodies, universities, colleges, community organisations and the media — the people NADI works alongside." />
      <NetworkSection n="01" full />
      <PaperSeam to="#F2B27E" seed={26} />
      <KineticBand tone="saffron" words={["Government","Universities","Colleges","Media","Community"]} words2={["80 collaborators","One network"]} label="Who NADI works with" />
      <PaperSeam to="#4A5E88" seed={27} />
      <ResearchSection n="02" />
      <PaperSeam to="#B2583A" seed={13} />
      <SupportSection n="03" />
    </main>
  )
}
