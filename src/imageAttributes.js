import { galleryPhoto, tryNextProjectPhoto } from './galleryImages'

export function imageAttributes(media, source, sizes, { small = false } = {}) {
  const asset = media[source]
  if (!asset?.sources?.length) return { src: asset?.src ?? galleryPhoto(source) }
  const sources = small ? asset.sources.slice(0, 2) : asset.sources
  return {
    src: sources[0][0],
    srcSet: sources.map(([url, width]) => `${url} ${width}w`).join(', '),
    sizes,
    width: asset.width,
    height: asset.height,
  }
}

export function imageFallback(event, source, next = tryNextProjectPhoto) {
  const image = event.currentTarget
  if (source && image.dataset.fallbackApplied !== source) {
    image.dataset.fallbackApplied = source
    image.removeAttribute('srcset')
    const fallback = galleryPhoto(source)
    if (image.getAttribute('src') !== fallback) {
      image.src = fallback
      return
    }
  }
  next?.(event)
}
