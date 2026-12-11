import { useEffect } from 'react'
import PageHero from '../components/PageHero.jsx'
import { photos } from '../data/nadi.js'
import KineticBand from '../components/motion/KineticBand.jsx'
import PhotoRiver from '../components/motion/PhotoRiver.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import GallerySection from '../components/GallerySection.jsx'
import SupportSection from '../components/PartnershipSection.jsx'

/** Gallery — photographs from NADI's programmes. */
export default function Gallery() {
  useEffect(() => { document.title = 'Gallery — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <PageHero photo={photos.kappinessGarden} crumbs={['Gallery']} eyebrow="Photographs, 2025–2026"
        title={['Gallery.', 'A year in pictures.']} next="#1C3557"
        intro="Classrooms, cafés, convocations and campaigns — NADI's year, as the camera saw it." />
      <PhotoRiver title={['A year,', 'in frames.']} kicker="Scroll to quicken the current" />
      <PaperSeam to="rgb(246 239 228)" seed={22} />
      <GallerySection n="01" />
      <PaperSeam to="#B2583A" seed={13} />
      <SupportSection n="02" />
    </main>
  )
}
