const waterfall = {
  id: 'krisumi-waterfall-residences',
  title: 'Krisumi Waterfall Residences',
  location: 'Sector 36A, Gurugram',
  image: '/properties/dwarka-expressway/krisumi-waterfall-residences/krisumi-waterfall-residences-cover.jpg',
  overview: 'Japanese-inspired gardens and a waterfall courtyard connect the three residential towers of Phase I.',
  highlights: ['Phase I · 3 towers', '2 & 3 BHK residences'],
  amenities: ['Waterfall Courtyard', 'Infinity Edge Pool', 'Japanese Tea Garden', 'Fine Dining Club',
    'Spa & Wellness Studio', 'Indoor Squash Courts', 'Mini Theatre Lounge', 'Sky Viewing Deck'],
  homes: [
    { type: '2 BHK', area: 'Indicative size · 1,448–1,978 sq. ft.', price: '₹3.62 Cr* onwards' },
    { type: '3 BHK', area: 'Indicative size · 2,538–2,950 sq. ft.', price: '₹4.65 Cr* onwards' },
  ],
}

const greens = {
  id: 'emaar-gurgaon-greens',
  title: 'Emaar Gurgaon Greens',
  location: 'Sector 102, Gurugram',
  image: '/properties/dwarka-expressway/emaar-gurgaon-greens/emaar-gurgaon-greens-cover.jpg',
  overview: 'Landscaped courtyards, a rose garden and a jogging track surround the central greens. The clubhouse and swimming pool offer space to gather and unwind.',
  highlights: ['3 BHK + Utility', 'Duplex Penthouse'],
  tag: 'Resale',
  amenities: ['Water Body Feature', 'Clubhouse and Recreational Centre', 'Swimming Pool', 'Central Greens',
    'Jogger’s Park', 'Jogging Track', 'Rose Garden', 'Sports Facilities'],
  homes: [
    { type: '3 BHK + Utility', area: '1,650 sq. ft.', price: 'On Request' },
    { type: 'Duplex Penthouse', area: '3,200 sq. ft.', price: 'On Request' },
  ],
}

const heritage = {
  id: 'conscient-heritage-max',
  title: 'Conscient Heritage Max',
  location: 'Sector 102, Gurugram',
  // The supplied entrance is signed Habitat 102. Keep this layout preview out of production.
  preview: import.meta.env.DEV ? '/src/properties/dwarka-expressway/habitat-102/habitat-102-reference.png' : null,
  overview: 'Three- and four-bedroom homes share a landscaped park, a terrace garden and a clubhouse. A jogging track and swimming pool provide space for daily exercise.',
  highlights: ['3 & 4 BHK residences', 'Dwarka Expressway'],
  amenities: ['Swimming Pool', 'Gymnasium', 'Clubhouse', 'Children’s Play Area', 'Terrace Garden',
    'Park', 'Banquet Hall', 'Amphitheatre', 'Jogging Track'],
  budgetPriceInLakh: 261,
  homes: [
    { type: '3 BHK', area: 'Super built-up area · 1,870–2,149 sq. ft.', price: '₹2.61–3 Cr + charges' },
    { type: '4 BHK', area: 'Super built-up area · 2,475–2,860 sq. ft.', price: '₹3.46–3.99 Cr + charges' },
  ],
}

export function residenceCollections(enquiryUrl) {
  return [waterfall, greens, heritage].map(data => {
    const { id, title, location, homes, tag, preview } = data
    const image = data.image || preview
    const textCover = !image
    const previewLabel = preview && 'Habitat 102 · Reference only'
    const visual = { image, illustration: Boolean(data.image), previewLabel }
    return {
      id, title, category: 'high-rise', subtitle: location, cardLocation: location, image, tag, textCover, previewLabel,
      price: homes[0].price, budgetPriceInLakh: data.budgetPriceInLakh,
      contact: { label: 'Enquire on WhatsApp', href: enquiryUrl(title) },
      sections: [
        { ...visual, title: 'High-rise residences', text: data.overview, features: data.highlights, next: 'Explore amenities' },
        { ...visual, group: 'Amenities', title, features: data.amenities },
        ...homes.map(home => ({
          ...visual, group: home.type, title, homes: [home],
          note: tag ? 'Resale · Confirm current availability and pricing.' : 'Indicative pricing. Please confirm current rates and availability.',
        })),
      ],
    }
  })
}
