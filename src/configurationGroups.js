// A configuration can have several area/price rows, several photos, or both.
// Keep combined offers (e.g. "4 & 5 BHK") intact unless the catalog splits them.
export function configurationGroups(project, groups) {
  if (project.category === 'plots') return groups
  const choices = new Map()
  const navigation = []
  function add(name, item) {
    if (!choices.size) navigation.push({ name: 'Configuration', configurations: choices })
    if (!choices.has(name)) choices.set(name, [])
    choices.get(name).push(item)
  }

  for (const group of groups) {
    const remaining = []
    for (const item of group.items) {
      if (item.homes?.length) {
        for (const type of new Set(item.homes.map(home => home.type))) {
          const homes = item.homes.filter(home => home.type === type)
          add(type, { ...item, homes, title: type, sub: project.title })
        }
      } else if (item.configuration || /\bBHK\b|penthouse/i.test(group.name)) {
        add(item.configuration || group.name, item)
      } else {
        remaining.push(item)
      }
    }
    if (remaining.length) navigation.push({ ...group, items: remaining })
  }

  // Older projects have only project-wide facts. Never assign their price or
  // area range to a specific home without a matching row.
  for (const option of project.configurations || []) {
    const { type, images, floorPlan, area, price, useReferencePrice, useProjectSpecs, ...details } = option
    const slides = images?.length ? [...images] : [option.image || project.image]
    if (floorPlan) slides.push({ image: floorPlan, label: 'Floor Plan', contain: true, caption: true })
    for (const slide of slides) {
      const photo = typeof slide === 'string' ? { image: slide } : slide
      add(type, {
        title: type, sub: project.title, note: 'Contact us for layout-specific pricing and availability.',
        text: useReferencePrice ? project.referencePrice : undefined,
        features: useProjectSpecs ? [project.specs] : undefined,
        homes: area || price ? [{ type, area, price }] : undefined,
        ...details, ...photo,
      })
    }
  }
  return navigation.map(group => group.configurations
    ? { name: group.name, configurations: Array.from(choices, ([name, items]) => ({ name, items })) }
    : group)
}
