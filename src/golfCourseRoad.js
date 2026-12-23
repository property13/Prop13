import { residentialProject } from './residentialProjects'

const common = ['Swimming Pool', 'Gymnasium', 'Clubhouse', 'Children’s Play Area']
const sports = ['Badminton Court', 'Basketball Court']
const area = 'Super built-up area'
const home = (type, size, price, charges = true) => ({
  type, area: size + ' sq. ft.', price: '₹' + price + ' Cr' + (charges ? ' + Charges' : ''),
})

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
    id: 'salcon-the-verandas', title: 'Salcon The Verandas', developer: 'Salcon', sector: 54, areaLabel: area,
    overview: 'The Verandas offers four- to six-bedroom apartments with leisure and sports amenities.',
    amenities: [...common, 'Park', 'Badminton Court', 'Squash Court', 'Basketball Court', 'Yoga & Meditation Area'],
    homes: [
      home('4 BHK', '4,495–4,645', '16.86–17.42'),
      home('5 BHK', '5,330–5,500', '19.99–20.63'),
      home('6 BHK', '6,068–6,425', '22.76–24.09'),
    ],
  },
]

export function golfCourseRoadProject(data, enquiryUrl) {
  const project = residentialProject({
    ...data, tag: data.tag ?? 'Existing / Marketed', imageLocation: 'golf-course-road',
    contain: true, illustration: true,
  }, enquiryUrl)
  return { ...project, sector: data.sector, microMarket: 'Golf Course Road' }
}
