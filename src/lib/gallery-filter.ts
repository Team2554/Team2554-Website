import type { GalleryImage } from "../data/gallery.ts"

export type GalleryFilters = {
  query: string
  year: number | "all"
  /** 1-12, matching `GalleryImage.month`. */
  month: number | "all"
}

export function filterGallery(
  images: GalleryImage[],
  { query, year, month }: GalleryFilters
): GalleryImage[] {
  const q = query.trim().toLowerCase()
  return images.filter(
    (image) =>
      (image.alt.toLowerCase().includes(q) ||
        image.caption.toLowerCase().includes(q) ||
        image.date.toLowerCase().includes(q) ||
        image.category.toLowerCase().includes(q)) &&
      (year === "all" || image.year === year) &&
      (month === "all" || image.month === month)
  )
}
