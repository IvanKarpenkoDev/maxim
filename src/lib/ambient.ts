import { galleryImages } from '@/data/gallery'

/** URL кадра из галереи для очень лёгкой подложки (без лишних запросов — уже в бандле). */
export function pickGalleryUrl(index: number): string | undefined {
  const list = galleryImages
  if (!list.length) return undefined
  return list[index % list.length]
}
