import { useEffect } from 'react'
import { TeamHead } from '../components/PageHeads.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import { TeamFacts, JoinTeam } from '../components/pages/InnerSections.jsx'

/** Team — the founders, the size of the team, and how to join. */
export default function Team() {
  useEffect(() => { document.title = 'Team — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <TeamHead next="#F7F5EF" crumbs={['Team']} eyebrow="Founded & led by young people"
        title={['Our team.', 'Young, and leading.']}
        intro="Founded and led by young people — a staff of 18 and 998+ active volunteers across Kerala (Annual Report 2025–2026)." />
      <TeamFacts />
      <PaperSeam to="#B8C5B2" seed={61} />
      <JoinTeam />
    </main>
  )
}
