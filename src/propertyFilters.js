export const projectStatuses = {
  ready: 'Ready to Move',
  marketed: 'Existing / Marketed',
  construction: 'Under Construction',
  upcoming: 'Upcoming / Pre-launch',
}

export const budgetBands = [
  ['Under ₹50L', 0, 50], ['₹50L–₹1Cr', 50, 100], ['₹1Cr–₹3Cr', 100, 300],
  ['₹3Cr–₹5Cr', 300, 500], ['₹5Cr+', 500, Infinity],
]

const sizeBands = [
  ['Under 1,000 sq. ft.', 0, 1000], ['1,000–1,999 sq. ft.', 1000, 2000],
  ['2,000–2,999 sq. ft.', 2000, 3000], ['3,000–4,999 sq. ft.', 3000, 5000],
  ['5,000+ sq. ft.', 5000, Infinity],
]

const statusAliases = {
  'ready to move': projectStatuses.ready,
  'ready to move in': projectStatuses.ready,
  resale: projectStatuses.marketed,
  'existing marketed': projectStatuses.marketed,
  'under construction': projectStatuses.construction,
  'upcoming pre launch': projectStatuses.upcoming,
  'pre launch': projectStatuses.upcoming,
}

const developerAliases = {
  'm3m india': 'M3M', 'm3m india limited': 'M3M', 'godrej': 'Godrej Properties',
  'adani': 'Adani Realty', 'emaar india': 'Emaar', 'sobha limited': 'Sobha',
  'experion developers': 'Experion', 'max estate': 'Max Estates', 'anant raj limited': 'Anant Raj',
}

const typeAliases = {
  apartment: 'high-rise', apartments: 'high-rise', 'high-rise': 'high-rise',
  'independent floor': 'builder-floor', 'independent floors': 'builder-floor', 'builder-floor': 'builder-floor',
  plot: 'plots', plots: 'plots', villa: 'villas', villas: 'villas', commercial: 'commercial',
}

export const normalizeText = (value) => String(value ?? '').normalize('NFKD')
  .toLowerCase().replace(/\p{M}/gu, '').replace(/[^a-z0-9.]+/g, ' ').trim()

const unique = (values) => [...new Set(values.filter(Boolean))]
const number = (value) => Number(value.replaceAll(',', ''))
const positive = (value) => Number.isFinite(value) && value > 0
const span = (values) => values.length ? [Math.min(...values), Math.max(...values)] : null

export function priceRange(value) {
  const input = String(value ?? '')
  if (/per\s*(?:sq|square)|\/\s*sq/i.test(input)) return null
  const match = input.match(/(?:([\d,]+(?:\.\d+)?)\s*(crores?|cr|lakhs?|lacs?|l)?\s*[-–—]\s*₹?\s*)?([\d,]+(?:\.\d+)?)\s*(crores?|cr|lakhs?|lacs?|l)\b/i)
  if (!match) return null
  const toLakh = (amount, unit) => Math.round(number(amount) * (/^cr/i.test(unit) ? 1e8 : 1e6)) / 1e6
  const values = [toLakh(match[3], match[4])]
  if (match[1]) values.push(toLakh(match[1], match[2] || match[4]))
  return values.every(positive) ? span(values) : null
}

export function areaRange(value) {
  const input = String(value ?? '')
  const measure = input.match(/([\d,]+(?:\.\d+)?(?:\s*[-–—+&,]\s*[\d,]+(?:\.\d+)?)*)\s*(?:sq\.?\s*(ft|feet|yd|yards?|m|metres?)|sqft|sqyd|sqm|ft²|m²)/i)
  if (!measure) return null
  const values = [...measure[1].matchAll(/\d[\d,]*(?:\.\d+)?/g)].map(([amount]) => number(amount))
  const factor = /yd|yard/i.test(measure[0]) ? 9 : /m(?:etre|²|$)/i.test(measure[0]) ? 10.7639 : 1
  return span((measure[1].includes('+') ? [values.reduce((sum, n) => sum + n, 0)] : values).filter(positive).map(n => n * factor))
}

function bedroomOptions(value) {
  return unique(Array.from(String(value ?? '').matchAll(/(\d+(?:\.\d+)?(?:\s*(?:,|&|\/|–|-|and|to)\s*\d+(?:\.\d+)?)*)[\s-]*(?:BHK|bedrooms?)\b/gi),
    ([, numbers]) => [...numbers.matchAll(/\d+(?:\.\d+)?/g)].map(([n]) => n + ' BHK')).flat())
}

function sectorsFor(project) {
  if (project.sector != null) return unique(String(project.sector).toUpperCase().match(/\d+[A-Z]?/g) || [])
  return unique([project.subtitle, project.cardLocation, project.location, project.specs].flatMap(value =>
    [...String(value ?? '').matchAll(/\bsectors?\s*[-–:]?\s*(\d+(?:\s*[a-z]\b)?(?:\s*(?:and|&|\/|,)\s*\d+(?:\s*[a-z]\b)?)*)/gi)]
      .flatMap(([, sectors]) => [...sectors.matchAll(/\d+(?:\s*[a-z]\b)?/gi)].map(([sector]) => sector.replace(/\s/g, '').toUpperCase()))))
}

function typeFor(value, fallback) {
  const label = normalizeText(value)
  if (/\bindependent floor|\bbuilder floor/.test(label)) return 'builder-floor'
  if (/\bplots?\b/.test(label)) return 'plots'
  if (/\bvillas?\b/.test(label)) return 'villas'
  if (/\bretail|\bcommercial|\boffice/.test(label)) return 'commercial'
  if (/\bapartments?\b|\bpenthouse|\bduplex/.test(label)) return 'high-rise'
  return typeAliases[value] ?? fallback
}

function cityFor(project) {
  const address = normalizeText([project.location, project.subtitle, project.cardLocation, project.region].join(' '))
  if (/\b(delhi|ncr|gurgaon|gurugram|noida|sonipat|kundli)\b/.test(address)) return 'Delhi NCR'
  return ['Dubai', 'Ahmedabad', 'Nagpur', 'Mumbai', 'Goa', 'Alibaug'].find(city => address.includes(city.toLowerCase()))
}

export function normalizeProject(project, overrides = {}) {
  const category = typeAliases[project.category] ?? project.category
  const unitRows = [
    ...((project.sections || []).flatMap(section => section.homes?.length ? section.homes : [{
      type: section.configuration || section.group, area: section.area, price: section.price,
    }])),
    ...(project.configurations || []),
  ].filter(row => row && (row.type || row.area || row.price))
  const unitRecords = unitRows.flatMap(row => {
    const label = String(row.type ?? '')
    const configurations = bedroomOptions(label)
    if (!configurations.length && /^(overview|amenities|details|gallery|floor plans?|residences)$/i.test(label) && !row.area && !row.price) return []
    const type = typeFor(label + ' ' + (row.variant ?? ''), category)
    if (!label && !row.area && !row.price) return []
    const choices = configurations.length ? configurations
      : /\b(plot|penthouse|duplex|retail|floor|skysuite)\b/i.test(label) ? [label.trim()] : []
    return [{ label, type, configurations, choices,
      price: priceRange(row.price ?? (row.useReferencePrice ? project.referencePrice : null)),
      area: areaRange(row.area ?? (row.useProjectSpecs ? project.specs : null)),
    }]
  })
  const fallbackPrice = priceRange(project.referencePrice) ?? priceRange(project.price) ??
    (positive(project.budgetPriceInLakh) ? [project.budgetPriceInLakh, project.budgetPriceInLakh] : null)
  const fallbackArea = areaRange(project.specs)
  const aggregateBhk = bedroomOptions([project.specs, project.desc, ...(project.sections || []).flatMap(s => s.features ?? [])].join(' '))
  const byBedrooms = unitRecords.some(unit => unit.configurations.length)
  const bedrooms = unique([...unitRecords.flatMap(unit => unit.configurations), ...(!byBedrooms ? aggregateBhk : [])])
  const configurationOptions = unique([...bedrooms, ...unitRecords.flatMap(unit => unit.choices)])
  const developers = unique(String(overrides.developer ?? project.developer ?? '').split(/\s*\/\s*/).map(value => developerAliases[normalizeText(value)] ?? value.trim()))
  const city = overrides.location ?? cityFor(project) ?? null
  const microMarket = overrides.microMarket ?? project.microMarket ?? null
  const sectors = sectorsFor({ ...project, sector: overrides.sector ?? project.sector })
  const status = Object.hasOwn(overrides, 'status') ? overrides.status : statusAliases[normalizeText(project.tag)] ?? null
  const propertyTypes = unique([category, ...unitRecords.map(unit => unit.type), ...(project.propertyTypes || [])])
  const hasUnitPrices = unitRecords.some(unit => unit.price)
  const hasUnitAreas = unitRecords.some(unit => unit.area)
  const price = hasUnitPrices ? span(unitRecords.flatMap(unit => unit.price ?? [])) : fallbackPrice
  const area = hasUnitAreas ? span(unitRecords.flatMap(unit => unit.area ?? [])) : fallbackArea
  const aliases = overrides.aliases ?? []
  return {
    id: project.id, slug: project.slug ?? project.id, project, name: project.title, developers, city, microMarket, sectors, status,
    propertyTypes, bedrooms, configurationOptions, units: unitRecords, price, area, hasUnitPrices, hasUnitAreas,
    search: normalizeText([project.title, ...aliases].join(' ')),
    launchDate: overrides.launchDate ?? project.launchDate ?? null,
    possessionDate: overrides.possessionDate ?? project.possessionDate ?? null,
    rera: overrides.rera ?? project.rera ?? null,
    sources: overrides.sources ?? project.sources ?? [],
    verifiedOn: overrides.verifiedOn ?? project.verifiedOn ?? null,
    verification: overrides.verification ?? project.verification ?? 'Catalogue data',
    images: unique([project.image, ...(project.sections || []).map(s => s.image)]),
    description: project.desc ?? project.sections?.[0]?.text ?? null,
    amenities: (project.sections || []).filter(s => s.group === 'Amenities').flatMap(s => s.features ?? s.amenities ?? []),
  }
}

const inBand = (range, band) => !!range && range[1] >= band[1] && range[0] < band[2]
export const filterValues = value => Array.isArray(value) ? value.filter(Boolean) : value ? [value] : []
const matchesAny = (selected, predicate) => !selected.length || selected.some(predicate)
const selectedBands = (bands, value) => {
  const selected = filterValues(value)
  return bands.filter(([name]) => selected.includes(name))
}

export const nameMatches = (entry, query) => normalizeText(query).split(/\s+/).every(term => entry.search.includes(term))

export function matchesProject(entry, filters = {}) {
  const { market, sector, developer, status, type, budget, bhk, size, query } = filters
  if (!matchesAny(filterValues(market), value => value === entry.city || value === entry.microMarket)) return false
  if (!matchesAny(filterValues(sector), value => entry.sectors.includes(value))) return false
  if (!matchesAny(filterValues(developer), value => entry.developers.includes(value))) return false
  if (!matchesAny(filterValues(status), value => value === (entry.status ?? 'Status unverified'))) return false
  const types = filterValues(type).filter(value => entry.propertyTypes.includes(value))
  const configurations = filterValues(bhk).filter(value => entry.configurationOptions.includes(value))
  if (filterValues(type).length && !types.length) return false
  if (filterValues(bhk).length && !configurations.length) return false
  if (!nameMatches(entry, query)) return false
  const priceBands = selectedBands(budgetBands, budget)
  const areaBands = selectedBands(sizeBands, size)
  if (!matchesAny(priceBands, band => inBand(entry.price, band)) ||
      !matchesAny(areaBands, band => inBand(entry.area, band))) return false
  if (!configurations.length && !types.length && !priceBands.length && !areaBands.length) return true
  const units = entry.units.filter(unit => unit.choices.length || unit.area || unit.price || unit.type !== entry.project.category)
  if (!units.length) return true
  const unitChoices = new Set(units.flatMap(unit => unit.choices))
  const unitTypes = new Set(units.map(unit => unit.type))
  return units.some(unit =>
    matchesAny(configurations, value => unit.choices.includes(value) || !unitChoices.has(value))
    && matchesAny(types, value => unit.type === value || !unitTypes.has(value))
    && matchesAny(priceBands, band => inBand(unit.price ?? (!entry.hasUnitPrices ? entry.price : null), band))
    && matchesAny(areaBands, band => inBand(unit.area ?? (!entry.hasUnitAreas ? entry.area : null), band)))
}

export function projectFilterOptions(entries, typeNames = {}) {
  const sorted = (values) => unique(values).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
  const pairs = (values, format = (value) => value) => values.map(value => [value, format(value)])
  return {
    market: pairs(sorted(entries.flatMap(entry => [entry.city, entry.microMarket]))),
    sector: pairs(sorted(entries.flatMap(entry => entry.sectors)), value => 'Sector ' + value),
    developer: pairs(sorted(entries.flatMap(entry => entry.developers))),
    status: pairs([...Object.values(projectStatuses), 'Status unverified'].filter(value => entries.some(entry => (entry.status ?? 'Status unverified') === value))),
    type: pairs(sorted(entries.flatMap(entry => entry.propertyTypes)), value => typeNames[value] ?? value),
    budget: pairs(budgetBands.filter(band => entries.some(entry => entry.price && inBand(entry.price, band))).map(([label]) => label)),
    bhk: pairs(sorted(entries.flatMap(entry => entry.configurationOptions))),
    size: pairs(sizeBands.filter(band => entries.some(entry => entry.area && inBand(entry.area, band))).map(([label]) => label)),
  }
}
