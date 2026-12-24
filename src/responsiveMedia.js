import { imageAttributes } from './imageAttributes'
import media from './responsiveMedia.json'

export { imageFallback } from './imageAttributes'
export const responsiveImage = (source, sizes, options) => imageAttributes(media, source, sizes, options)
