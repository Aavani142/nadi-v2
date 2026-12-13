import { useEffect } from 'react'
import { NetworkHead } from '../components/PageHeads.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import { SectorBands, PartnerWays } from '../components/pages/InnerSections.jsx'

/** Our Network — every collaborator named in the Annual Report, and how to partner. */
export default function Network() {
  useEffect(() => { document.title = 'Our Network — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <NetworkHead next="#EFEBE0" crumbs={['Our network']} eyebrow="Collaborators & partners"
        title={['Our network.', 'Partners in change.']}
        intro="Government bodies, universities, colleges, community organisations and the media — the people NADI works alongside." />
      <SectorBands />
      <PaperSeam to="#164B72" seed={62} />
      <PartnerWays />
    </main>
  )
}
