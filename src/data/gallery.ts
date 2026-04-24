/**
 * Все изображения из папки «Фотки Хфв» в корне проекта.
 * Vite отдаёт URL после сборки.
 */
const lower = import.meta.glob<string>('../../Фотки Хфв/*.jpg', { eager: true, import: 'default' })
const upper = import.meta.glob<string>('../../Фотки Хфв/*.JPG', { eager: true, import: 'default' })

function fileKey(path: string): string {
  const seg = path.split('/').pop() ?? path
  return seg.toLowerCase()
}

const merged = { ...lower, ...upper } as Record<string, string>

export const galleryImages: string[] = Object.entries(merged)
  .sort(([a], [b]) => fileKey(a).localeCompare(fileKey(b), 'ru', { numeric: true }))
  .map(([, url]) => url)
