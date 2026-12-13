import { useEffect } from 'react'
import { ResearchHead } from '../components/PageHeads.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import { ResearchMethod, YfaFigures, FieldLog } from '../components/pages/InnerSections.jsx'
import ResearchSection from '../components/ResearchSection.jsx'

/** Research — how Youth for Action volunteers study community realities. */
export default function Research() {
  useEffect(() => { document.title = 'Research — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <ResearchHead next="#164B72" crumbs={['Research']} eyebrow="Youth for Action · Field research"
        title={['Research.', 'Evidence, first-hand.']}
        intro="Young people studying community realities first-hand — and taking what they find to the people who can act on it." />
      <ResearchSection n="01" />
      <PaperSeam to="#F7F5EF" seed={61} />
      <ResearchMethod />
      <PaperSeam to="#EFEBE0" seed={62} />
      <YfaFigures />
      <PaperSeam to="#F7F5EF" seed={63} />
      <FieldLog />
    </main>
  )
}
