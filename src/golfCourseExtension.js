import { residentialProject } from './residentialProjects'
import { golfEvidence, researchedGolfProjects } from './golfInventory'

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
    category: 'builder-floor', heading: 'Independent floors',
    overview: 'Anant Raj The Estate Floors offers independent three- and four-bedroom homes within Anant Raj Estate.',
    amenities: [...common, 'Mini Theatre', play, 'Park', 'Banquet Hall', 'Amphitheatre', 'Jogging Track'],
    homes: [
      { type: '3 BHK', price: 'Price on Request' },
      { type: '4 BHK', price: 'Price on Request' },
    ],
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
    id: 'm3m-65th-avenue', title: 'M3M 65th Avenue', developer: 'M3M', sector: 65,
    category: 'commercial', heading: 'Commercial retail spaces', areaLabel: 'Listed shop size', tag: null, illustration: true,
    overview: 'M3M 65th Avenue is a commercial retail destination in Sector 65, Gurugram, with shops, boulevard cafés and a central plaza.',
    amenities: [play, 'Amphitheatre', 'Jogging Track', 'Basketball Court', 'Yoga & Meditation Area', 'Cricket Pitch', 'Restaurant', 'Cafeteria', 'Food Court'],
    homes: [
      { type: 'Lower Ground', area: '221–2,000 sq. ft.', rate: '₹38,500 per sq. ft. (basic)' },
      { type: 'Upper Ground', area: '179–2,000 sq. ft.', rate: '₹30,250 per sq. ft. (basic)' },
      { type: 'Ground Floor', area: '1,500–2,500 sq. ft.', rate: '₹44,000 per sq. ft. (basic)' },
      { type: 'First Floor', area: '800–2,000 sq. ft.', rate: '₹22,000 per sq. ft. (basic)' },
      { type: 'Second Floor', area: '1,585–2,000 sq. ft.', rate: '₹18,000 per sq. ft. (basic)' },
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
    id: 'm3m-altitude', title: 'M3M Altitude', developer: 'M3M', sector: 65, showListingStatus: true,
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
    areaLabel: 'Developer-listed size',
    overview: 'M3M Golf Estate SkySuites pairs elevated residences with a golf course, indoor and outdoor pools, wellness and private dining services.',
    amenities: ['9-Hole Executive Golf Course', 'Temperature-Controlled Indoor Swimming Pool', 'All-Weather Outdoor Swimming Pool', 'Rooftop Jogging Track', 'Air-Conditioned Indoor Cricket Pitch', 'Air-Conditioned Tennis & Badminton Courts', 'Spa & Wellness Centre', 'Private Mini Theatre', 'Multi-Cuisine Fine Dining Restaurant & M-Café', 'On-Demand Chef, Butler & Bartender Services'],
    homes: [{ type: 'SkySuite', area: '9,000–15,000 sq. ft.', price: 'Price on Request' }],
  },
  {
    id: 'smartworld-orchard', title: 'Smartworld Orchard', developer: 'Smartworld', sector: 61,
    areaLabel: superArea, budgetPriceInLakh: 176, textCover: true,
    listingReferenceLabel: 'Orchard Street · Reference only',
    overview: 'Smartworld Orchard offers two- and three-bedroom apartments with a clubhouse, swimming pool and generous family recreation spaces.',
    amenities: ['Swimming Pool', 'Gymnasium', 'Club House', 'Mini Theatre', 'Lounge', play, 'Banquet Hall', 'Gazebo', 'Amphitheatre'],
    homes: [
      home('2 BHK', '1,100–1,371', '1.76–2.26', 'Apartment · Super built-up area'),
      home('3 BHK', '1,398–1,800', '2.24–2.97', 'Apartment · Super built-up area'),
    ],
  },
  {
    id: 'adani-samsara-avasa', title: 'Adani Samsara Avasa', developer: 'Adani', sector: 63,
    category: 'builder-floor', heading: 'Four-bedroom residences', areaLabel: carpet, budgetPriceInLakh: 436, tag: null,
    overview: 'Adani Samsara Avasa offers four-bedroom residences with a clubhouse, terrace garden and EV charging stations.',
    amenities: [...common, play, 'EV Charging Stations', 'Terrace Garden', 'Landscaped Garden', 'Park', 'Natural Pond'],
    homes: [home('4 BHK', '1,361–2,089', '4.36–6.69')],
  },
  {
    id: 'anant-raj-ashok-estate', title: 'Anant Raj Ashok Estate', developer: 'Anant Raj', sector: '63A',
    category: 'builder-floor', heading: 'Residences and residential plots', budgetPriceInLakh: 205, tag: null,
    overview: 'Anant Raj Ashok Estate includes apartments, independent floors, villas and residential plots.',
    amenities: [...common, play, 'Landscaped Garden', 'Amphitheatre', 'Yoga and Meditation Area', 'Shopping Centre', 'Lawn Tennis Court'],
    homes: [
      { type: '2 BHK Apartment', price: 'On Request' },
      { type: '3 BHK Apartment', variant: carpet, area: '1,350–1,381 sq. ft.', price: '₹2.25–2.70 Cr' },
      { type: '3 BHK Independent Floor', variant: 'Plot area', area: '1,440–2,450 sq. ft.', price: '₹2.05–3.49 Cr' },
      { type: '4 BHK Independent Floor', variant: 'Plot area', area: '2,259–3,438 sq. ft.', price: '₹3.33–5.50 Cr' },
      { type: '2 BHK Villa', price: 'On Request' },
      { type: 'Residential Plot', variant: 'Plot area', area: '179.44–180 sq. yd.', price: '₹5.75–6.48 Cr' },
    ],
  },
  {
    id: 'birla-navya-avik-phase-1', title: 'Birla Navya Avik Phase 1', developer: 'Birla Estates', sector: '63A',
    category: 'builder-floor', heading: 'Three- and four-bedroom residences', areaLabel: carpet, budgetPriceInLakh: 370, tag: null,
    overview: 'Birla Navya Avik Phase 1 offers three- and four-bedroom residences with outdoor recreation and landscaped spaces.',
    amenities: ['Sunset Screening Hall', 'Cricket Pitch', 'Rock Climbing', 'Pet-Friendly Park', 'Basketball Court', 'Amphitheatre', 'Bamboo Groves', 'Serenity Pond'],
    homes: [
      home('3 BHK', '1,411–1,628', '3.70–4.35'),
      home('4 BHK', '2,034–3,051', '5.43–8.15'),
    ],
  },
  {
    id: 'birla-navya-anaika', title: 'Birla Navya Anaika', developer: 'Birla Estates', sector: '63A',
    category: 'builder-floor', heading: 'Independent floors', areaLabel: carpet, budgetPriceInLakh: 334, tag: null,
    overview: 'Birla Navya Anaika offers three- and four-bedroom independent floors with a clubhouse, terrace garden and family recreation spaces.',
    amenities: [...common, 'Mini Theatre', 'Lounge', play, 'Theatre', 'Terrace Garden', 'Park'],
    homes: [
      home('3 BHK', '1,261–2,495', '3.34–7.32'),
      home('4 BHK', '1,871–3,838', '5.49–11.26'),
    ],
  },
  {
    id: 'puri-the-aravallis', title: 'Puri The Aravallis', developer: 'Puri Constructions', sector: 61,
    areaLabel: 'Listed carpet area', budgetPriceInLakh: 476, tag: 'Under Construction',
    overview: 'Puri The Aravallis offers three- and four-bedroom apartments with a clubhouse, an amphitheatre and outdoor sports courts.',
    amenities: [...common, play, 'Park', 'Amphitheatre', 'Jogging Track', 'Badminton Court', 'Basketball Court'],
    homes: [
      home('3 BHK', '1,569–1,582', '4.76–4.80'),
      home('4 BHK', '1,959', '6.19'),
    ],
  },
  {
    id: 'emaar-amaris', title: 'Emaar Amaris', developer: 'Emaar', sector: 62,
    areaLabel: carpet, budgetPriceInLakh: 458, tag: null,
    overview: 'Emaar Amaris offers two- to four-bedroom apartments with a swimming pool, a park and spaces for recreation.',
    amenities: ['Swimming Pool', 'Gymnasium', 'Crèche / Day Care', 'Park', 'Banquet Hall', 'Gazebo', 'Amphitheatre', 'Jogging Track', 'Badminton Court'],
    homes: [
      home('2 BHK', '1,239–1,244', '4.58–4.60'),
      home('3 BHK', '1,450–1,942', '5.08–6.80'),
      home('4 BHK', '1,895–2,133', '6.63–7.47'),
    ],
  },
  {
    id: 'adani-samsara-vilasa-2-0', title: 'Adani Samsara Vilasa 2.0', developer: 'Adani', sector: 63,
    category: 'builder-floor', heading: 'Independent floors', areaLabel: superArea, budgetPriceInLakh: 378, tag: null,
    overview: 'Adani Samsara Vilasa 2.0 offers three- and four-bedroom independent floors with a terrace garden, a park and a jogging track.',
    amenities: [...common, play, 'Terrace Garden', 'Park', 'Gazebo', 'Amphitheatre', 'Jogging Track'],
    homes: [
      home('3 BHK', '1,800–3,150', '3.78–6.62'),
      home('4 BHK', '2,750–4,500', '5.78–9.45'),
    ],
  },
  {
    id: 'adani-samsara-ivana', title: 'Adani Samsara Ivana', developer: 'Adani', sector: 63,
    category: 'builder-floor', heading: 'Independent floors', areaLabel: carpet, budgetPriceInLakh: 570, tag: null,
    overview: 'Adani Samsara Ivana offers four-bedroom independent floors with a clubhouse, landscaped garden and EV charging stations.',
    amenities: [...common, play, 'Theatre', 'EV Charging Stations', 'Private Gardens / Balconies', 'Terrace Garden', 'Landscaped Garden'],
    homes: [home('4 BHK', '1,702', '5.70')],
  },
  {
    id: 'anant-raj-the-estate-residences', title: 'Anant Raj The Estate Residences', developer: 'Anant Raj', sector: '63A',
    heading: 'Four-bedroom apartments', areaLabel: carpet, budgetPriceInLakh: 853, tag: null,
    overview: 'Anant Raj The Estate Residences offers four-bedroom apartments with a clubhouse, mini theatre and landscaped recreation spaces.',
    amenities: [...common, 'Mini Theatre', play, 'Park', 'Banquet Hall', 'Amphitheatre', 'Jogging Track'],
    homes: [home('4 BHK', '2,042–2,586', '8.53–12.43')],
  },
  {
    id: 'tarc-ishva', title: 'TARC Ishva', developer: 'TARC Limited', sector: '63A',
    areaLabel: carpet, budgetPriceInLakh: 735, tag: null,
    overview: 'TARC Ishva offers three- and four-bedroom apartments with a clubhouse, landscaped garden and outdoor recreation spaces.',
    amenities: [...common, play, 'EV Charging Stations', 'Landscaped Garden', 'Park', 'Amphitheatre', 'Jogging Track'],
    homes: [
      home('3 BHK', '1,657–1,669', '7.35–8.32'),
      home('4 BHK', '2,157–2,246', '10.75–11.20'),
    ],
  },
  {
    id: 'conscient-elevate-reserve', title: 'Conscient Elevate Reserve', developer: 'Conscient', sector: 62,
    budgetPriceInLakh: 500, tag: null,
    overview: 'Conscient Elevate Reserve offers three- and four-bedroom apartments with a clubhouse and spaces for sports and recreation.',
    amenities: [...common, play, 'Park', 'Banquet Hall', 'Gazebo', 'Jogging Track', 'Squash Court'],
    homes: [
      { type: '3 BHK', variant: carpet, area: '1,496–2,745 sq. ft.', price: '₹5–6.50 Cr' },
      { type: '4 BHK', variant: superArea, area: '2,745–3,395 sq. ft.', price: '₹5.90–7.85 Cr' },
    ],
  },
  {
    id: 'emaar-urban-oasis', title: 'Emaar Urban Oasis', developer: 'Emaar', sector: 62,
    areaLabel: carpet, budgetPriceInLakh: 450, tag: null,
    overview: 'Emaar Urban Oasis offers three- and four-bedroom homes, including four-bedroom duplexes.',
    amenities: [...common, 'Golf Course', 'Crèche / Day Care', play, 'EV Charging Stations', 'Park', 'Natural Pond'],
    homes: [
      home('3 BHK', '1,343–3,400', '4.50–10.11'),
      home('4 BHK', '2,092–3,138', '7.61–11.16', 'Apartment & Duplex · Carpet area'),
    ],
  },
  {
    id: 'dlf-the-arbour', title: 'DLF The Arbour', developer: 'DLF', sector: 63,
    heading: 'Four-bedroom apartments', areaLabel: superArea, budgetPriceInLakh: 1264, tag: null,
    overview: 'DLF The Arbour offers four-bedroom apartments with a clubhouse, landscaped garden and jogging track.',
    amenities: [...common, 'Crèche / Day Care', play, 'EV Charging Stations', 'Landscaped Garden', 'Park', 'Jogging Track'],
    homes: [home('4 BHK', '3,950', '12.64')],
  },
  {
    id: 'signature-global-city-63a', title: 'Signature Global City 63A', developer: 'Signature Global', sector: '63A',
    category: 'builder-floor', heading: 'Independent floors', areaLabel: superArea, budgetPriceInLakh: 194, tag: null,
    overview: 'Signature Global City 63A offers two- and three-bedroom independent floors with recreation spaces and sports courts.',
    amenities: ['Swimming Pool', 'Gymnasium', play, 'Amphitheatre', 'Jogging Track', 'Basketball Court', 'Yoga & Meditation Area', 'Multipurpose Hall', 'Multipurpose Court'],
    homes: [
      home('2 BHK', '1,050–1,070', '1.94–1.98'),
      home('3 BHK', '1,305–2,114', '2.41–3.91'),
    ],
  },
  {
    id: 'trump-towers-delhi-ncr', title: 'Trump Towers Delhi NCR', developer: 'Tribeca Developers / M3M India', sector: 65,
    areaLabel: superArea, budgetPriceInLakh: 1200, tag: null,
    overview: 'Trump Towers Delhi NCR offers three- and four-bedroom apartments with a clubhouse, swimming pool and dining facilities.',
    amenities: [...common, 'Crèche / Day Care', play, 'Banquet Hall', 'Yoga & Meditation Area', 'Aerobics Centre', 'Restaurant'],
    homes: [
      home('3 BHK', '3,525', '12'),
      home('4 BHK', '4,550–6,050', '15.49–20.60'),
    ],
  },
  {
    id: 'oberoi-three-sixty-north', title: 'Oberoi Three Sixty North', developer: 'Oberoi Realty', sector: 58,
    areaLabel: superArea, budgetPriceInLakh: 1960, tag: null,
    overview: 'Three Sixty North is a residential development with a clubhouse, landscaped gardens and outdoor sports facilities.',
    amenities: ['Swimming Pool', 'Clubhouse', play, 'Landscaped Garden', 'Jogging Track', 'Basketball Court', 'Shopping Centre', 'Lawn Tennis Court', 'Cafeteria'],
    homes: [
      home('4 BHK', '5,600', '19.60'),
      home('5 BHK', '8,500', '29.75'),
    ],
  },
  {
    id: 'm3m-brabus', title: 'BRABUS Residences by M3M', developer: 'M3M', sector: 58,
    heading: 'Branded residences', areaLabel: 'Super area', budgetPriceInLakh: 2000, tag: null, illustration: true,
    overview: 'BRABUS Residences by M3M is a branded residential development in Sector 58, Gurugram, with four- and five-bedroom residences.',
    amenities: ['BRABUS Eden Club', 'Private Lounges & Boardrooms', 'Temperature-Controlled Pool', 'Children’s Splash Area', 'Spa & Massage Rooms', 'Concierge & Butler Service', 'Fine Dining', 'Landscaped Groves & Walking Trails', 'Yoga & Sports Areas', 'Gymnasium'],
    homes: [
      { type: '4 BHK Elite', area: '5,000 sq. ft.', price: 'From ₹20 Cr*' },
      { type: '5 BHK Elite', area: '6,000 sq. ft.', price: 'From ₹24 Cr*' },
      { type: '5 BHK Large Elite', area: '7,000 sq. ft.', price: 'From ₹28 Cr*' },
    ],
  },
  {
    id: 'max-estates-the-bungalows', title: 'Max Estates The Bungalows', developer: 'Max Estates', sector: 59,
    heading: 'Four-bedroom residences', areaLabel: superArea, budgetPriceInLakh: 1462, tag: null,
    overview: 'The Bungalows features four-bedroom residences arranged around landscaped gardens and shared wellness and recreation spaces.',
    amenities: [...common, play, 'Private Gardens / Balconies', 'Landscaped Garden', 'Banquet Hall', 'Jogging Track', 'Cycling Track'],
    homes: [home('4 BHK', '5,041', '14.62')],
  },
  {
    id: 'godrej-verano', title: 'Godrej Verano', developer: 'Godrej Properties', sector: '60 and 63A',
    areaLabel: 'Indicative size', budgetPriceInLakh: 480, tag: null,
    overview: 'Godrej Verano offers three- to five-bedroom residences with clubhouse, pool and outdoor recreation facilities.',
    amenities: ['50,000 sq. ft. Clubhouse', 'Olympic Lap Pool', 'Kids’ Splash Lagoon', 'Tennis & Squash Courts', 'Gymnasium', 'Aroma Botanical Park', 'Multipurpose Hall', 'Outdoor Amphitheatre'],
    homes: [
      { type: '3 BHK', area: '2,150 sq. ft.', price: 'From ₹4.80 Cr + Charges' },
      { type: '3 BHK + Staff', area: '2,575 sq. ft.', price: 'On Request' },
      { type: '4 BHK + Staff', area: '2,950 sq. ft.', price: 'On Request' },
      { type: '5 BHK + Staff', area: '3,900 sq. ft.', price: 'On Request' },
    ],
  },
  {
    id: 'dlf-the-aureva', title: 'DLF The Aureva', developer: 'DLF', sector: 63,
    heading: 'Retirement residences', areaLabel: superArea, budgetPriceInLakh: 1236, tag: null,
    overview: 'DLF The Aureva is a retirement community with four-bedroom residences and shared wellness facilities. Enquire for availability.',
    amenities: [...common, 'Private Gardens / Balconies', 'Landscaped Garden', 'Shopping Centre', 'Restaurant', 'Cafeteria', 'Multipurpose Court'],
    homes: [home('4 BHK', '4,121', '12.36')],
  },
  {
    id: 'sobha-crescent', title: 'Sobha Crescent', developer: 'Sobha', sector: '63A',
    areaLabel: 'Listed carpet area', budgetPriceInLakh: 586, tag: null,
    overview: 'Sobha Crescent offers three- and four-bedroom apartments with landscaped gardens and recreation spaces.',
    amenities: ['Swimming Pool', 'Gymnasium', 'Lounge', play, 'Landscaped Garden', 'Park', 'Natural Pond', 'Gazebo', 'Skating Rink'],
    homes: [
      home('3 BHK', '1,270–1,495', '5.86–6.90'),
      home('4 BHK', '1,520–1,694', '6.87–7.64'),
    ],
  },
  {
    id: 'anant-raj-the-estate-one', title: 'Anant Raj The Estate One', developer: 'Anant Raj', sector: '63A',
    overview: 'The Estate One is a residential development within the Anant Raj Estate township with three- and four-bedroom homes and dedicated staff accommodation.',
    tag: null, amenities: ['Clubhouse', 'Retail Amenities'],
    homes: [
      { type: '3 BHK + Staff', price: 'On Request' },
      { type: '4 BHK + Staff', price: 'On Request' },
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

export const golfData = [...golfReady, ...researchedGolfProjects]

export function golfProject(data, enquiryUrl) {
  const evidence = golfEvidence[data.id]
  const project = residentialProject({
    ...data, sector: evidence?.sector ?? data.sector, tag: evidence?.status ?? null,
    imageLocation: 'golf-course-extension-road', contain: true,
  }, enquiryUrl)
  const overview = project.sections[0]
  if (data.listingReferenceLabel && !data.textCover) {
    project.listingReferenceLabel = data.listingReferenceLabel
    project.sections = project.sections.filter(section => section.group !== 'Amenities' || section.features?.length)
      .map(section => ({ ...section, previewLabel: data.listingReferenceLabel }))
    if (!project.sections.some(section => section.group === 'Amenities')) delete project.sections[0].next
  }
  if (data.showListingStatus && project.tag) project.cardLocation += ' · ' + project.tag
  if (data.heading) overview.title = data.heading
  const readyUnverified = evidence?.verification?.startsWith('Reported ready')
  if (evidence) {
    overview.features = [...overview.features, readyUnverified ? 'Reported ready · confirm occupancy' : evidence.status || 'Confirm phase and possession'];
    if (evidence.rera) overview.features.push('RERA ' + evidence.rera)
    if (evidence.possessionDate) overview.features.push('Possession · ' + evidence.possessionDate)
    if (evidence.verification && evidence.verification !== 'Partial — see sources and phase notes') overview.note = evidence.verification
    if (evidence.sources.length) overview.link = { label: 'Project reference', href: evidence.sources[0] }
  }
  if (data.textCover) {
    if (data.listingReferenceLabel) {
      project.listingImage = project.image
      project.listingReferenceLabel = data.listingReferenceLabel
    }
    project.textCover = true
    project.image = undefined
    project.sections = project.sections.filter(section => section.group !== 'Amenities' || section.features?.length)
      .map(section => ({ ...section, image: undefined }))
    if (project.sections.length && !project.sections.some(section => section.group === 'Amenities')) delete project.sections[0].next
  }
  project.sector = evidence?.sector ?? data.sector
  project.microMarket = 'Golf Course Extension Road'
  return project
}
