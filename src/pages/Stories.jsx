import { useEffect } from 'react'
import { StoriesHead } from '../components/PageHeads.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import { StoryIndex, PressList, EventsTimeline } from '../components/pages/InnerSections.jsx'

/** Stories — the journal, the press and the events timeline. */
export default function Stories() {
  useEffect(() => { document.title = 'Stories — NADI Foundation' }, [])
  return (
    <main id="main">
      <SeamDefs />
      <StoriesHead next="#F7F5EF" crumbs={['Stories']} eyebrow="Stories · Press · Events"
        title={['Stories,', 'press & events.']}
        intro="Moments from NADI's programmes across Kerala, what the press has said, and what's happening next." />
      <StoryIndex />
      <PaperSeam to="#EFEBE0" seed={61} />
      <PressList />
      <PaperSeam to="#F7F5EF" seed={62} />
      <EventsTimeline />
    </main>
  )
}
