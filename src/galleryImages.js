// Enhanced versions mirror the location, property and purpose of the originals.
const photos = import.meta.glob('./properties/**/*-enhanced.jpg', { eager: true, import: 'default' })

export function galleryPhoto(source) {
  if (!source) return source
  const key = '.' + source.replace(/\.[^.]+$/, '-enhanced.jpg')
  return photos[key] ?? source
}

const PROJECT_PHOTO_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG', 'WEBP'];

export function tryNextProjectPhoto(event) {
  const image = event.currentTarget;
  const path = image.getAttribute('src');
  const dot = path.lastIndexOf('.');
  const currentExtension = path.slice(dot + 1);
  const nextExtension = PROJECT_PHOTO_EXTENSIONS[PROJECT_PHOTO_EXTENSIONS.indexOf(currentExtension) + 1];
  if (nextExtension) image.src = `${path.slice(0, dot)}.${nextExtension}`;
}
