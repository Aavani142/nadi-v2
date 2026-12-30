import { useEffect, useState } from 'react'
import { EVENTS, loadEvents } from '../data/events.js'
import { loadPublications } from '../data/publications.js'
import { research } from '../data/network.js'

/** Starts from the built-in list (so nothing flashes empty), then takes what the database returns. */
function useLoaded(initial, load) {
  const [list, setList] = useState(initial)
  useEffect(() => {
    let alive = true
    load().then((l) => alive && setList(l))
    return () => { alive = false }
  }, [load])
  return list
}

/** Every published event (database when connected, else data/events.js). */
export const useAllEvents = () => useLoaded(EVENTS, loadEvents)

/** Published research papers, reports and briefs, newest first. */
export const usePublications = () => useLoaded(research.publications, loadPublications)
