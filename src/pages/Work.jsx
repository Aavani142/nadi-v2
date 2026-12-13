import { useEffect } from 'react'
import { WorkHead } from '../components/PageHeads.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import { ProjectDirectory, AreasOverview, PlacesTable, GoalsMatrix } from '../components/pages/InnerSections.jsx'

/** Our Work — the five projects, the three areas, the places and the goals. */
export default function Work() {
  useEffect(() => { document.title = 'Our Work — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <WorkHead next="#F7F5EF" crumbs={['Our work']} eyebrow="Mental health · Tribal education · Youth & community"
        title={['Our work,', 'on the ground.']}
        intro="Three areas and five initiatives — from a mental health café in Thiruvananthapuram to tribal classrooms in Amboori and a care network in Wayanad." />
      <ProjectDirectory />
      <PaperSeam to="#EFEBE0" seed={61} />
      <AreasOverview />
      <PaperSeam to="#183D31" seed={62} />
      <PlacesTable />
      <PaperSeam to="#F7F5EF" seed={63} />
      <GoalsMatrix />
    </main>
  )
}
