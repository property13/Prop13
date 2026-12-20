// Enhanced versions mirror the location, property and purpose of the originals.
const photos = import.meta.glob('./properties/**/*-enhanced.jpg', { eager: true, import: 'default' })

export function galleryPhoto(source) {
  if (!source) return source
  const key = '.' + source.replace(/\.[^.]+$/, '-enhanced.jpg')
  return photos[key] ?? source
}
