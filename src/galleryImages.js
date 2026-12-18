// Only the property grid and detail views use the recreated photos.
// The original files remain available for comparison and other site sections.
const photos = import.meta.glob('./gallery/*.jpg', { eager: true, import: 'default' })

export function galleryPhoto(source) {
  if (!source) return source
  const name = source.split('/').pop().replace(/\.[^.]+$/, '')
  return photos[`./gallery/${name}.jpg`] ?? source
}
