import { residentialProject } from './residentialProjects'

const carpet = 'Carpet area'
const superArea = 'Super built-up area'
const common = ['Swimming Pool', 'Gymnasium', 'Clubhouse']
const play = 'Children’s Play Area'

function home(type, area, price, variant) {
  return { type, area: area + ' sq. ft.', price: '₹' + price + ' Cr + Charges', variant }
}

// Keep sector order here, independent of the order in other catalogue sections.
export const golfReady = [
  {
    id: 'ireo-grand-arch', title: 'Ireo Grand Arch', developer: 'Ireo', sector: 58,
    areaLabel: superArea, budgetPriceInLakh: 358,
    overview: 'Ireo Grand Arch offers two- to four-bedroom homes. Residents share a landscaped garden, a theatre and an outdoor amphitheatre.',
    amenities: [...common, 'Crèche / Day Care', play, 'Theatre', 'Landscaped Garden', 'Park', 'Amphitheatre'],
    homes: [
      home('2 BHK', '1,375–1,632', '3.58–4.24', 'Apartment & Duplex · Super built-up area'),
      home('3 BHK', '2,156–2,896', '5.61–7.53', 'Apartment · Super built-up area'),
      home('4 BHK', '2,857–5,085', '7.43–13.22'),
    ],
  },
  {
    id: 'mahindra-luminare', title: 'Mahindra Luminare', developer: 'Mahindra', sector: 59,
    areaLabel: carpet, budgetPriceInLakh: 589,
    overview: 'Mahindra Luminare offers three-bedroom apartments, four-bedroom apartments and duplexes, and five-bedroom duplexes.',
    amenities: [...common, play, 'Landscaped Garden', 'Park', 'Banquet Hall', 'Gazebo', 'Amphitheatre'],
    homes: [
      home('3 BHK', '1,535–1,632', '5.89–7.31', 'Apartment · Carpet area'),
      home('4 BHK', '1,342–2,740', '6.01–12.28', 'Apartment & Duplex · Carpet area'),
      home('5 BHK Duplex', '3,385', '12.99–15.17'),
    ],
  },
  {
    id: 'conscient-hines-elevate', title: 'Conscient Hines Elevate', developer: 'Conscient Hines', sector: 59,
    areaLabel: superArea, budgetPriceInLakh: 391,
    overview: 'Conscient Hines Elevate offers three- and four-bedroom apartments with a park, jogging track and amphitheatre.',
    amenities: [...common, 'Lounge', play, 'Park', 'Banquet Hall', 'Amphitheatre', 'Jogging Track'],
    homes: [home('3 BHK', '1,562–2,595', '3.91–6.93'), home('4 BHK', '2,050–3,395', '5.13–8.98')],
  },
  {
    id: 'adani-samsara', title: 'Adani Samsara', developer: 'Adani', sector: 60, category: 'builder-floor',
    heading: 'Independent floors', areaLabel: carpet, budgetPriceInLakh: 298,
    overview: 'Adani Samsara offers three- and four-bedroom independent floors. Sports facilities include badminton and basketball courts and a skating rink.',
    amenities: [...common, play, 'Theatre', 'Park', 'Badminton Court', 'Basketball Court', 'Skating Rink'],
    homes: [home('3 BHK', '1,116–1,440', '2.98–3.85'), home('4 BHK', '1,475–2,034', '3.94–5.44')],
  },
  {
    id: 'anant-raj-the-estate-floors', title: 'Anant Raj The Estate Floors', sector: '63A', developer: 'Anant Raj',
    category: 'builder-floor', heading: 'Four-bedroom residences', areaLabel: carpet, budgetPriceInLakh: 853,
    overview: 'These four-bedroom homes have access to a clubhouse, mini theatre, park and jogging track.',
    amenities: [...common, 'Mini Theatre', play, 'Park', 'Banquet Hall', 'Amphitheatre', 'Jogging Track'],
    homes: [home('4 BHK', '2,042–2,586', '8.53–12.43', 'Apartment · Carpet area')],
  },
  {
    id: 'emaar-emerald-estate', title: 'Emaar Emerald Estate', developer: 'Emaar', sector: 65,
    areaLabel: superArea, budgetPriceInLakh: 189,
    overview: 'Emaar Emerald Estate offers two- and three-bedroom apartments. Shared facilities include a crèche, shopping centre and landscaped garden.',
    amenities: [...common, 'Crèche / Day Care', play, 'Landscaped Garden', 'Park', 'Jogging Track', 'Shopping Centre'],
    homes: [home('2 BHK', '1,020', '1.89'), home('3 BHK', '1,280–1,395', '2.37–2.58')],
  },
  {
    id: 'm3m-golf-estate', title: 'M3M Golf Estate', developer: 'M3M', sector: 65,
    areaLabel: superArea, budgetPriceInLakh: 721,
    overview: 'M3M Golf Estate offers three- to five-bedroom apartments with a golf course, swimming pool and clubhouse.',
    amenities: [...common, 'Golf Course', 'Mini Theatre', 'Crèche / Day Care', 'Lounge', play, 'Theatre'],
    homes: [
      home('3 BHK', '2,882–3,843', '7.21–9.61'),
      home('4 BHK', '4,096–6,171', '10.24–15.43'),
      home('5 BHK', '5,760', '14.40'),
    ],
  },
  {
    id: 'emaar-marbella', title: 'Emaar Marbella', developer: 'Emaar', sector: 66, category: 'villas',
    heading: 'Villas & residential plots', areaLabel: 'Built-up area', budgetPriceInLakh: 1250,
    overview: 'Emaar Marbella offers four- and five-bedroom villas and residential plots. Residents share a clubhouse, pool, lounge and park.',
    amenities: [...common, 'Mini Theatre', 'Lounge', play, 'Park', 'Banquet Hall', 'Jogging Track'],
    homes: [
      home('4 BHK Villa', '5,605', '29.16'),
      home('5 BHK Villa', '6,520–8,120', '33.92–42.24'),
      { type: 'Residential Plot', variant: 'Plot area', area: '267 sq. yd.', price: '₹12.50 Cr + Charges' },
    ],
  },
  {
    id: 'birla-navya-drisha', title: 'Birla Navya Drisha', developer: 'Birla Estates', sector: '63A',
    category: 'builder-floor', heading: 'Independent floors', areaLabel: carpet, budgetPriceInLakh: 334,
    overview: 'Birla Navya Drisha offers premium independent floors with landscaped recreation, a clubhouse and family-focused amenities.',
    amenities: ['Swimming Pool', 'Gymnasium', 'Club House', 'Mini Theatre', 'Lounge', play, 'Theatre', 'Terrace Garden', 'Park'],
    homes: [
      home('3 BHK', '1,261–2,495', '3.34–7.32', 'Independent floor · Carpet area'),
      home('4 BHK', '1,871–3,838', '5.49–11.26', 'Independent floor · Carpet area'),
    ],
  },
  {
    id: 'emaar-digihomes', title: 'Emaar DigiHomes', developer: 'Emaar', sector: 62,
    areaLabel: superArea, budgetPriceInLakh: 339,
    overview: 'Emaar DigiHomes offers connected two- and three-bedroom apartments with a swimming pool, clubhouse and recreation spaces.',
    amenities: [...common, 'Mini Theatre', 'Crèche / Day Care', play, 'Banquet Hall', 'Amphitheatre', 'Basketball Court'],
    homes: [
      home('2 BHK', '1,508', '3.39', 'Apartment · Super built-up area'),
      home('3 BHK', '2,568–2,589', '5.78–5.82', 'Apartment · Super built-up area'),
    ],
  },
  {
    id: 'emaar-emerald-hills', title: 'Emaar Emerald Hills', developer: 'Emaar', sector: 65,
    areaLabel: superArea, budgetPriceInLakh: 198,
    overview: 'Emaar Emerald Hills combines apartments, independent floors and villas with central greens, a clubhouse and wellness facilities.',
    amenities: [...common, 'Crèche / Day Care', play, 'Theatre', 'Park', 'Jogging Track', 'Aerobics Centre'],
    homes: [
      home('4 BHK Apartment', '2,700–3,700', '5.4–7.2', 'Apartment · Super built-up area'),
      home('2 BHK', '990–1,200', '1.98–2.4', 'Independent floor · Super built-up area'),
      home('3 BHK', '1,350', '2.7', 'Independent floor · Super built-up area'),
      home('4 BHK Independent Floor', '1,750–4,500', '3.5–9', 'Independent floor · Super built-up area'),
      home('4 BHK Villa', '1,975', '3.99', 'Villa · Built-up area'),
    ],
  },
  {
    id: 'm3m-altitude', title: 'M3M Altitude', developer: 'M3M', sector: 65,
    areaLabel: superArea, budgetPriceInLakh: 1146,
    overview: 'M3M Altitude presents expansive four-bedroom residences with resort-style water, wellness and recreation amenities.',
    amenities: ['Swimming Pool', 'Gymnasium', 'Lounge', 'Park', 'Natural Pond', 'Banquet Hall', 'Amphitheatre', 'Jogging Track', 'Skating Rink'],
    homes: [home('4 BHK', '4,245–4,270', '11.46–11.53', 'Apartment · Super built-up area')],
  },
  {
    id: 'm3m-golf-estate-polo-suites', title: 'M3M Golf Estate Polo Suites', developer: 'M3M', sector: 65,
    areaLabel: 'Listed area', budgetPriceInLakh: 686,
    overview: 'M3M Golf Estate Polo Suites offers golf-oriented residences with private hospitality, wellness and leisure facilities.',
    amenities: ['Reading Lounge', 'Tennis Court', 'Spa', 'Swimming Pool', 'Vaastu Compliant', 'Landscaping & Trees', 'Table Tennis', 'Mini Theatre', 'Gymnasium', 'Kid’s Pool', 'Fire Fighting System'],
    homes: [
      home('3 BHK', '2,882', '6.86', 'Apartment · Listed area'),
      home('3.5 BHK Duplex', '3,844', '8.5', 'Duplex · Listed area'),
    ],
  },
  {
    id: 'm3m-golf-estate-skysuites', title: 'M3M Golf Estate SkySuites', developer: 'M3M', sector: 65,
    areaLabel: 'Listed area', budgetPriceInLakh: 249,
    overview: 'M3M Golf Estate SkySuites pairs elevated residences with a golf course, indoor and outdoor pools, wellness and private dining services.',
    amenities: ['9-Hole Executive Golf Course', 'Temperature-Controlled Indoor Swimming Pool', 'All-Weather Outdoor Swimming Pool', 'Rooftop Jogging Track', 'Air-Conditioned Indoor Cricket Pitch', 'Air-Conditioned Tennis & Badminton Courts', 'Spa & Wellness Centre', 'Private Mini Theatre', 'Multi-Cuisine Fine Dining Restaurant & M-Café', 'On-Demand Chef, Butler & Bartender Services'],
    homes: [home('2 & 3 BHK', '1,261–2,054', '2.49–4.5', 'Apartments · Listed area')],
  },
  {
    id: 'smartworld-orchard', title: 'Smartworld Orchard', developer: 'Smartworld', sector: 61,
    areaLabel: superArea, budgetPriceInLakh: 176,
    overview: 'Smartworld Orchard offers two- and three-bedroom apartments with a clubhouse, swimming pool and generous family recreation spaces.',
    amenities: ['Swimming Pool', 'Gymnasium', 'Club House', 'Mini Theatre', 'Lounge', play, 'Banquet Hall', 'Gazebo', 'Amphitheatre'],
    homes: [
      home('2 BHK', '1,100–1,371', '1.76–2.26', 'Apartment · Super built-up area'),
      home('3 BHK', '1,398–1,800', '2.24–2.97', 'Apartment · Super built-up area'),
    ],
  },
  {
    id: 'ansal-esencia', title: 'Ansal Esencia', developer: 'Ansal API', sector: 67,
    category: 'builder-floor', heading: 'Independent floors', areaLabel: 'Listed unit size', tag: null,
    overview: 'Ansal Esencia offers independent floors, including a ground-floor layout with a basement and a second-floor layout with terraces.',
    amenities: ['Landscaped Lawn', 'Terrace Lawn', 'Bedroom Wardrobes', 'Air Conditioning', 'Modular Kitchen with Chimney and Hob', 'Sensor-Controlled Lighting', '6 kVA Power Backup', 'Video Door Phones', 'Burglar Alarm'],
    homes: [
      { type: 'Ground Floor + Basement', area: '1,323 + 1,168 sq. ft.', price: 'On Request' },
      { type: 'First Floor', area: '1,394 sq. ft.', price: 'On Request' },
      { type: 'Second Floor + Terraces', area: '1,394 + 678 sq. ft.', price: 'On Request' },
    ],
  },
  {
    id: 'm3m-merlin', title: 'M3M Merlin', developer: 'M3M', sector: 67,
    areaLabel: superArea, budgetPriceInLakh: 393, tag: null,
    overview: 'M3M Merlin offers three- and four-bedroom apartments with a clubhouse, swimming pool and landscaped garden.',
    amenities: [...common, 'Golf Course', 'Mini Theatre', 'Crèche / Day Care', play, 'Landscaped Garden', 'Park'],
    homes: [
      home('3 BHK', '2,047–2,358', '3.93–4.53'),
      home('4 BHK', '3,154–3,341', '6.06–6.42'),
    ],
  },
  {
    id: 'ireo-victory-valley', title: 'Ireo Victory Valley', developer: 'Ireo', sector: 67,
    areaLabel: superArea, budgetPriceInLakh: 281, tag: null,
    overview: 'Ireo Victory Valley offers two- to four-bedroom residences with a terrace garden, an amphitheatre and a jogging track.',
    amenities: [...common, 'Golf Course', play, 'Terrace Garden', 'Park', 'Amphitheatre', 'Jogging Track'],
    homes: [
      home('2 BHK', '1,435–2,506', '2.81–4.91'),
      home('3 BHK', '2,385–2,698', '4.67–5.29'),
      home('4 BHK', '2,847–5,977', '5.58–11.71'),
    ],
  },
  {
    id: 'ireo-the-corridors', title: 'Ireo The Corridors', developer: 'Ireo', sector: '67A',
    areaLabel: superArea, budgetPriceInLakh: 240, tag: null,
    overview: 'Ireo The Corridors offers two- to four-bedroom apartments with a clubhouse, swimming pool and landscaped garden.',
    amenities: [...common, 'Crèche / Day Care', 'Lounge', play, 'Theatre', 'Landscaped Garden', 'Park'],
    homes: [
      home('2 BHK', '1,296–1,484', '2.4–2.75'),
      home('3 BHK', '1,727–2,416', '3.19–4.47'),
      home('4 BHK', '2,740', '5.07'),
    ],
  },
]

export function golfProject(data, enquiryUrl) {
  const project = residentialProject({ tag: 'Ready To Move', ...data, imageLocation: 'golf-course-extension-road', contain: true }, enquiryUrl)
  if (data.heading) project.sections[0].title = data.heading
  return project
}
