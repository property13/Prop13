export const HERO_IMG = '/properties/shared/shared-living-room/shared-living-room-hero.png';
const EXP_IMG = '/properties/dwarka-expressway/experion-emerelle-reserve/experion-emerelle-reserve-legacy-cover.png';
const ALI_IMG = '/properties/alibaug/alibaug-estates/alibaug-estates-cover.png';
const DEL_IMG = '/properties/delhi/delhi-skyline/delhi-skyline-cover.png';
const MUM_IMG = '/properties/mumbai/dlf-luxury-apartments/dlf-luxury-apartments-cover.png';

export const PROJECTS = [
  {
    id: 'experion',
    category: 'high-rise',
    title: 'Experion Emerelle Reserve',
    subtitle: 'Experion Developers · Sector 88A, Gurgaon',
    price: '₹3.50 Cr Onwards',
    specs: '3, 3.5 & 4 BHK Luxury Apartments',
    configurations: ['3 BHK', '3.5 BHK', '4 BHK'].map(type => ({ type })),
    desc: 'Premium high-rise living with world-class architecture, expansive green landscapes, and elite connectivity in Sector 88A Gurgaon.',
    image: EXP_IMG,
    tag: 'Ready To Move',
    sections: [
      {
        title: 'Experion Emerelle Reserve',
        sub: 'Sector 88A Gurgaon · Luxury Living',
        text: 'Experience unmatched sophistication with expansive green views, ultra-modern amenities, and bespoke architectural mastery designed for elite lifestyles.',
        image: '/properties/dwarka-expressway/experion-emerelle-reserve/experion-emerelle-reserve-entrance.jpg',
      },
      {
        group: 'Architecture', title: 'Grand Architecture',
        sub: 'Iconic Towers & Facade',
        text: 'Striking geometric design and high-rise structural brilliance that commands the Sector 88A skyline with effortless elegance.',
        image: '/properties/dwarka-expressway/experion-emerelle-reserve/experion-emerelle-reserve-playroom.jpg',
      },
      {
        group: 'Amenities', title: 'World-Class Amenities',
        sub: 'Clubhouse, Pools & Wellness',
        text: 'Equipped with Olympic-length swimming pools, state-of-the-art gymnasiums, sports arenas, and dedicated yoga sanctuaries.',
        image: EXP_IMG,
      },
    ],
  },
  {
    id: 'alibaug',
    category: 'villas',
    title: 'Alibaug Estates',
    subtitle: 'Resort Living · Alibaug, Maharashtra',
    price: '₹5.20 Cr Onwards',
    specs: 'Luxury Villas & Convention Centre',
    desc: 'A sprawling convention centre spread across 1,50,000 sq. ft. equipped with exotic resort-style pools, sunken bars, and themed spas.',
    image: ALI_IMG,
    tag: 'Ready To Move',
    sections: [
      {
        title: 'Alibaug Estates',
        sub: 'Coastal Resort Living',
        text: 'Sprawling convention spaces and private resort villas surrounded by serene coastal greens and bespoke water features.',
        image: ALI_IMG,
      },
      {
        group: 'Amenities', title: 'Private Lagoon & Pools',
        sub: 'Exotic Water Features',
        text: 'Sunken bars, infinity pools, and tropical landscaping crafted to offer a permanent vacation vibe.',
        image: HERO_IMG,
      },
    ],
  },
  {
    id: 'delhi',
    category: 'high-rise',
    title: 'Delhi Skyline',
    subtitle: 'Metropolitan · Central Delhi NCR',
    price: '₹4.80 Cr Onwards',
    specs: 'Penthouses & High-Rise Apartments',
    desc: 'High-rise architectural masterpieces featuring striking geometric design, elite urban convenience, and panoramic views in the capital.',
    image: DEL_IMG,
    tag: 'Rera Approved',
    sections: [
      {
        title: 'Delhi Skyline',
        sub: 'Capital Metropolitan Living',
        text: 'Uncompromised luxury right in the heart of Delhi NCR with seamless connectivity and breathtaking panoramic views.',
        image: DEL_IMG,
      },
      {
        group: 'Interiors', title: 'Elite Urban Interiors',
        sub: 'Bespoke Craftsmanship',
        text: 'Italian marble flooring, designer fittings, and expansive balconies engineered for modern connoisseurs.',
        image: HERO_IMG,
      },
    ],
  },
  {
    id: 'dlf',
    category: 'high-rise',
    title: 'DLF Luxury Apartments',
    subtitle: 'DLF Limited · Andheri West, Mumbai',
    price: '₹2.90 Cr Onwards',
    specs: '3 & 4 BHK (1,126 - 2,534 Sq. Ft.)',
    configurations: ['3 BHK', '4 BHK'].map(type => ({ type })),
    desc: 'Sprawling luxury residences featuring exclusive clubhouses with swimming pools, gymnasiums, and 80% dedicated open green spaces.',
    image: MUM_IMG,
    tag: 'Under Construction',
    sections: [
      {
        title: 'DLF Luxury Apartments',
        sub: 'Andheri West, Mumbai',
        text: 'Sprawling luxury residences offering prime connectivity, elite clubhouses, and 80% dedicated open green spaces in Mumbai.',
        image: MUM_IMG,
      },
      {
        group: 'Amenities', title: 'Exclusive Clubhouse',
        sub: 'Recreation & Social Spaces',
        text: 'A vibrant community hub featuring multi-cuisine dining, indoor sports arenas, and private screening rooms.',
        image: HERO_IMG,
      },
    ],
  },
  {
    id: 'smart-world-sky-arc',
    category: 'high-rise',
    title: 'Smart World Sky Arc',
    subtitle: 'Smart World · Sector 69, Gurugram',
    price: 'Price on request',
    specs: '3, 3.5 & 4.5 BHK · 2,355–3,270 sq. ft.',
    configurations: ['3 BHK', '3.5 BHK', '4.5 BHK'].map(type => ({ type })),
    desc: 'Luxury apartments in Sector 69, Gurugram, with a clubhouse, rooftop jogging track, and infinity pool.',
    image: '/properties/gurugram-sector-69/smart-world-sky-arc/smart-world-sky-arc-cover.png',
    tag: 'Under Construction',
    sections: [
      {
        title: 'Smart World Sky Arc',
        sub: 'Sector 69, Gurugram · Luxury Apartments',
        text: 'Explore 3, 3.5 and 4.5 BHK residences near Golf Course Extension Road.',
        image: '/properties/gurugram-sector-69/smart-world-sky-arc/smart-world-sky-arc-cover.png',
      },
    ],
  },
];

const SHOWCASE_IMAGE_NAMES = {
  experion: 'properties/dwarka-expressway/experion-emerelle-reserve/experion-emerelle-reserve-showcase',
  alibaug: 'properties/alibaug/alibaug-estates/alibaug-estates-showcase',
  delhi: 'properties/delhi/delhi-skyline/delhi-skyline-showcase',
  dlf: 'properties/mumbai/dlf-luxury-apartments/dlf-luxury-apartments-showcase',
};

export const SHOWCASE_PROJECTS = PROJECTS.slice(0, 4).map((project) => ({
  ...project,
  showcaseImage: `${import.meta.env.BASE_URL}${SHOWCASE_IMAGE_NAMES[project.id]}.jpg`,
}));

export const PROJECT_CATEGORIES = [
  { id: 'builder-floor', title: 'Builder Floor', image: SHOWCASE_PROJECTS[0].showcaseImage, fallback: EXP_IMG },
  { id: 'high-rise', title: 'High Rise', image: `${import.meta.env.BASE_URL}properties/shared/segments/high-rise-towers.jpg`, fallback: MUM_IMG },
  { id: 'plots', title: 'Plots', image: `${import.meta.env.BASE_URL}properties/shared/segments/plots-cover.jpg` },
  { id: 'villas', title: 'Villas', image: SHOWCASE_PROJECTS[1].showcaseImage, fallback: ALI_IMG },
  { id: 'farm-house', title: 'Farm House', image: `${import.meta.env.BASE_URL}properties/shared/segments/farm-house-cover.jpg` },
  { id: 'commercial', title: 'Commercial', image: `${import.meta.env.BASE_URL}properties/shared/segments/commercial-cover.jpg` },
];
