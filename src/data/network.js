/**
 * NADI's network — transcribed from the collaborator pages of the Annual Report 2025–2026 (pp. 39–43),
 * using the report's own headings. Only names that are clearly legible on those pages are listed;
 * logos whose names could not be read with certainty were left out rather than guessed.
 */
export const network = [
  {
    id: 'public',
    title: 'Direct beneficiaries & collaborators',
    note: 'Government bodies, public programmes and community organisations',
    names: [
      'Ministry of Youth Affairs and Sports', 'Ministry of Women and Child Development', 'Ministry of Tribal Affairs', 'MY Bharat',
      'Nehru Yuva Kendra Sangathan', 'National Service Scheme', 'NCC', 'Directorate of Higher Secondary Education',
      'Local Self-Government Department, Kerala', 'Social Justice Department', 'Corporation of Thiruvananthapuram',
      'Kerala State Council for Child Welfare', 'Kerala State Commission for Protection of Child Rights', 'State Election Commission, Kerala',
      'Kerala State Excise Department', 'Kudumbashree', 'Mission Shakti', 'Beti Bachao Beti Padhao', 'POSHAN Abhiyaan',
      'HLL Lifecare Limited', 'HLL Management Academy', 'KIMSHEALTH', 'kanthari', 'Sankalp', 'People for Animals', 'Good Deeds Day',
      'Citizen Digital Foundation', 'Zero Foundation', 'Volunteer for India', 'iVolunteer', 'Enroot', 'Global Science Festival Kerala',
      'Mathrubhumi International Festival of Letters', 'Play Fest', 'YMA Library & Reading Room, Puthucurichy', 'Amuseum', 'The Dale View',
    ],
  },
  {
    id: 'institutions',
    title: 'Institutions & collaborators',
    note: 'Universities, colleges and schools',
    names: [
      'University of Kerala', 'University of Calicut', 'Mahatma Gandhi University, Kottayam', 'Sree Sankaracharya University of Sanskrit',
      'Christ University, Bengaluru', "St. Joseph's University", 'Amrita Vishwa Vidyapeetham', 'National Forensic Sciences University',
      'Inter University Centre for Disability Studies', 'Madras Christian College', 'Madras School of Social Work', 'Loyola College of Social Sciences',
      'Rajagiri College of Social Sciences', 'Bharata Mata School of Social Work', 'Mar Gregorios College of Law', 'Don Bosco Arts and Science College',
      'Marian College Kuttikkanam', 'CHMM College for Advanced Studies', 'KMM College of Arts & Science', 'Christ Nagar College, Maranalloor',
      'National College', 'St. Thomas College', 'Holy Cross Institute of Management & Technology', 'Little Flower Institute of Social Sciences and Health',
      'Hindusthan College of Arts & Science', 'DIST', 'Chinmaya Vidyalaya', 'Ideal Educational & Charitable Trust, Cherpulassery',
      'G. Karthikeyan Anusmarana Samskarika Vedhi',
    ],
  },
  {
    id: 'media',
    title: 'Media beneficiaries & collaborators',
    note: 'Press, television and digital media',
    names: [
      'The Hindu', 'The Hindu MetroPlus', 'The Indian Express', 'The Times of India', 'Press Trust of India', 'Malayala Manorama',
      'Mathrubhumi', 'Mathrubhumi News', 'mathrubhumi.com', 'Asianet News', 'Reporter TV', 'News18 Malayalam', 'Madhyamam', 'Janayugom',
    ],
  },
]

/** Research & field learning — from the Youth for Action chapter of the Annual Report and the pamphlet. */
export const research = {
  lede: 'Youth for Action is built as an incubation platform for empirical field research. Volunteers study community realities first-hand, identify problems and their root causes, and explore solutions.',
  points: [
    { k: 'Community visits & field-based learning', v: 'Volunteers visit urban areas, slums and tribal settlements across Thiruvananthapuram to understand sanitation, drainage, waste management, public health, livelihoods, infrastructure and accessibility.' },
    { k: 'Findings taken to local authorities', v: 'In some instances, community findings were presented to local authorities — youth acting in civic engagement and community advocacy.' },
    { k: 'Capacity building', v: 'Proposal drafting, project planning, community assessment, field documentation and NGO proposal development training.' },
    { k: 'Academic alliances', v: 'Partnerships with academic institutions to build youth leadership through practical field research and workshops.' },
  ],
  stat: { v: 1000, s: '+', l: 'Community visits & field engagements', context: 'Youth for Action at a glance, Annual Report 2025–2026' },
  /**
   * Published research, papers and reports. Empty until NADI supplies verified publications — never add
   * fictional entries. Shape: { title, authors, publishedOn: 'YYYY-MM-DD', summary, url, type: 'Report' | 'Paper' | 'Brief' }
   */
  publications: [],
}

/**
 * Collaborators on the logo wall (Our Network, home). Every logo is cropped from the collaborator pages
 * of the Annual Report 2025–2026 (pp. 39–42), in the report's order; two that the report prints twice
 * appear once. A blank name means the organisation's name could not be read with certainty from the logo:
 * the logo still shows, with a generic description. Fill a name in when NADI confirms it.
 */
const P = (name, logo) => ({ name, logo })
export const partners = [
  P("Ministry of Youth Affairs and Sports", '/assets/partners/01.webp'),
  P("Ministry of Women and Child Development", '/assets/partners/02.webp'),
  P("MY Bharat", '/assets/partners/03.webp'),
  P("Kerala Forest Department", '/assets/partners/04.webp'),
  P("Government of Kerala", '/assets/partners/05.webp'),
  P("Nehru Yuva Kendra Sangathan", '/assets/partners/06.webp'),
  P("Directorate of Higher Secondary Education", '/assets/partners/07.webp'),
  P("Ministry of Tribal Affairs", '/assets/partners/08.webp'),
  P("Local Self-Government Department, Kerala", '/assets/partners/09.webp'),
  P("Social Justice Department", '/assets/partners/10.webp'),
  P("Corporation of Thiruvananthapuram", '/assets/partners/11.webp'),
  P("Kerala State Council for Child Welfare", '/assets/partners/12.webp'),
  P("National Cadet Corps", '/assets/partners/13.webp'),
  P("Kerala State Commission for Protection of Child Rights", '/assets/partners/14.webp'),
  P("State Election Commission, Kerala", '/assets/partners/15.webp'),
  P("LSGD Kerala", '/assets/partners/16.webp'),
  P("National Service Scheme", '/assets/partners/17.webp'),
  P("Enroot Festival", '/assets/partners/18.webp'),
  P("POSHAN Abhiyaan", '/assets/partners/19.webp'),
  P("iVolunteer", '/assets/partners/20.webp'),
  P("", '/assets/partners/21.webp'),
  P("Volunteer for India", '/assets/partners/22.webp'),
  P("Zero Foundation", '/assets/partners/23.webp'),
  P("The Dale View", '/assets/partners/24.webp'),
  P("Mission Shakti", '/assets/partners/25.webp'),
  P("Kerala State Excise Department", '/assets/partners/26.webp'),
  P("Kudumbashree", '/assets/partners/27.webp'),
  P("Beti Bachao Beti Padhao", '/assets/partners/28.webp'),
  P("HLL Lifecare Limited", '/assets/partners/29.webp'),
  P("", '/assets/partners/30.webp'),
  P("Good Deeds Day", '/assets/partners/31.webp'),
  P("HLL Management Academy", '/assets/partners/32.webp'),
  P("NIFAA", '/assets/partners/33.webp'),
  P("kanthari", '/assets/partners/34.webp'),
  P("AMUSEUM", '/assets/partners/35.webp'),
  P("Sankalp", '/assets/partners/36.webp'),
  P("IIMUN", '/assets/partners/37.webp'),
  P("KIMSHEALTH", '/assets/partners/38.webp'),
  P("People For Animals", '/assets/partners/39.webp'),
  P("U&I", '/assets/partners/40.webp'),
  P("Janasabha", '/assets/partners/41.webp'),
  P("Mathrubhumi International Festival of Letters", '/assets/partners/42.webp'),
  P("Play Fest", '/assets/partners/43.webp'),
  P("Young Mens Association, Puthucurichy", '/assets/partners/44.webp'),
  P("", '/assets/partners/45.webp'),
  P("Global Science Festival Kerala", '/assets/partners/46.webp'),
  P("Citizen Digital Foundation", '/assets/partners/47.webp'),
  P("", '/assets/partners/48.webp'),
  P("Apostolic Carmel", '/assets/partners/49.webp'),
  P("G. Karthikeyan Anusmarana Samskarika Vedhi", '/assets/partners/50.webp'),
  P("University of Kerala", '/assets/partners/51.webp'),
  P("Government College for Women, Thiruvananthapuram", '/assets/partners/52.webp'),
  P("Ideal Educational & Charitable Trust, Cherpulassery", '/assets/partners/53.webp'),
  P("", '/assets/partners/54.webp'),
  P("National College", '/assets/partners/55.webp'),
  P("Christ Nagar College, Maranalloor", '/assets/partners/56.webp'),
  P("", '/assets/partners/57.webp'),
  P("Chinmaya Vidyalaya", '/assets/partners/58.webp'),
  P("", '/assets/partners/59.webp'),
  P("St. Thomas College", '/assets/partners/60.webp'),
  P("Sree Sankaracharya University of Sanskrit", '/assets/partners/61.webp'),
  P("Mar Gregorios College of Law", '/assets/partners/62.webp'),
  P("DIST", '/assets/partners/63.webp'),
  P("", '/assets/partners/64.webp'),
  P("University of Calicut", '/assets/partners/65.webp'),
  P("St Joseph's University", '/assets/partners/66.webp'),
  P("KMM College of Arts & Science", '/assets/partners/67.webp'),
  P("", '/assets/partners/68.webp'),
  P("CHMM College for Advanced Studies", '/assets/partners/69.webp'),
  P("Christ University", '/assets/partners/70.webp'),
  P("Marian College Kuttikkanam", '/assets/partners/71.webp'),
  P("De Paul Institute of Science and Technology", '/assets/partners/72.webp'),
  P("Hindusthan College of Arts & Science", '/assets/partners/73.webp'),
  P("Don Bosco Arts and Science College", '/assets/partners/74.webp'),
  P("Madras Christian College", '/assets/partners/75.webp'),
  P("Mahatma Gandhi University", '/assets/partners/76.webp'),
  P("Loyola College of Social Sciences", '/assets/partners/77.webp'),
  P("Holy Cross Institute of Management & Technology", '/assets/partners/78.webp'),
  P("Rajagiri College of Social Sciences", '/assets/partners/79.webp'),
  P("Don Bosco Arts & Science College, Angadikadavu", '/assets/partners/80.webp'),
  P("Amrita Vishwa Vidyapeetham", '/assets/partners/81.webp'),
  P("Bharata Mata School of Social Work", '/assets/partners/82.webp'),
  P("Little Flower Institute of Social Sciences and Health", '/assets/partners/83.webp'),
  P("National Forensic Sciences University", '/assets/partners/84.webp'),
  P("Madras School of Social Work", '/assets/partners/85.webp'),
  P("Inter University Centre for Disability Studies", '/assets/partners/86.webp'),
]
