import { projectStatuses } from './propertyFilters'

const { ready, marketed, construction, upcoming } = projectStatuses
const rera = id => 'https://haryanarera.gov.in/view_project/searchprojectDetail/' + id
const m3m = slug => 'https://m3mindia.com/residential/' + slug
const birla = 'https://www.birlaestates.com/birla-navya-gurugram/rera-disclaimer.aspx'
const estate = 'https://blob.anantrajlimited.com/anantraj/1786450456829-Intimation_Investor_Presentation_11082026.pdf'
const checked = '2026-12-23'

// Section placement is separate from status. An existing development may have
// several phases and unresolved handover evidence.
const priority = {
  ready: [
    'ireo-grand-arch', 'mahindra-luminare', 'conscient-hines-elevate', 'adani-samsara',
    'smartworld-orchard', 'emaar-digihomes', 'birla-navya-drisha', 'anant-raj-the-estate-floors',
    'anant-raj-the-estate-plots', 'm3m-golf-estate', 'm3m-golf-estate-polo-suites', 'm3m-golf-estate-skysuites',
    'm3m-st-andrews-sector-65', 'm3m-altitude', 'm3m-sky-city', 'emaar-emerald-hills', 'emaar-the-palm-drive',
    'emaar-marbella', 'ireo-victory-valley', 'm3m-merlin', 'ansal-esencia',
  ],
  marketed: ['adani-samsara-avasa', 'birla-navya-anaika', 'birla-navya-avik-phase-1', 'anant-raj-ashok-estate', 'signature-global-city-63a', 'trump-towers-delhi-ncr'],
  construction: ['puri-the-aravallis', 'emaar-amaris', 'emaar-urban-oasis', 'conscient-elevate-reserve', 'dlf-the-arbour', 'adani-samsara-ivana', 'adani-samsara-ivana-2-0', 'adani-samsara-vilasa-2-0', 'tarc-ishva', 'anant-raj-the-estate-residences', 'birla-navya-avik-phase-2'],
  upcoming: ['oberoi-three-sixty-north', 'max-estates-the-bungalows', 'dlf-the-aureva', 'godrej-verano', 'anant-raj-the-estate-one', 'm3m-brabus'],
}

// Use publicly supported facts. Registration alone does not establish possession.
const evidence = (status, sources, extra = {}) => ({ status, sources, verifiedOn: checked, verification: 'Partial — see sources and phase notes', ...extra })
export const golfEvidence = {
  'ireo-grand-arch': evidence(ready, ['https://grihastaging.geedsim.com/sites/default/files/2025-11/Shashwat%2717_with%20cover.pdf#page=27']),
  'mahindra-luminare': evidence(ready, ['https://luminare.mahindralifespaces.com/gurgaon/amp/images/Mahindra-Luminare.pdf#page=13'], { aliases: ['Mahindra Lifespaces'], verification: 'Reported ready; confirm the particular phase OC' }),
  'conscient-hines-elevate': evidence(ready, ['https://www.hines.com/properties/elevate-gurugram', 'https://conscient.in/260825_Conscient_Market_Watch_Edition01_v13.html']),
  'adani-samsara': evidence(ready, ['https://www.adanirealty.com/residential-projects/gurugram/samsara'], { aliases: ['Adani Samsara Original'] }),
  'smartworld-orchard': evidence(ready, ['https://smartworlddevelopers.com/projects/', rera(1750)], { rera: 'GGM/505/237/2021/73', verification: 'Reported ready; confirm the particular unit OC before publication' }),
  'emaar-digihomes': evidence(ready, ['https://in.emaar.com/en/properties/emaar-digihomes/', rera(413)], { rera: 'GGM/337/69/2019/31' }),
  'birla-navya-drisha': evidence(ready, ['https://haryanarera.gov.in/assistancecontrol/view_corrigendum/MTgyOA%3D%3D#page=5', birla], { aliases: ['Birla Navya Drisha 1B'], rera: 'RC/REP/HARERA/GGM/553/285/2022/28', verification: 'Occupation evidence applies to identified plots only' }),
  'anant-raj-the-estate-floors': evidence(ready, [estate + '#page=16', rera(1533)], { verification: 'Completion evidence applies to the identified phase' }),
  'anant-raj-the-estate-plots': evidence(null, [rera(3656), rera(3083)], { verification: 'Plotted layout verified; possession varies by pocket' }),
  'm3m-golf-estate': evidence(ready, [m3m('m3m-st-andrews')]),
  'm3m-golf-estate-polo-suites': evidence(ready, [m3m('m3m-polo-suites')]),
  'm3m-golf-estate-skysuites': evidence(ready, [m3m('m3m-skysuites')]),
  'm3m-st-andrews-sector-65': evidence(ready, [m3m('m3m-st-andrews')]),
  'm3m-sky-city': evidence(ready, [m3m('m3m-sky-city'), rera(3197)]),
  'emaar-emerald-hills': evidence(ready, ['https://www.magicbricks.com/emaar-emerald-hills-sector-65-gurgaon-pdpid-4d4235303232343738'], { verification: 'Reported ready; occupancy evidence pending' }),
  'emaar-the-palm-drive': evidence(ready, ['https://housing.com/in/buy/projects/page/33425-emaar-mgf-the-palm-drive-by-emaar-india-in-sector-66'], { verification: 'Reported ready; occupancy evidence pending' }),
  'emaar-marbella': evidence(ready, [rera(1254), rera(4216)], { sector: '65 and 66', verification: 'Existing community; Phase 2 is a separate project' }),
  'ireo-victory-valley': evidence(ready, ['https://www.naa.gov.in/docs/Ireo%20Victory%20Valley%20Final%20Order%20dated%202022.08.2022.pdf#page=2'], { verification: 'Part occupancy certificates recorded; confirm scope for the unit' }),
  'm3m-merlin': evidence(ready, [m3m('m3m-merlin')]),
  'ansal-esencia': evidence(null, ['https://haryanarera.gov.in/view_project/view_certificate/Njkz#page=1'], { verification: 'Phased community; verify possession per floor' }),
  'adani-samsara-avasa': evidence(marketed, ['https://www.adanirealty.com/residential-projects/gurugram/samsara-avasa', rera(2102)]),
  'birla-navya-avik-phase-1': evidence(marketed, [rera(2242), birla]),
  'anant-raj-ashok-estate': evidence(marketed, ['https://www.anantrajlimited.in/residential/ashok-estate']),
  'signature-global-city-63a': evidence(marketed, [rera(2068), 'https://propdna.in/gurugram/projects/signature-global-city-63a-1'], { verification: 'Phase-specific handover not confirmed' }),
  'trump-towers-delhi-ncr': evidence(ready, [rera(1244), 'https://www.youtube.com/watch?v=LWN2usbb5O0'], { possessionDate: '2026-02 (developer reported handovers)' }),
  'puri-the-aravallis': evidence(construction, [rera(1915), 'https://puriconstructions.com/server.php/project-details/the-aravallis'], { rera: 'GGM/592/324/2022/67' }),
  'emaar-amaris': evidence(construction, [rera(3180)]),
  'emaar-urban-oasis': evidence(construction, [rera(2518)], { sector: '62 and 65' }),
  'conscient-elevate-reserve': evidence(construction, ['https://conscient.in/260825_Conscient_Market_Watch_Edition01_v13.html'], { rera: 'GGM/757/489/2023/101' }),
  'dlf-the-arbour': evidence(construction, [rera(3400), 'https://www.dlf.in/homes/luxury/thearbour/360-view/']),
  'adani-samsara-ivana': evidence(construction, ['https://www.adanirealty.com/nri/delhi-ncr']),
  'adani-samsara-ivana-2-0': evidence(construction, [rera(3624), 'https://www.adanirealty.com/residential-projects/gurugram/samsara-ivana-2-0'], { rera: 'GGM/999/731/2025/102', possessionDate: '2028-09 (developer schedule)' }),
  'adani-samsara-vilasa-2-0': evidence(construction, ['https://www.adanirealty.com/nri/delhi-ncr'], { verification: 'Confirm current phase and possession before publishing' }),
  'tarc-ishva': evidence(construction, [rera(3042), 'https://www.tarc.in/tarc-ishva/'], { rera: 'GGM/865/597/2024/92' }),
  'anant-raj-the-estate-residences': evidence(construction, [rera(2567), 'https://anantrajlimited.in/residential/the-estate-residences']),
  'birla-navya-avik-phase-2': evidence(construction, [rera(3242), birla], { rera: 'RC/REP/HARERA/GGM/909/641/2025/12' }),
  'm3m-altitude': evidence(construction, ['https://m3mindia.com/m3m-altitude/lp/'], { rera: 'RC/REP/HARERA/GGM/821/553/2024/48' }),
  'oberoi-three-sixty-north': evidence(construction, ['https://haryanarera.gov.in/project/view_uploaded_Document_open/9f30293103NzA0MDg%3D#page=1'], { verification: 'Launched; tower-specific registrations' }),
  'max-estates-the-bungalows': evidence(construction, ['https://maxestates.in/residential-projects/gurgaon/the-bungalows-golf-course-road-sector-59', 'https://nsearchives.nseindia.in/corporate/MEL_23112026100201_20261123PressRelease.pdf#page=2'], { verification: 'Launched; developer reported first-phase sell-out' }),
  'dlf-the-aureva': evidence(construction, ['https://theaureva.dlf.in/pdf/hrera_registration.pdf#page=2', 'https://www.dlf.in/home_press_releases/dlf_announces_complete_sell_out_of_the_aureva_october_2026.pdf'], { rera: 'RC/REP/HARERA/GGM/1092/824/2026/64', verification: 'Launched; developer reported sell-out' }),
  'godrej-verano': evidence(construction, ['https://www.godrejproperties.com/gurugram/residential/godrej-verano'], { possessionDate: '2033-06 (developer schedule)' }),
  'anant-raj-the-estate-one': evidence(construction, [estate + '#page=18', 'https://www.youtube.com/watch?v=mcm8VFKdjq8'], { rera: 'RC/REP/HARERA/GGM/1084/816/2026/56' }),
  'm3m-brabus': evidence(upcoming, ['https://haryanarera.gov.in/login/viewPdf/NDM1OQ%3D%3D#page=1'], { aliases: ['M3M Brabus'], verification: 'Application announced; registration number unconfirmed' }),
  'emaar-emerald-estate': evidence(ready, ['https://www.resaledeals.in/blog/emaar-emerald-estate-oc-rera-resale-checklist'], { verification: 'Reported ready; verify tower occupancy before publication' }),
  'm3m-65th-avenue': evidence(marketed, [rera(3197), 'https://m3mindia.com/retail/m3m-65th-avenue']),
  'birla-navya-anaika': evidence(construction, [rera(1857), rera(3759), birla], { verification: 'Registered with extension record; unit handover unverified' }),
  'sobha-crescent': evidence(construction, ['https://www.sobha.com/delhi-ncr/sobha-crescent-sector-63a-gurgaon/']),
  'ireo-the-corridors': evidence(null, [rera(1503), rera(2941)], { verification: 'Mixed phase status; avoid a project-wide handover claim' }),
  'm3m-marina': evidence(ready, [m3m('m3m-marina'), rera(1237)]),
  'trevoc-royal-residences': evidence(construction, [rera(3034)], { rera: 'GGM/863/595/2024/90' }),
  'elan-the-statement': evidence(construction, [rera(3720), 'https://www.elanlimited.com/elan-statement/']),
  'smartworld-orchard-street': evidence(marketed, [rera(2683), 'https://smartworlddevelopers.com/projects/'], { rera: 'GGM/773/505/2023/117', verification: 'Separate commercial registration; verify shop availability' }),
}

const titles = {
  ready: 'Existing Ready-to-Move Projects',
  marketed: 'Existing / Marketed Projects',
  construction: 'Already Launched / Under-Construction Projects',
  upcoming: 'Latest & Upcoming Projects (2026–2027)',
}

const placementOverrides = { 'birla-navya-anaika': 'marketed', 'm3m-altitude': 'ready' }

export function golfInventoryGroups(ids) {
  const groups = Object.entries(titles).map(([id, title]) => ({ id, title, ids: [] }))
  const allPriorities = Object.values(priority).flat()
  for (const group of groups) {
    const order = new Set([...priority[group.id], ...allPriorities, ...ids])
    group.ids = [...order].filter(id => {
      if (!ids.includes(id)) return false
      const status = golfEvidence[id]?.status
      const statusSection = priority.upcoming.includes(id) || status === upcoming ? 'upcoming'
        : status === ready ? 'ready' : status === construction ? 'construction' : 'marketed'
      return group.id === (placementOverrides[id] ?? statusSection)
    })
  }
  return groups
}

const onRequest = type => ({ type, price: 'Price on Request' })
const homes = (...types) => types.map(onRequest)

export const researchedGolfProjects = [
  { id: 'anant-raj-the-estate-plots', title: 'Anant Raj The Estate Plots', developer: 'Anant Raj', sector: '63A', category: 'plots', heading: 'Residential plots',
    illustration: true, cardPosition: '55% center', overview: 'A plotted residential component of Anant Raj Estate in Sector 63A. Confirm the pocket, plot size and availability before enquiry.', homes: homes('Residential Plot') },
  { id: 'm3m-st-andrews-sector-65', title: 'M3M St. Andrews', developer: 'M3M', sector: 65, illustration: true,
    overview: 'The Sector 65 development is part of M3M Golfestate. The developer lists four- and five-bedroom residences.', homes: homes('4 BHK', '5 BHK') },
  { id: 'm3m-sky-city', title: 'M3M Sky City', developer: 'M3M', sector: 65, illustration: true, cardPosition: '42% center',
    overview: 'The residential component at M3M 65th Avenue, with two- and three-bedroom apartments.', homes: homes('2 BHK', '3 BHK') },
  { id: 'emaar-the-palm-drive', title: 'Emaar The Palm Drive', developer: 'Emaar', sector: 66, illustration: true, cardPosition: '60% center',
    overview: 'An existing Emaar residential development in Sector 66. Enquire for currently available residences.', homes: homes('Residences') },
  { id: 'adani-samsara-ivana-2-0', title: 'Adani Samsara Ivana 2.0', developer: 'Adani Realty', sector: 63, category: 'builder-floor', heading: 'Independent floors',
    file: 'adani-samsara-ivana', listingReferenceLabel: 'Samsara Ivana · Reference only', cardPosition: 'center',
    overview: 'Four-bedroom independent floors, with terrace or basement options on selected layouts.', homes: homes('4 BHK') },
  { id: 'birla-navya-avik-phase-2', title: 'Birla Navya Avik Phase 2', developer: 'Birla Estates', sector: '63A', category: 'builder-floor', heading: 'Independent floors', illustration: true, cardPosition: '72% center',
    overview: 'The separately registered second phase of Avik consists of independent residential floors.', homes: homes('Independent Floor') },
  { id: 'm3m-marina', title: 'M3M Marina', developer: 'M3M', sector: 68, areaLabel: 'Super built-up area',
    overview: 'Waterfront-themed two- and three-bedroom apartments with landscaped recreation spaces.',
    amenities: ['Swimming Pool', 'Gymnasium', 'Clubhouse', 'Children’s Play Area', 'Theatre', 'Park', 'Banquet Hall', 'Amphitheatre', 'Jogging Track'],
    homes: [{ type: '2 BHK', area: '1,260–1,304 sq. ft.', price: '₹1.66–1.72 Cr + Charges' }, { type: '3 BHK', area: '1,550–1,914 sq. ft.', price: '₹2.05–2.53 Cr + Charges' }] },
  { id: 'trevoc-royal-residences', title: 'TREVOC Royal Residences', developer: 'TREVOC', sector: 56, areaLabel: 'Listed carpet area',
    overview: 'Three- and four-bedroom residences in Sector 56.',
    amenities: ['Swimming Pool', 'Gymnasium', 'Children’s Play Area', 'Theatre', 'Banquet Hall', 'Jogging Track', 'Squash Court', 'Basketball Court', 'Yoga & Meditation Area'],
    homes: [{ type: '3 BHK', area: '1,385–1,577 sq. ft.', price: '₹7.16–8.15 Cr + Charges' }, { type: '4 BHK', area: '1,842 sq. ft.', price: '₹9.16 Cr + Charges' }] },
  { id: 'elan-the-statement', title: 'Elan The Statement', developer: 'Elan', sector: 49, areaLabel: 'Listed carpet area',
    overview: 'Four-bedroom apartments and duplexes in Sector 49.',
    amenities: ['Swimming Pool', 'Clubhouse', 'Children’s Play Area', 'EV Charging Stations', 'Private Gardens / Balconies', 'Jacuzzi', 'Car Parking', 'Gated Community', 'Paved Compound'],
    homes: [{ type: '4 BHK', area: '3,006–4,488 sq. ft.', price: '₹11.53 Cr + Charges' }] },
  { id: 'smartworld-orchard-street', title: 'Smartworld Orchard Street', developer: 'Smartworld', sector: 61,
    category: 'commercial', heading: 'Commercial retail', illustration: true,
    overview: 'A separately registered retail project with shopping and dining in Sector 61.', homes: homes('Retail Shop') },
]
