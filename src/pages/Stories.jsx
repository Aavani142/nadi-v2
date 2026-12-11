import { useEffect } from 'react'
import PageHero from '../components/PageHero.jsx'
import { photos } from '../data/nadi.js'
import KineticBand from '../components/motion/KineticBand.jsx'
import PhotoRiver from '../components/motion/PhotoRiver.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import StoriesSection from '../components/StoriesSection.jsx'
import EventsSection from '../components/events/EventsSection.jsx'
import SupportSection from '../components/PartnershipSection.jsx'

/** Stories — field stories, press coverage, events and NADI's public channels. */
export default function Stories() {
  useEffect(() => { document.title = 'Stories — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <PageHero photo={photos.sandSculpture} crumbs={['Stories']} eyebrow="Stories · Press · Events"
        title={['Stories,', 'press & events.']}
        intro="Moments from NADI's programmes across Kerala, what the press has said, and what's happening next." />
      <StoriesSection n="01" full />
      <PaperSeam to="#1C3557" seed={25} />
      <PhotoRiver />
      <PaperSeam to="rgb(246 239 228)" seed={9} />
      <EventsSection n="02" />
      <PaperSeam to="#B2583A" seed={13} />
      <SupportSection n="03" />
    </main>
  )
}
