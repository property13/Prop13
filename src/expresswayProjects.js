const pool = 'M6 16V5a2 2 0 0 1 4 0m4 11V5a2 2 0 0 1 4 0M6 9h8m-8 4h8M2 17q2-2 5 0t5 0 5 0 5 0M2 21q2-2 5 0t5 0 5 0 5 0'
const leaf = 'M4 20 15 9M6 18C0 4 15 7 21 3c0 12-5 19-15 15Z'
const house = 'M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7'
const garden = '/properties/dwarka-expressway/godrej-vrikshya/godrej-vrikshya-cover.png'
const highlights = [
  { label: '800+ Trees', icon: leaf },
  { label: 'Resort-Style Living', icon: house },
  { label: 'Olympic-Length Infinity-Edge Pool', icon: pool },
]

export const vrikshya = {
  id: 'godrej-vrikshya', title: 'Godrej Vrikshya', developer: 'Godrej Properties',
  category: 'high-rise', subtitle: 'Sector 103, Gurugram', cardLocation: 'Sector 103, Gurugram',
  image: garden,
  sections: [
    { title: 'Living among the trees', image: garden, amenities: highlights,
      text: 'At Godrej Vrikshya, contemporary residential towers overlook green spaces designed for resort-style living.',
      next: 'Explore amenities' },
    { group: 'Amenities', title: 'Green spaces and recreation', image: garden, amenities: highlights },
    { group: 'Residences', title: 'High-rise homes', sub: 'Godrej Properties', image: garden,
      text: 'The residences in Sector 103, Gurugram, bring contemporary architecture into a landscape of more than 800 trees.' },
    { group: 'Gallery', title: 'Godrej Vrikshya', image: garden, contain: true },
  ],
}

const facilities = [
  ['Olympic Pool', 'Olympic-sized pool with deck lounge.', pool],
  ['Landscaped Gardens', 'Curated flora and water features.', leaf],
  ['Wellness & Spa', 'Luxury spa and fitness centre.', 'M12 20Q1 19 2 8q10 1 10 12Q23 19 22 8q-10 1-10 12M7 9l5-7 5 7'],
  ['Sports Courts', 'Tennis, badminton and basketball.', 'M3 3h18v18H3zM3 7h18M3 17h18M12 3v18M3 12h18'],
  ['Fine Dining', 'In-house restaurants and cafés.', 'M4 3v6q3 4 6 0V3M7 3v18M19 21V3q-5 3-5 11h5'],
  ['Smart Security', '24/7 surveillance and concierge.', 'M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM8 12l3 3 5-6'],
  ['Luxury Clubhouse', 'Multipurpose premium clubhouse.', house],
  ['Kids Zone', 'Safe play areas and activities.', 'M4 21V8l5-5 5 5v4H4m5 0v9m-5-5h5m5-4c0 6 4 8 8 8M2 21h9'],
].map(([label, description, icon]) => ({ label, description, icon }))

export function delphineDetails(project) {
  const image = '/properties/dwarka-expressway/central-park-delphine/central-park-delphine-cover.png'
  const location = 'Sector 104, Gurugram'
  return {
    ...project, image, developer: 'Central Park', cardLocation: location, customSections: true,
    subtitle: 'Central Park · Sector 104, Gurugram · Dwarka Expressway',
    sections: [
      { title: 'Contemporary luxury living', image, sub: location, next: 'Explore amenities',
        text: 'Central Park Delphine pairs contemporary architecture with landscaped gardens, a wellness centre and spaces for dining and recreation.' },
      { group: 'Amenities', title: 'Life at Delphine', image, amenities: facilities },
      { group: 'Residences', title: 'Luxury apartments', image, text: project.desc, features: [project.specs], facts: true },
      { group: 'Location', title: location, image, sub: 'Dwarka Expressway', text: 'Central Park Delphine is located along Dwarka Expressway in Sector 104, Gurugram.' },
      { group: 'Gallery', title: project.title, image, contain: true },
      ...project.sections.map((photo, i) => ({
        group: 'Gallery', title: 'Delphine · ' + (i + 1), image: photo.image, onImageError: photo.onImageError, contain: true,
      })),
    ],
  }
}

const plotFields = ['Plot Sizes', 'Plot Dimensions', 'Facing Options', 'Plot Availability', 'Pricing', 'Payment Plan']
export function oliveGreens(whatsapp, details = {}) {
  const imageBase = '/properties/dwarka-expressway/m2k-olive-greens/m2k-olive-greens-'
  const image = imageBase + 'cover.png'
  const address = 'Sector 104, Gurugram'
  const message = 'Hi, I am interested in M2K Olive Greens in Sector 104. Please share current availability and pricing for residential plots and 3 BHK independent floors.'
  const features = plotFields.filter(key => details[key] != null && details[key] !== '').map(key => key + ' · ' + details[key])
  const cover = { image, contain: true, illustration: true, aspectRatio: '601 / 446' }
  const plan = { image: imageBase + 'masterplan.png', contain: true }
  return {
    id: 'm2k-olive-greens', title: 'M2K Olive Greens', category: 'plots', developer: 'M2K',
    image, subtitle: address, cardLocation: address,
    contact: { label: 'Enquire on WhatsApp', href: whatsapp + '?text=' + encodeURIComponent(message) },
    sections: [
      { ...cover, title: 'Residential plots and independent floors', next: 'Explore Masterplan',
        text: 'M2K Olive Greens is a plotted community in Sector 104. M2K Olive Green Floors is a separately registered development of independent floors within the community.' },
      { ...plan, group: 'Masterplan', interactive: true, title: 'Residential layout',
        features: ['Planned Residential Plots', 'Organised Internal Roads', 'Landscaped Green Spaces', 'Dedicated Recreational Areas', 'Community Spaces', 'Planned Entry and Exit Points'] },
      ...(features.length ? [{ ...plan, group: 'Plot Details', title: 'Plot Details', features }] : []),
      { ...cover, group: 'Amenities', title: 'Amenities listed for Olive Green Floors', features: [
        'Swimming Pool', 'Gymnasium', 'Clubhouse', 'Mini Theatre', 'Crèche / Day Care', 'Children’s Play Area',
        'Landscaped Garden', 'Banquet Hall', 'Gazebo',
      ] },
      { ...cover, group: 'Independent Floors', title: 'M2K Olive Green Floors',
        homes: [{ type: '3 BHK', variant: '3 BHK Independent Floor · Carpet area', area: '745–833 sq. ft.', price: '₹1.85–2.07 Cr + Charges' }],
        features: ['Promoter-declared completion · December 2029'],
        note: 'Indicative listing price. Confirm current charges and availability.',
        link: { label: 'Haryana RERA registration', href: 'https://haryanarera.gov.in/view_project/view_certificate/MTgwNQ%3D%3D' } },
      { ...plan, group: 'Location', title: address, sub: 'M2K Olive Greens',
        text: 'The masterplan shows the community’s entry and exit points and the internal roads connecting the plots.' },
    ],
  }
}
export function westerlies(enquiryUrl) {
  const title = 'Experion The Westerlies'
  const image = '/properties/dwarka-expressway/experion-the-westerlies/experion-the-westerlies-cover.jpg'
  const visual = { image, illustration: true, aspectRatio: '3 / 2' }
  return {
    id: 'experion-the-westerlies', title, image, developer: 'Experion', category: 'plots',
    subtitle: 'Dwarka Expressway, Gurugram', cardLocation: 'Dwarka Expressway, Gurugram',
    contact: { label: 'Enquire on WhatsApp', href: enquiryUrl('residential plots at ' + title) },
    sections: [
      { ...visual, title: 'Residential plots', sub: 'Experion', next: 'Explore amenities',
        text: 'The Westerlies is a premium plotted development next to the Delhi Green Reserve Zone. Landscaped spaces connect a yoga zone, an amphitheatre and a children’s play area.' },
      { ...visual, group: 'Amenities', title, features: [
        '100% Power Backup (T&C Apply)', 'Provision for Schools & Nursing Home', 'Yoga Zone',
        'Amphitheatre', 'Kids’ Play Area', 'Reflexology Footpath', 'Adjacent to Delhi Green Reserve Zone',
        'Connectivity to Delhi through a 75-Meter-Wide Road',
      ] },
      { ...visual, group: 'Plot Details', title: 'Residential plots', sub: title,
        text: 'A 75-metre-wide road connects the development to Delhi. Contact Property Gallery for current plot sizes, pricing and availability or to arrange a site visit.' },
    ],
  }
}

export function diplomaticGreens(enquiryUrl) {
  const title = 'Puri Diplomatic Greens'
  const image = '/properties/dwarka-expressway/puri-diplomatic-greens/puri-diplomatic-greens-cover.jpg'
  const visual = { image, illustration: true, contain: true, aspectRatio: '4 / 3' }
  const note = 'Indicative pricing. Please confirm current rates and availability.'
  return {
    id: 'puri-diplomatic-greens', title, image, developer: 'Puri Constructions', category: 'high-rise',
    subtitle: 'Dwarka Expressway, Gurugram', cardLocation: 'Dwarka Expressway, Gurugram',
    price: '₹2.98–4.53 Cr + Charges', budgetPriceInLakh: 298,
    contact: { label: 'Enquire on WhatsApp', href: enquiryUrl(title) },
    sections: [
      { ...visual, title: 'Luxury residences', sub: 'Puri Constructions', next: 'Explore amenities',
        text: 'Puri Diplomatic Greens offers three- and four-bedroom apartments and five-bedroom duplexes. Residents share a clubhouse, swimming pool and landscaped gardens.' },
      { ...visual, group: 'Amenities', title, features: [
        'Swimming Pool', 'Gymnasium', 'Clubhouse', 'Lounge', 'Children’s Play Area',
        'Private Gardens / Balconies', 'Terrace Garden', 'Landscaped Garden', 'Park',
      ] },
    ],
    configurations: [
      { ...visual, type: '3 BHK', text: 'Apartment', areaLabel: 'Super built-up area',
        area: '1,700–2,215 sq. ft.', price: '₹2.98–4.53 Cr + Charges', note },
      { ...visual, type: '4 BHK', text: 'Apartment', areaLabel: 'Super built-up area',
        area: '2,950–4,500 sq. ft.', price: '₹5.16–9.20 Cr + Charges', note },
      { ...visual, type: '5 BHK Duplex', areaLabel: 'Built-up area',
        area: '8,000 sq. ft.', price: '₹16.99–17 Cr + Charges', note },
    ],
  }
}
