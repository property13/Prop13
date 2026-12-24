import { residentialProject } from './residentialProjects'

const common = ['Swimming Pool', 'Gymnasium', 'Clubhouse', 'Children’s Play Area']
const sports = ['Badminton Court', 'Basketball Court']
const area = 'Super built-up area'
const carpet = 'Carpet area'
const home = (type, size, price, charges = true) => ({
  type, area: size + ' sq. ft.', price: '₹' + price + ' Cr' + (charges ? ' + Charges' : ''),
})

export const golfCourseRoadGroups = [
  { id: 'ready', title: 'Ready to Move Projects', ids: [
    'dlf-hamilton-court', 'suncity-platinum-towers', 'dlf-the-aralias', 'dlf-the-magnolias',
    'dlf-the-camellias', 'dlf-the-pinnacle', 'dlf-westend-heights', 'vipul-belmonte', 'dlf-the-crest',
    'dlf-the-belaire', 'salcon-the-verandas', 'suncity-heights', 'dlf-the-grove',
  ] },
  { id: 'construction', title: 'Under Construction Projects', ids: [
    'experion-one42', 'godrej-miraya', 'tulip-monsella', 'dalcore-the-falcon', 'godrej-sora',
    'godrej-astra', 'dlf-the-dahlias',
  ] },
  { id: 'upcoming', title: 'Latest & Upcoming Projects', ids: ['godrej-samaris'] },
]

export const golfCourseRoadData = [
  {
    id: 'dlf-hamilton-court', title: 'DLF Hamilton Court', developer: 'DLF', sector: 27,
    areaLabel: 'Listed area',
    overview: 'Hamilton Court offers three- and four-bedroom apartments with sports and recreation facilities.',
    amenities: [...common, 'Yoga & Meditation Zone', 'Jogging & Cycling Track', ...sports, 'Tennis Court', 'Indoor Games Room', 'Open Gym', 'Multipurpose Hall'],
    homes: [
      home('3 BHK', '2,540', '6.99', false), home('3 BHK', '2,659', '7.31', false),
      home('4 BHK', '4,500', '12.38', false),
    ],
  },
  {
    id: 'suncity-platinum-towers', title: 'Suncity Platinum Towers', developer: 'Suncity', sector: 28,
    areaLabel: area,
    overview: 'Suncity Platinum Towers offers two- to four-bedroom apartments with a clubhouse and leisure facilities.',
    amenities: [...common, 'Mini Theatre', 'Theatre', 'Park', 'Banquet Hall', 'Jogging Track'],
    homes: [
      home('2 BHK', '2,300', '6.85'), home('3 BHK', '2,685', '8'),
      home('4 BHK', '3,150–4,300', '9.39–12.81'),
    ],
  },
  {
    id: 'dlf-the-aralias', title: 'DLF The Aralias', developer: 'DLF', sector: 42, areaLabel: 'Listed area',
    tag: 'Ready to Move',
    overview: 'The Aralias is a residential community with four- and five-bedroom resale listings and landscaped surroundings.',
    amenities: ['Swimming Pool', 'Clubhouse', 'Cafeteria / Food Court', 'Bar & Lounge', 'Jogging & Strolling Track', 'Outdoor Tennis Courts', 'Private Terrace / Garden', 'Vaastu Compliant', 'Power Backup', 'Lift', 'Security', 'Park'],
    homes: [
      home('4 BHK', '5,875', '40', false), home('4 BHK', '5,900', '35.37', false),
      home('4 BHK', '5,800', '34.77', false), home('5 BHK', '4,200', '25.18', false),
    ],
  },
  {
    id: 'dlf-the-magnolias', title: 'DLF The Magnolias', developer: 'DLF', sector: 42, areaLabel: area,
    overview: 'The Magnolias offers five-bedroom apartments and duplexes with landscaped leisure spaces.',
    amenities: [...common, 'Golf Course', 'Mini Theatre', 'Theatre', 'Landscaped Garden', 'Park'],
    homes: [{ ...home('5 BHK', '5,825–9,800', '40.78–68.60'), variant: 'Apartment & Duplex · Super built-up area' }],
  },
  {
    id: 'dlf-the-pinnacle', title: 'DLF The Pinnacle', developer: 'DLF', sector: 43, areaLabel: area,
    overview: 'The Pinnacle offers four-bedroom apartments with a clubhouse, parks and sports facilities.',
    amenities: [...common, 'Park', ...sports, 'Yoga & Meditation Area', 'Lawn Tennis Court'],
    homes: [home('4 BHK', '3,868–3,979', '12.38–12.73')],
  },
  {
    id: 'vipul-belmonte', title: 'Vipul Belmonte', developer: 'Vipul', sector: 53, areaLabel: area,
    overview: 'Vipul Belmonte offers three- to five-bedroom apartments with gardens and activity spaces.',
    amenities: [...common, 'Landscaped Garden', 'Park', 'Jogging Track', ...sports],
    homes: [
      home('3 BHK', '2,450–2,477', '6–7.70', false), home('4 BHK', '3,110–4,200', '8.50–13', false),
      home('5 BHK', '3,925–4,000', '11–13', false),
    ],
  },
  {
    id: 'dlf-the-belaire', title: 'DLF The Belaire', developer: 'DLF', sector: 54, areaLabel: area,
    overview: 'The Belaire offers four-bedroom apartments with a clubhouse, leisure and sports facilities.',
    amenities: [...common, 'Park', 'Gazebo', 'Jogging Track', 'Badminton Court', 'Squash Court'],
    homes: [home('4 BHK', '2,858–4,272', '10.57–15.81')],
  },
  {
    id: 'dlf-the-crest', title: 'DLF The Crest', developer: 'DLF', sector: 54, areaLabel: area,
    overview: 'The Crest offers two- to five-bedroom apartments and duplexes with a clubhouse and landscaped recreation.',
    amenities: [...common, 'Golf Course', 'Park', 'Jogging Track', ...sports],
    homes: [
      home('2 BHK', '2,246–2,370', '16.85–17.77'), home('3 BHK', '2,651–3,518', '19.88–26.39'),
      { ...home('4 BHK', '3,081–4,969', '23.11–37.27'), variant: 'Apartment & Duplex · Super built-up area' },
      { ...home('5 BHK', '6,147–6,221', '46.10–46.66'), variant: 'Duplex · Super built-up area' },
    ],
  },
  {
    id: 'dlf-the-grove', title: 'DLF The Grove', developer: 'DLF', sector: 54,
    category: 'builder-floor', heading: 'Independent floors', areaLabel: 'Listed carpet area',
    overview: 'DLF The Grove offers four-bedroom independent floors in DLF Phase 5, Gurugram.',
    amenities: ['Swimming Pool', 'Crèche / Day Care', 'Park', 'ATM', 'Cafeteria', 'Gated Community', 'Paved Compound', 'Community Hall', 'CCTV Camera Security'],
    homes: [home('4 BHK', '2,422–4,942', '7.23–14.74')],
  },
  {
    id: 'salcon-the-verandas', title: 'Salcon The Verandas', developer: 'Salcon', sector: 54, areaLabel: area,
    overview: 'The Verandas offers four- to six-bedroom apartments with leisure and sports amenities.',
    amenities: [...common, 'Park', 'Badminton Court', 'Squash Court', 'Basketball Court', 'Yoga & Meditation Area'],
    homes: [
      home('4 BHK', '4,495–4,645', '16.86–17.42'),
      home('5 BHK', '5,330–5,500', '19.99–20.63'),
      home('6 BHK', '6,068–6,425', '22.76–24.09'),
    ],
  },
  {
    id: 'suncity-heights', title: 'Suncity Heights', developer: 'Suncity', sector: 54,
    overview: 'Suncity Heights offers three- and four-bedroom apartments and four- and five-bedroom duplexes in Sector 54. Shared amenities include a pool, clubhouse and landscaped garden.',
    amenities: [...common, 'Landscaped Garden', 'Park', 'Jogging Track', 'Shopping Centre', 'ATM'],
    homes: [
      { ...home('3 BHK', '2,302–2,304', '5–5.50', false), variant: 'Apartment · Carpet area' },
      { ...home('4 BHK', '2,850–2,950', '7.25', false), variant: 'Apartment & Duplex · Carpet area' },
      { ...home('5 BHK', '4,994–5,033', '11.91–13.50', false), variant: 'Duplex · Super built-up area' },
    ],
  },
  {
    id: 'godrej-samaris', title: 'Godrej Samaris', developer: 'Godrej Properties', sector: 53,
    tag: 'Under Construction', areaLabel: area,
    overview: 'Godrej Samaris offers three- and four-bedroom apartments in Sector 53, with landscaped trails and co-working spaces.',
    amenities: ['Swimming Pool', 'Clubhouse', 'Lounge', 'EV Charging Stations', 'Landscaped Garden', 'Forest Trail', 'Co-Working Spaces', 'Nature Trail', 'Sun Deck'],
    homes: [home('3 BHK', '2,935–2,984', '9.83–10'), home('4 BHK', '3,723–3,750', '12.47–12.56')],
  },
  {
    id: 'dlf-the-dahlias', title: 'DLF The Dahlias', developer: 'DLF', sector: 54,
    tag: 'Under Construction', areaLabel: area,
    overview: 'The Dahlias is a DLF development in Sector 54 with landscaped grounds and four- and five-bedroom apartments among its listed configurations.',
    amenities: [...common, 'Mini Theatre', 'Lounge', 'Rooftop Lounge', 'Landscaped Garden', 'Jogging Track'],
    homes: [home('4 BHK', '9,569', '91.86'), home('5 BHK', '10,500', '100.80')],
  },
  {
    id: 'godrej-astra', title: 'Godrej Astra', developer: 'Godrej Properties', sector: 54,
    tag: 'Under Construction', areaLabel: carpet,
    overview: 'Godrej Astra offers three- and four-bedroom apartments in Sector 54, with a clubhouse, landscaped garden and leisure facilities.',
    amenities: [...common, 'Theatre', 'Landscaped Garden', 'Yoga & Meditation Area', 'Restaurant', 'Library'],
    homes: [home('3 BHK', '2,061–2,970', '10–11.90', false), home('4 BHK', '2,780–2,882', '13.96–14.50', false)],
  },
  {
    id: 'godrej-sora', title: 'Godrej Sora', developer: 'Godrej Properties', sector: 53,
    tag: 'Under Construction', areaLabel: carpet,
    overview: 'Godrej Sora offers three- and four-bedroom apartments in Sector 53, with a spa and indoor sports facilities.',
    amenities: ['Swimming Pool', 'Clubhouse', 'Children’s Play Area', 'Park', 'Badminton Court', 'Squash Court', 'Indoor Games', 'Spa', 'Car Parking'],
    homes: [home('3 BHK', '1,552', '8.31'), home('4 BHK', '1,942–2,250', '10.56–13.01')],
  },
  {
    id: 'tulip-monsella', title: 'Tulip Monsella', developer: 'Tulip Infratech', sector: 53,
    tag: 'Under Construction', areaLabel: carpet,
    overview: 'Tulip Monsella offers three-, four- and five-bedroom apartments on Golf Course Road in Sector 53.',
    amenities: [...common, 'Golf Course', 'Mini Theatre', 'Banquet Hall', 'Amphitheatre', 'Jogging Track'],
    homes: [home('3 BHK', '1,638–1,647', '14.37–14.46'), home('4 BHK', '2,229', '18.42'), home('5 BHK', '2,822', '22.52')],
  },
  {
    id: 'godrej-miraya', title: 'Godrej Miraya', developer: 'Godrej Properties', sector: 43,
    tag: 'Under Construction', areaLabel: carpet,
    overview: 'Godrej Miraya is a three-tower development in Sector 43. The listed four-bedroom apartments have access to gardens and recreation facilities.',
    amenities: [...common, 'Landscaped Garden', 'Park', 'Jogging Track', 'Squash Court', 'Yoga & Meditation Area'],
    homes: [home('4 BHK', '2,238–2,288', '14.80–15.14')],
  },
  {
    id: 'experion-one42', title: 'Experion One42', developer: 'Experion', sector: 42,
    tag: 'Under Construction',
    overview: 'Experion One42 is a four- and five-bedroom apartment development on Golf Course Road in Sector 42.',
    amenities: ['Clubhouse'],
    homes: [{ type: '4 BHK', price: 'On Request' }, { type: '5 BHK', price: 'On Request' }],
  },
  {
    id: 'dalcore-the-falcon', title: 'Dalcore The Falcon', developer: 'Dalcore', sector: 53,
    tag: 'Under Construction', areaLabel: carpet,
    overview: 'Dalcore The Falcon is a residential tower with three- and four-bedroom apartments on Golf Course Road in Sector 53.',
    amenities: ['Swimming Pool', 'Gymnasium', 'Clubhouse', 'Mini Theatre', 'Park', 'Jogging Track',
      'Yoga & Meditation Area', 'Restaurant', 'Cafeteria'],
    homes: [
      { type: '3 BHK', area: '2,247 sq. ft.', price: 'On Request' },
      { type: '4 BHK', area: '2,787 sq. ft.', price: 'On Request' },
    ],
  },
  {
    id: 'dlf-westend-heights', title: 'DLF Westend Heights', developer: 'DLF', sector: 53,
    tag: 'Ready to Move', areaLabel: area,
    overview: 'DLF Westend Heights offers four-bedroom apartments in DLF Phase 5, with a clubhouse, terrace garden and leisure facilities.',
    amenities: [...common, 'Terrace Garden', 'Park', 'Basketball Court', 'Shopping Centre', 'Multipurpose Hall'],
    homes: [home('4 BHK', '2,500–2,700', '6.75–7.29')],
  },
]

export function golfCourseRoadProject(data, enquiryUrl) {
  const project = residentialProject({
    ...data, tag: data.tag ?? 'Existing / Marketed', imageLocation: 'golf-course-road',
    contain: true, illustration: true,
  }, enquiryUrl)
  return { ...project, sector: data.sector, microMarket: 'Golf Course Road' }
}
