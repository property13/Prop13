import { residenceCollections } from './residenceCollections'
import { golfData, golfProject } from './golfCourseExtension'
import { golfCourseRoadData, golfCourseRoadGroups, golfCourseRoadProject } from './golfCourseRoad'
import { golfEvidence, golfInventoryGroups } from './golfInventory'
import { emerelleDetails, emperor, newResidences, residentialProject } from './residentialProjects'
import { delphineDetails, oliveGreens, vrikshya, westerlies, diplomaticGreens } from './expresswayProjects'
import { waterside } from './waterside'
import { imperialGardens } from './imperialGardens'
import { normalizeProject, projectFilterOptions, projectStatuses } from './propertyFilters'
import { PROJECTS, PROJECT_CATEGORIES, SHOWCASE_PROJECTS } from './showcaseProjects'
import { WA_URL, projectEnquiryUrl } from './propertyContact'
import { tryNextProjectPhoto } from './galleryImages'

const ADDITIONAL_PROPERTIES = [
  {
    id: 'central-park-delphine',
    category: 'high-rise',
    photos: ['courtyard', 'bedroom', 'living-room'],
    photoLocation: 'dwarka-expressway',
    title: 'Central Park Delphine',
    subtitle: 'Central Park · Sector 104, Dwarka Expressway',
    tag: 'Ready To Move',
    specs: '4,242–4,281 sq. ft.',
    desc: 'Luxury apartments by Central Park in Sector 104, Gurugram, along Dwarka Expressway.',
  },
  {
    id: 'dlf-the-camellias',
    category: 'high-rise',
    photos: ['cover', 'lobby', 'aerial'],
    photoLocation: 'golf-course-road',
    title: 'DLF The Camellias',
    subtitle: 'DLF · Golf Course Road, Gurugram',
    tag: 'Ready To Move',
    specs: '7,000–16,000 sq. ft.',
    desc: 'Luxury apartments by DLF on Golf Course Road in Gurugram.',
  },
  {
    id: 'unity-the-amaryllis-versace',
    category: 'high-rise',
    photos: ['cover', 'terrace', 'exterior-01'],
    photoLocation: 'delhi',
    title: 'Unity The Amaryllis Versace',
    subtitle: 'Unity Group · Karol Bagh, New Delhi',
    tag: 'Ready To Move',
    specs: '5,800–7,171 sq. ft.',
    desc: 'Luxury apartments by Unity Group in Karol Bagh, New Delhi, with interiors designed in collaboration with Versace Home.',
  },
].map(({ photos, photoLocation, ...property }) => {
  const images = photos.map((name) => `${import.meta.env.BASE_URL}properties/${photoLocation}/${property.id}/${property.id}-${name}.png`);
  const sections = [
    { title: 'Property Overview', sub: property.tag, text: `Luxury apartments · ${property.specs}` },
    { group: 'Gallery', title: 'Property Gallery', sub: property.title, text: property.subtitle },
    { group: 'Gallery', title: 'Gallery', sub: property.title, text: property.desc },
  ];

  return {
    ...property,
    image: images[0],
    sections: sections.map((section, index) => ({
      ...section,
      image: images[index],
      onImageError: tryNextProjectPhoto,
    })),
  };
});

const DUBAI_PROPERTIES = [
  {
    id: 'dubai-mercedes-vision-iconic',
    category: 'high-rise',
    title: 'Vision Iconic at Mercedes-Benz Places',
    subtitle: 'Binghatti · Meydan, Dubai',
    tag: 'Under Construction',
    image: `${import.meta.env.BASE_URL}properties/dubai/mercedes-benz-places/mercedes-benz-places-cover.png`,
    specs: '1–5 bedroom residences',
    configurations: Array.from({ length: 5 }, (_, i) => ({
      type: (i + 1) + ' Bedroom',
      useReferencePrice: i === 0,
    })),
    referencePrice: 'Reference 1-bedroom price: AED 2,092,500–2,307,000',
    budgetPriceInLakh: 528,
    desc: 'Branded residences at Mercedes-Benz Places | Binghatti City in Meydan.',
  },
  {
    id: 'dubai-bugatti-residences',
    category: 'high-rise',
    title: 'Bugatti Residences by Binghatti',
    subtitle: 'Business Bay, Dubai',
    tag: 'Under Construction',
    image: `${import.meta.env.BASE_URL}properties/dubai/bugatti-residences/bugatti-residences-cover.png`,
    specs: '2 bedrooms · 4 bathrooms · 3,674 sq. ft.',
    configurations: [{ type: '2 Bedroom', useReferencePrice: true, useProjectSpecs: true }],
    referencePrice: 'Reference 2-bedroom listing: AED 14,250,888',
    budgetPriceInLakh: 3595.5,
    desc: 'A two-bedroom residence at Bugatti Residences in Business Bay.',
  },
].map((property) => ({
  ...property,
  sections: [{
    title: property.title,
    sub: property.specs,
    text: property.referencePrice,
    image: property.image,
  }],
}));

const HERO_HOMES_COVER = import.meta.env.BASE_URL + 'properties/kundli/hero-homes-kundli/hero-homes-kundli-cover.jpg';
const HERO_HOMES_AMENITIES = import.meta.env.BASE_URL + 'properties/kundli/hero-homes-kundli/hero-homes-kundli-amenities.jpg';
const HERO_HOMES_KUNDLI = {
  id: 'hero-homes-kundli',
  category: 'plots',
  title: 'Hero Homes Kundli',
  subtitle: 'Hero Homes · Kundli, Sonipat',
  price: 'Price on request',
  specs: 'Residential plots',
  desc: 'Residential plots at Swarnpath by Hero Earth in Kundli, Sonipat, Haryana.',
  image: HERO_HOMES_COVER,
  sections: [
    { title: 'Hero Homes Kundli', sub: 'Residential plots · Kundli, Sonipat', text: 'Explore the plotted development at Swarnpath by Hero Earth.', image: HERO_HOMES_COVER },
    { group: 'Amenities', title: 'Outdoor amenities', sub: 'Swarnpath by Hero Earth', text: 'The project renders show landscaped open spaces and outdoor recreation areas.', image: HERO_HOMES_AMENITIES },
  ],
};

export const PROJECT_CATALOG = [
  ...PROJECTS.map(project => project.id === 'experion' ? emerelleDetails(project, projectEnquiryUrl) : project),
  ...ADDITIONAL_PROPERTIES.map(project => project.id === 'central-park-delphine' ? delphineDetails(project) : project),
  residentialProject(emperor, projectEnquiryUrl),
  ...DUBAI_PROPERTIES, HERO_HOMES_KUNDLI, waterside, imperialGardens, vrikshya, oliveGreens(WA_URL),
  ...newResidences.map(data => residentialProject(data, projectEnquiryUrl)),
  ...residenceCollections(projectEnquiryUrl),
  westerlies(projectEnquiryUrl),
  diplomaticGreens(projectEnquiryUrl),
  ...golfData.map(data => golfProject(data, projectEnquiryUrl)),
  ...golfCourseRoadData.map(data => golfCourseRoadProject(data, projectEnquiryUrl)),
];

export const dwarkaGroups = [
  { id: 'more', title: 'More Properties', ids: [
    'krisumi-waterside-residences', 'emaar-imperial-gardens', 'godrej-vrikshya', 'central-park-delphine',
    'm2k-olive-greens', 'hero-homes-the-palatial', 'sobha-altus', 'elan-the-emperor', 'godrej-meridien',
    'sobha-international-city', 'puri-diplomatic-residences', 'smartworld-one-dxp', 'm3m-crown', 'm3m-capital',
    'hero-homes-104', // Possession varies by tower.
  ] },
  { id: 'ready', title: 'Existing Ready-to-Move Projects', ids: [
    'krisumi-waterfall-residences', 'emaar-gurgaon-greens', 'conscient-heritage-max', 'godrej-summit',
    'ats-triumph', 'puri-emerald-bay', 'sobha-city', 'experion-the-heartsong',
    'experion-the-westerlies', 'puri-diplomatic-greens',
  ] },
  { id: 'launched', title: 'Already Launched / Under-Construction Projects', ids: [
    'max-estate-360', 'max-estate-361',
    'krisumi-forest-reserve', 'mvn-aero-one', 'adani-the-marq', 'aipl-riviera', 'elan-the-presidential',
    'sobha-strada', 'm3m-residences-elie-saab', 'emaar-urban-ascent', 'experion-windchants-nova',
    'm3m-mansion', 'm3m-st-andrews',
  ] },
  { id: 'upcoming', title: 'Latest & Upcoming Projects (2026–2027)', ids: [] },
];
export const launchOrder = ['lt-sector-86', 'experion'];
// Inventory labels apply only to this grid. Keep the original catalogue objects for navigation.
export const listingNames = {
  'lt-sector-86': 'L&T Realty Aravista',
  'aipl-riviera': 'AIPL Riviera at Lake City',
  'experion-one42': 'Experion One42 Golf Course Road',
};

const dwarkaIds = new Set(dwarkaGroups.flatMap(group => group.ids));
export const golfGroups = golfInventoryGroups(golfData.map(project => project.id));
const golfCourseRoadIds = new Set(golfCourseRoadGroups.flatMap(group => group.ids));
export const propertyTypeNames = Object.fromEntries(PROJECT_CATEGORIES.map(({ id, title }) => [id, title]));
const legacyDevelopers = {
  dlf: 'DLF',
  'smart-world-sky-arc': 'Smartworld',
  'dlf-the-camellias': 'DLF',
  'unity-the-amaryllis-versace': 'Unity Group',
  'dubai-mercedes-vision-iconic': 'Binghatti',
  'dubai-bugatti-residences': 'Binghatti',
  'hero-homes-kundli': 'Hero Earth',
  'krisumi-waterside-residences': 'Krisumi Corporation',
  'krisumi-waterfall-residences': 'Krisumi Corporation',
  'emaar-gurgaon-greens': 'Emaar',
  'conscient-heritage-max': 'Conscient',
};
export const PROJECT_INDEX = PROJECT_CATALOG.map(project => {
  const microMarket = dwarkaIds.has(project.id) ? 'Dwarka Expressway' : project.microMarket;
  return normalizeProject(project, {
    location: DUBAI_PROPERTIES.includes(project) ? 'Dubai' : undefined,
    microMarket: golfCourseRoadIds.has(project.id) ? 'Golf Course Road' : microMarket,
    sector: project.id === 'dlf-the-camellias' ? 42 : undefined,
    developer: legacyDevelopers[project.id],
    ...golfEvidence[project.id],
    aliases: [...(golfEvidence[project.id]?.aliases ?? []), listingNames[project.id]],
  });
});
export const ALL_FILTER_OPTIONS = projectFilterOptions(PROJECT_INDEX, propertyTypeNames);

export const golfCourseRoadCardDetails = new Map(PROJECT_INDEX.filter(({ id }) => golfCourseRoadIds.has(id)).map(entry => {
  const { id, project, bedrooms, price, sectors } = entry;
  const location = id === 'dlf-the-grove'
    ? 'DLF Phase 5, Gurugram'
    : project.cardLocation ?? `Sector ${sectors.join(' / ')}, Gurugram`;
  const indicativePrice = price && `Indicative ₹${[...new Set(price)].map(value => value / 100).join('–')} Cr`;
  return [id, {
    location,
    summary: [bedrooms.join(' / ') || project.specs, indicativePrice || project.price].filter(Boolean).join(' · '),
  }];
}));

const locationFeatures = {
  'Dwarka Expressway': ['krisumi-waterside-residences', 'Explore residential communities along the expressway between Delhi and Gurugram.'],
  'Golf Course Extension Road': ['m3m-golf-estate', 'Discover residences, independent floors and retail destinations along Golf Course Extension Road.'],
  'Golf Course Road': ['dlf-the-camellias', 'Explore established DLF neighbourhoods and new high-rise residences along Golf Course Road.'],
  'Delhi NCR': ['delhi', 'Browse developments across Delhi, Gurugram and Kundli.'],
  Dubai: ['dubai-mercedes-vision-iconic', 'Explore branded residences in Meydan and Business Bay.'],
  Mumbai: ['dlf', 'Discover high-rise apartment living in Andheri West.'],
  Alibaug: ['alibaug', 'Explore resort-style living on the Maharashtra coast.'],
}

// Keep the curated listing order and use its status for location filters too.
const orderedGroups = [...dwarkaGroups, ...golfGroups, ...golfCourseRoadGroups]
const order = new Map(orderedGroups.flatMap(group => group.ids).map((key, i) => [key, i]))
const categoryById = new Map()
for (const group of orderedGroups) {
  const status = projectStatuses[group.id === 'launched' ? 'construction' : group.id]
  if (status) group.ids.forEach(id => categoryById.set(id, status))
}
const markets = new Map(Object.keys(locationFeatures).map(name => [name, []]))
for (const entry of PROJECT_INDEX) {
  const name = entry.microMarket || entry.city
  if (!name) continue
  if (!markets.has(name)) markets.set(name, [])
  markets.get(name).push({ ...entry, status: categoryById.get(entry.id) ?? entry.status })
}

const locationImages = new Set(['dubai', 'dwarka-expressway', 'golf-course-road', 'mumbai', 'alibaug-region'])
export const projectLocations = [...markets].filter(([, entries]) => entries.length).map(([title, entries]) => {
  entries.sort((a, b) => (order.get(a.id) ?? Infinity) - (order.get(b.id) ?? Infinity))
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  // Existing detail URLs (notably /projects/alibaug) take precedence.
  const id = PROJECT_INDEX.some(entry => entry.id === slug) ? slug + '-region' : slug
  const [featured, desc] = locationFeatures[title] ?? [null, 'Explore properties in ' + title + '.']
  const cover = (entries.find(entry => entry.id === featured) ?? entries.find(entry => entry.project.image)).project
  const showcaseImage = locationImages.has(id)
    ? `/location-slides/${id}.jpg`
    : SHOWCASE_PROJECTS.find(item => item.id === cover.id)?.showcaseImage ?? cover.image
  return {
    id, title, entries, desc, showcaseImage, image: cover.image,
    subtitle: entries.length + (entries.length === 1 ? ' project' : ' projects'),
  }
})
