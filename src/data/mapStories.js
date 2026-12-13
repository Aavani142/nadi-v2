import { photos, initiatives as I } from './nadi.js'
import { EVENTS } from './events.js'
import { project } from './keralaGeo.js'

/**
 * "Every place has a story" — the places on NADI's Kerala map and the stories told at each.
 *
 * Only places NADI's own records name are marked: the four operational districts in the Annual Report
 * 2025–26 [AR p5], the initiative locations in the pamphlet [PM] (Amboori Panchayat, Thavinhal Panchayat,
 * Ekatva's two training districts), and venues stated in NADI's public event posts (events.js).
 * Coordinates are the public coordinates of each town/venue area (approximate, to ~1 km); they place the
 * marker, they are not addresses.
 *
 * Location: { id, name, district, lat, lon, x, y, note, photo, stories[] }
 * Story:    { kind: 'project' | 'event', category, title, text, date, venue, photo, photo2, to | href, linkLabel }
 *   `to`   an internal route (the initiative's chapter on the homepage)
 *   `href` an external source (the event's own public post) — there are no event detail pages yet
 * Fields the sources do not state stay null and are not shown.
 */

const ev = (id) => EVENTS.find((e) => e.id === id)
const fromEvent = (id, extra = {}) => {
  const e = ev(id)
  return {
    kind: 'event', category: 'Event', title: e.title, text: e.description,
    date: e.date, dateLabel: e.dateLabel, venue: e.location,
    photo: e.image, photo2: null, href: e.instagram, linkLabel: 'See the post', ...extra,
  }
}
const SLUG = { kappiness: 'kappiness', prabodhini: 'prabodhini', yfa: 'youth-for-action', ekatva: 'ekatva', navajeevana: 'navajeevana' }
const fromInitiative = (key, extra = {}) => ({
  kind: 'project', category: I[key].name, title: I[key].focus, text: I[key].lede,
  date: null, venue: null, to: { pathname: `/work/${SLUG[key]}` }, linkLabel: `Explore ${I[key].name}`, ...extra,
})

const at = (lat, lon) => { const [x, y] = project(lat, lon); return { lat, lon, x, y } }

export const LOCATIONS = [
  {
    id: 'wayanad', name: 'Thavinhal', district: 'Wayanad', ...at(11.79, 75.93),
    note: 'Navajeevana’s community health and wellbeing work, Thavinhal Panchayat.',
    photo: photos.navCaregivers,
    stories: [
      fromInitiative('navajeevana', { photo: photos.navCaregivers, photo2: photos.navTaskForce, venue: 'Thavinhal Panchayat, Wayanad' }),
      fromEvent('navajeevana-aaa-training', { category: 'Navajeevana · Training', photo2: photos.navTaskForce }),
    ],
  },
  {
    id: 'ernakulam', name: 'Kakkanad', district: 'Ernakulam', ...at(10.015, 76.34),
    note: 'Ekatva’s beautician skill development, with HLL Lifecare Limited.',
    photo: photos.ekatvaBeautician,
    stories: [
      fromInitiative('ekatva', {
        title: 'Beautician skill development', venue: 'Ernakulam',
        text: 'Beautician skill development for transgender persons, with HLL Lifecare Limited — from makeup and hair styling to parlour management.',
        photo: photos.ekatvaBeautician, photo2: photos.ekatvaOrientation,
      }),
      fromEvent('ekatva-convocation-2026', { category: 'Ekatva · Milestone', photo2: photos.ekatvaBanner }),
    ],
  },
  {
    id: 'pathanamthitta', name: 'Pathanamthitta', district: 'Pathanamthitta', ...at(9.264, 76.787),
    note: 'One of the four districts where NADI Foundation operates.',
    photo: photos.communityVisit,
    stories: [
      {
        kind: 'project', category: 'NADI Foundation', title: 'An operational district',
        text: 'Pathanamthitta is one of the four districts where NADI Foundation operates, as recorded in its Annual Report 2025–26. Project-level stories for this district have not been published yet.',
        date: null, venue: 'Pathanamthitta', photo: photos.communityVisit, photo2: null,
        caption: 'A NADI community field visit', to: '/about', linkLabel: 'About NADI',
      },
    ],
  },
  {
    id: 'perumathura', name: 'Perumathura', district: 'Thiruvananthapuram', ...at(8.62, 76.8),
    note: 'A Youth for Action job drive at the Two-Thirds Foundation Community Space.',
    photo: ev('job-drive-atm-custodian-2026').image,
    stories: [fromEvent('job-drive-atm-custodian-2026', { category: 'Youth for Action · Livelihood', photo2: photos.digitalLiteracy })],
  },
  {
    id: 'vazhuthacaud', name: 'Vazhuthacaud', district: 'Thiruvananthapuram', hq: true, ...at(8.497, 76.962),
    note: 'NADI’s headquarters, and Kappiness — India’s first Mental Health Café & Therapeutic Centre.',
    photo: photos.kappinessGarden,
    stories: [
      fromInitiative('kappiness', { photo: photos.kappinessGarden, photo2: photos.kappinessReading, venue: 'Vazhuthacaud, Thiruvananthapuram' }),
      fromEvent('youth-room-debate-3', { category: 'Youth for Action · Dialogue', photo2: photos.kappinessRoom }),
      fromInitiative('ekatva', {
        title: 'Driving skill development', venue: 'Thiruvananthapuram',
        text: 'Driving skill development for transgender persons — from learner’s licence to heavy-vehicle training.',
        photo: photos.ekatvaDriving, photo2: photos.ekatvaTwoWheeler,
      }),
    ],
  },
  {
    id: 'amboori', name: 'Amboori', district: 'Thiruvananthapuram', ...at(8.505, 77.175),
    note: 'Prabodhini’s educational inclusion work with tribal communities.',
    photo: photos.prabodhiniGroup,
    stories: [
      fromInitiative('prabodhini', { photo: photos.prabodhiniGroup, photo2: photos.prabodhiniClass, venue: 'Amboori Panchayat, Thiruvananthapuram' }),
    ],
  },
]

/** the districts NADI works in [AR p5] — drawn a little brighter on the map */
export const OPERATIONAL = ['Thiruvananthapuram', 'Wayanad', 'Ernakulam', 'Pathanamthitta']
