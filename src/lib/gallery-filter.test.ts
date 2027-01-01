import { describe, expect, it } from "vitest"

import { galleryImages, type GalleryImage } from "../data/gallery.ts"
import { filterGallery } from "./gallery-filter.ts"

const all = { query: "", year: "all", month: "all" } as const

const photo = (over: Partial<GalleryImage>): GalleryImage => ({
  id: 0,
  src: "/x.jpg",
  avif: "/x.avif",
  width: 1,
  height: 1,
  alt: "",
  caption: "",
  date: "",
  year: 2025,
  month: 1,
  category: "",
  ...over,
})

describe("filterGallery", () => {
  it("returns every image when all filters are off", () => {
    expect(filterGallery(galleryImages, all)).toEqual(galleryImages)
  })

  it("keeps only the selected year", () => {
    const result = filterGallery(galleryImages, { ...all, year: 2024 })
    expect(result.length).toBeGreaterThan(0)
    expect(result.length).toBeLessThan(galleryImages.length)
    expect(result.every((i) => i.year === 2024)).toBe(true)
  })

  it("narrows by month within the selected year", () => {
    const result = filterGallery(galleryImages, {
      ...all,
      year: 2025,
      month: 2,
    })
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((i) => i.year === 2025 && i.month === 2)).toBe(true)
    // Month alone must not leak other years.
    const marchOnly = filterGallery(galleryImages, {
      ...all,
      year: 2025,
      month: 3,
    })
    expect(marchOnly).toEqual([])
  })

  it("searches alt, caption, and category case-insensitively", () => {
    const images = [
      photo({ id: 1, alt: "Robot Reveal" }),
      photo({ id: 2, caption: "Driving the ROBOT" }),
      photo({ id: 3, category: "Robotics" }),
      photo({ id: 4, alt: "Pit crew" }),
    ]
    const ids = filterGallery(images, { ...all, query: "rObOt" }).map(
      (i) => i.id
    )
    expect(ids).toEqual([1, 2, 3])
  })

  it("returns no images when there is no match", () => {
    expect(
      filterGallery(galleryImages, { ...all, query: "zzzz-nope" })
    ).toEqual([])
    expect(filterGallery(galleryImages, { ...all, year: 1999 })).toEqual([])
  })
})
