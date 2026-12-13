/**
 * The five initiatives as project pages (/work/:slug). Everything shown on a project page comes from
 * nadi.js (Annual Report 2025–26 / pamphlet), events.js and the photographs already in the site —
 * this file only groups them per project. Do not add facts here that are not in those sources.
 */
import { initiatives, photos, press, impact } from './nadi.js'

export const PROJECTS = [
  {
    slug: 'kappiness', key: 'kappiness',
    ground: '#EFEBE0', ink: '#212D34', accent: '#A84E42', dark: false,
    place: 'Vazhuthacaud, Thiruvananthapuram', // NADI headquarters — see mapStories (vazhuthacaud)
    photos: [
      [photos.kappinessGarden, 'The garden entrance'], [photos.kappinessReading, 'The reading corner'],
      [photos.kappinessRoom, 'A counselling room'], [photos.kappinessCottage, 'A cottage among the trees'],
    ],
    press: press.clippings, // the four clippings in the Annual Report are all about Kappiness
  },
  {
    slug: 'prabodhini', key: 'prabodhini',
    ground: '#E9D47E', ink: '#183D31', accent: '#164B72', dark: false,
    photos: [
      [photos.prabodhiniGroup, 'Volunteers with schoolchildren'], [photos.prabodhiniClass, 'Children holding up their work'],
      [photos.prabodhiniActivity, 'A hands-on learning activity'], [photos.prabodhiniGroup2, 'In a school courtyard'],
      [photos.learningPlay, 'Learning through play'],
    ],
  },
  {
    slug: 'youth-for-action', key: 'yfa',
    ground: '#164B72', ink: '#F7F5EF', accent: '#E9D47E', dark: true,
    photos: [
      [photos.volunteersMural, 'Youth for Action volunteers'], [photos.campus, 'A youth gathering'],
      [photos.sandSculpture, 'National Girl Child Day'], [photos.girlChildVolunteers, 'Girl Child Day volunteers'],
      [photos.hivDay, 'HIV/AIDS awareness day'], [photos.communityVisit, 'A community visit'],
    ],
  },
  {
    slug: 'ekatva', key: 'ekatva',
    ground: '#E99A91', ink: '#183D31', accent: '#164B72', dark: false,
    place: 'Ernakulam & Thiruvananthapuram',
    photos: [
      [photos.ekatvaConvocation, 'The convocation ceremony'], [photos.ekatvaBeautician, 'Beautician training'],
      [photos.ekatvaDriving, 'Driving trainees'], [photos.ekatvaOrientation, 'Orientation session'],
      [photos.ekatvaTwoWheeler, 'Two-wheeler practice'], [photos.ekatvaLibrary, 'Participants and team'],
      [photos.ekatvaBanner, 'The orientation programme'],
    ],
  },
  {
    slug: 'navajeevana', key: 'navajeevana',
    ground: '#183D31', ink: '#F7F5EF', accent: '#E9D47E', dark: true,
    photos: [
      [photos.navTaskForce, 'Youth Task Force training'], [photos.navCaregivers, 'A community session'],
    ],
  },
].map((p) => ({ ...p, ...initiatives[p.key], place: p.place ?? initiatives[p.key].place }))

/**
 * The detail each page lays out. Every line restates wording already in nadi.js (Annual Report /
 * pamphlet), places.js, sdg.js or events.js; the source is noted beside it. Nothing here is new.
 *   work  — what the initiative does, as [what, detail]
 *   where — Locator ids (data/mapStories.js) with the place as NADI names it
 */
const DETAIL = {
  kappiness: {
    work: [ // [AR p6], [PM], sdg.js
      ['Counselling & therapy', 'Professional mental health support in an accessible, stigma-free environment.'],
      ['Awareness programmes', 'Mental health awareness sessions and programmes.'],
      ['Therapeutic activities', 'Therapeutic activities and creative engagement in a welcoming space.'],
      ['Screenings & talks', 'Celluloid movie screenings with discussions, and talk, interactive and thematic sessions.'],
      ['Community outreach', 'Outreach activities, stalls and digital campaigns.'],
      ['Open to everyone', 'Stigma-free, LGBTQ+ friendly therapy and outreach that widens access to mental health support.'],
    ],
    where: [['vazhuthacaud', 'Vazhuthacaud']],
  },
  prabodhini: {
    work: [ // [AR p11], [PM], stories
      ['After-school support', 'Academic support for children after school hours, with daily classes.'],
      ['Rural resource libraries', 'School libraries and book donation drives, with structured mentorship networks.'],
      ['The 100 Rupees Challenge', 'A drive that builds up library resources, a hundred rupees at a time.'],
      ['Skills & creative learning', 'Skills training and creative learning environments.'],
      ['Summer learning', 'Kept children engaged during school holidays through creativity, play and skill building.'],
    ],
    where: [['amboori', 'Amboori Panchayat']],
  },
  yfa: {
    work: [ // [AR p15], places.js, sdg.js
      ['Field visits', 'Volunteers visit urban areas, slums and tribal settlements to understand sanitation, public health, livelihoods and accessibility.'],
      ['Awareness campaigns', 'Public awareness and social campaigns, from National Girl Child Day to HIV/AIDS awareness.'],
      ['Public health & environment', 'Public health initiatives and environmental action led by young people.'],
      ['Civic engagement', 'Youth engagement with governance, democracy, constitutional rights and civic responsibility.'],
      ['Leadership development', 'Young people move from passive participants to active contributors.'],
    ],
    stats: impact.yfa.items,
    where: [['vazhuthacaud', 'Vazhuthacaud'], ['perumathura', 'Perumathura']],
  },
  ekatva: {
    work: [ // [AR p24], stories, places.js
      ['Beautician training', 'In Ernakulam: from makeup and hair styling to saree draping, nettipattom making and parlour management.'],
      ['Driving training', "In Thiruvananthapuram: from learner's licence procedures to two-wheeler, four-wheeler and heavy-vehicle training."],
      ['Mental health support', 'Integrated mental health and psychosocial support alongside the training.'],
      ['Identity & finances', 'Identity affirmation and financial literacy for sustainable livelihoods.'],
    ],
    partner: 'HLL Lifecare Limited',
    where: [['ernakulam', 'Ernakulam'], ['vazhuthacaud', 'Thiruvananthapuram']],
  },
  navajeevana: {
    work: [ // [PM], events.js (AAA Training)
      ['Youth task force', 'Trains youth to lead local responses.'],
      ['Family caregivers', 'Supports family caregivers.'],
      ['Resilience for health workers', 'Training for ASHA workers, Anganwadi workers and ANMs on emotional resilience and coping strategies.'],
    ],
    where: [['wayanad', 'Thavinhal Panchayat']],
  },
}
PROJECTS.forEach((p) => Object.assign(p, DETAIL[p.key], { stats: p.stats ?? DETAIL[p.key].stats }))

export const projectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug)
export const projectByKey = (key) => PROJECTS.find((p) => p.key === key)
export const projectPath = (key) => `/work/${projectByKey(key)?.slug ?? ''}`
