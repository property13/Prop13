// Renderings from Krisumi’s Waterside Residences and The Forest Reserve galleries.
const amenities = [
  ['Waterscapes', 'MAIN-POOL-1', 'Water you can walk, swim and play in',
    ['Pool Bar', 'Waterscape', 'Kid’s Stream', 'Kid’s Water Park', 'Mist Pond', 'Source Fountain']],
  ['Recreation', 'KIDS-STREAM-1', 'Spaces for every age',
    ['Kid’s Play Area', 'Amphitheatre', 'Multipurpose Hall', 'Outdoor Gazebo', 'Resting Place']],
  ['Exclusive to the Forest Reserve', 'gym-for-forest', 'On the ground floor of the tower',
    ['Lap Pool', 'PDR Dining', 'Gym']],
  ['Landscape', 'BAMBOO-GARDEN', 'Strolling gardens inspired by Japanese forests',
    ['Central Landscape Courtyard', 'Yoga Deck', 'Bamboo Garden', 'Forest Resting Spaces', 'Lake']],
]

const rooms = [
  ['Living Room', 'LIVING-ROOM', 'Living Room', ['Corner seating', 'Dining area', 'Sheer curtains']],
  ['Bedrooms', 'waterside-residences-bedroom', 'Bedrooms', ['Full-height window', 'Bedside lighting', 'Panelled headboard']],
  ['Kitchen', 'waterside-residences-kitchen', 'Kitchen', ['Parallel counters', 'Overhead storage', 'Under-cabinet lighting']],
  ['Bathrooms'], ['Balcony', 'waterside-residences-balcony', 'Balcony', ['Outdoor seating', 'Glass railing']],
  ['Floor Plan'],
]
const overview = [
  ['The lake', 'LAKE'], ['Approach', 'waterside-residence-gallery2'], ['Entrance', 'waterside-residence-gallery1'],
]


const photo = file => file && '/krisumi/' + file + '.jpg'

export const waterside = {
  id: 'krisumi-waterside-residences', title: 'Krisumi Waterside Residences',
  category: 'high-rise', subtitle: 'Krisumi City · Gurugram',
  price: 'Price on request', image: '/Project/Krisumi_waterside.png',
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
