import { photos, contact } from './nadi.js'

/**
 * Where NADI works — the four operational districts in the Annual Report 2025–26 [AR p5], plus Amboori
 * Panchayat (Prabodhini's tribal classrooms). Each line is taken from the initiative records in nadi.js
 * and network.js; nothing here is new information.
 *
 * x / y are positions inside KeralaMap's 280×480 outline (lon/lat projected the same way as the outline).
 */
export const places = [
  {
    id: 'wayanad', name: 'Wayanad', where: 'Thavinhal Panchayat', x: 128, y: 125, side: 'left',
    photo: photos.navCaregivers, caption: 'A Navajeevana community session, Wayanad',
    work: [
      { tag: 'Navajeevana', text: 'A care network that trains youth to lead local responses, supports family caregivers and builds emotional resilience for ASHA workers.' },
    ],
  },
  {
    id: 'ernakulam', name: 'Ernakulam', where: 'Ekatva project location', x: 160.6, y: 295, side: 'left',
    photo: photos.ekatvaBeautician, caption: 'Ekatva beautician skill development, Ernakulam',
    work: [
      { tag: 'Ekatva', text: 'Beautician skill development for transgender persons, with HLL Lifecare Limited — from makeup and hair styling to parlour management.' },
      { tag: 'Milestone', text: 'Ekatva Convocation Ceremony, 12 June 2026, at EMS Hall, District Panchayat, Ernakulam.' },
    ],
  },
  {
    id: 'pathanamthitta', name: 'Pathanamthitta', where: 'Operational district', x: 204.9, y: 368, side: 'left',
    photo: photos.communityVisit, caption: 'A community field visit',
    work: [
      { tag: 'NADI', text: 'One of the four districts where NADI Foundation operates, as recorded in its Annual Report 2025–26.' },
    ],
  },
  {
    id: 'thiruvananthapuram', name: 'Thiruvananthapuram', where: 'Headquarters · Vazhuthacaud', x: 221.6, y: 442, side: 'left', hq: true,
    photo: photos.kappinessGarden, caption: 'Kappiness Mental Health Café, Vazhuthacaud',
    link: { href: contact.maps, label: 'Find the NADI office' },
    work: [
      { tag: 'Kappiness', text: "India's first Mental Health Café & Therapeutic Centre." },
      { tag: 'Ekatva', text: 'Driving skill development — from learner’s licence to heavy-vehicle training.' },
      { tag: 'Youth for Action', text: 'Volunteers visit urban areas, slums and tribal settlements to understand sanitation, public health, livelihoods and accessibility.' },
    ],
  },
  {
    id: 'amboori', name: 'Amboori', where: 'Panchayat · Thiruvananthapuram', x: 238.4, y: 448, side: 'right',
    photo: photos.prabodhiniClass, caption: 'A Prabodhini classroom',
    work: [
      { tag: 'Prabodhini', text: 'Educational inclusion for children in tribal communities — rural resource libraries, after-school support and structured mentorship.' },
    ],
  },
]
