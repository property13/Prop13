const image = '/properties/dwarka-expressway/emaar-imperial-gardens/emaar-imperial-gardens-cover.png'
const location = 'Sector 102, Gurugram'
const brochure = 'https://www.emaargurgaon.com/residential-brochures/Imperial-Gardens.pdf'
const pool = 'M6 16V5a2 2 0 0 1 4 0m4 11V5a2 2 0 0 1 4 0M6 9h8m-8 4h8M2 17q2-2 5 0t5 0 5 0 5 0M2 21q2-2 5 0t5 0 5 0 5 0'

export const imperialGardens = {
  id: 'emaar-imperial-gardens',
  title: 'Emaar Imperial Gardens',
  category: 'high-rise',
  developer: 'Emaar',
  subtitle: location,
  cardLocation: location,
  image,
  sections: [
    {
      title: 'High-rise residences', image,
      text: 'Emaar Imperial Gardens offers 3 BHK apartments in Sector 102, Gurugram.',
      next: 'Explore amenities',
    },
    {
      group: 'Amenities', title: 'Community amenities', image,
      amenities: [
        { label: 'Swimming Pool', icon: pool },
        { label: 'Tennis and Badminton Courts', icon: 'M3 3h18v18H3zM3 7h18M3 17h18M12 3v18M3 12h9m0 0h9' },
        { label: 'Kids’ Play Area', icon: 'M4 21V8l5-5 5 5v4H4m5 0v9m-5-5h5m5-4c0 6 4 8 8 8M2 21h9' },
        { label: '5 KVA Power Back-up per Apartment', icon: 'M14 2 5 14h6l-1 8 9-12h-6z' },
        { label: 'Perimeter Security', icon: 'M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM8 12l3 3 5-6' },
        { label: 'Clubhouse', icon: 'M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7' },
        { label: 'Kids’ Pool', icon: pool },
        { label: 'Culture Centre', icon: 'M2 8 12 2l10 6zM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20' },
        { label: 'Jogging Track', icon: 'M17 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 11l3-4 5 1 3 5h5M13 8l-3 6 5 3v5M10 14l-3 5H2' },
      ],
    },
    ...[['Living Room', 'living-room'], ['Dining Area', 'dining-room'], ['Bedroom', 'bedroom']].map(([title, file]) => ({
      group: '3 BHK', title, caption: true, image: '/properties/dwarka-expressway/emaar-imperial-gardens/emaar-imperial-gardens-' + file + '.jpg',
      note: 'Sample apartment from the Imperial Gardens brochure. Furnishings may vary.',
      link: { href: brochure + '#page=18', label: 'View brochure' },
    })),
    {
      group: '3 BHK', title: 'Kitchen', caption: true, image: '/properties/dwarka-expressway/emaar-imperial-gardens/emaar-imperial-gardens-kitchen.jpg',
      contain: true, note: 'Kitchen from a 3 BHK listing at Imperial Gardens. Fittings vary by apartment.',
      link: { href: 'https://www.squareyards.com/sale/3-bhk-flat-in-emaar-imperial-gardens-gurgaon', label: 'Square Yards' },
    },
    {
      group: '3 BHK', title: 'Floor Plan', caption: true, image: '/properties/dwarka-expressway/emaar-imperial-gardens/emaar-imperial-gardens-floor-plan.png',
      contain: true, note: 'Typical 3 BHK layout. See the project brochure for other layouts.',
      link: { href: brochure + '#page=16', label: 'View full plan' },
    },
  ],
}
