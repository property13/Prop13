// Renderings from Krisumi’s Waterside Residences and The Forest Reserve galleries.
const amenities = [
  ['Waterscapes', 'main-pool', 'Water you can walk, swim and play in',
    ['Pool Bar', 'Waterscape', 'Kid’s Stream', 'Kid’s Water Park', 'Mist Pond', 'Source Fountain']],
  ['Recreation', 'kids-stream', 'Spaces for every age',
    ['Kid’s Play Area', 'Amphitheatre', 'Multipurpose Hall', 'Outdoor Gazebo', 'Resting Place']],
  ['Exclusive to the Forest Reserve', 'gym', 'On the ground floor of the tower',
    ['Lap Pool', 'PDR Dining', 'Gym']],
  ['Landscape', 'bamboo-garden', 'Strolling gardens inspired by Japanese forests',
    ['Central Landscape Courtyard', 'Yoga Deck', 'Bamboo Garden', 'Forest Resting Spaces', 'Lake']],
]

const rooms = [
  ['Living Room', 'living-room', 'Living Room', ['Corner seating', 'Dining area', 'Sheer curtains']],
  ['Bedrooms', 'bedroom', 'Bedrooms', ['Full-height window', 'Bedside lighting', 'Panelled headboard']],
  ['Kitchen', 'kitchen', 'Kitchen', ['Parallel counters', 'Overhead storage', 'Under-cabinet lighting']],
  ['Bathrooms'], ['Balcony', 'balcony', 'Balcony', ['Outdoor seating', 'Glass railing']],
  ['Floor Plan'],
]
const overview = [
  ['The lake', 'lake'], ['Approach', 'approach'], ['Entrance', 'entrance'],
]


const photo = file => file && '/properties/dwarka-expressway/krisumi-waterside-residences/krisumi-waterside-residences-' + file + '.jpg'

export const waterside = {
  id: 'krisumi-waterside-residences', title: 'Krisumi Waterside Residences',
  category: 'high-rise', subtitle: 'Krisumi City · Gurugram',
  price: 'Price on request', image: '/properties/dwarka-expressway/krisumi-waterside-residences/krisumi-waterside-residences-cover.png',
  sections: [
    ...overview.map(([title, file]) => ({
      title, image: photo(file),
      text: 'Explore the residences from the water’s edge, along the tree-lined approach and through the entrance.',
      next: 'Explore amenities',
    })),
    ...amenities.map(([label, file, title, features]) => ({
      group: 'Amenities', label, sub: label, image: photo(file), title, features,
    })),
    ...['3 BHK', '4 BHK'].flatMap(group => rooms.map(([label, file, title, features]) => ({
      group, label, sub: group + ' residences', image: photo(file), title: title || label,
      features, caption: true,
      note: file ? 'Illustrative rendering. Features shown may vary by layout.' :
        'Awaiting the ' + group + ' ' + (label === 'Floor Plan' ? 'floor plan.' : 'bathroom images and specifications.'),
    }))),
  ],
}
