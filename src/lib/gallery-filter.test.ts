import assert from "node:assert/strict"
import { test } from "node:test"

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

await test("all filters off returns every image", () => {
  assert.deepEqual(filterGallery(galleryImages, all), galleryImages)
})

await test("year keeps only that year", () => {
  const result = filterGallery(galleryImages, { ...all, year: 2024 })
  assert.ok(result.length > 0 && result.length < galleryImages.length)
  assert.ok(result.every((i) => i.year === 2024))
})

await test("year plus month narrows further", () => {
  const result = filterGallery(galleryImages, { ...all, year: 2025, month: 2 })
  assert.ok(result.length > 0)
  assert.ok(result.every((i) => i.year === 2025 && i.month === 2))
  // Month alone must not leak other years.
  const marchOnly = filterGallery(galleryImages, {
    ...all,
    year: 2025,
    month: 3,
  })
  assert.deepEqual(marchOnly, [])
})

await test("query is case-insensitive over alt, caption and category", () => {
  const images = [
    photo({ id: 1, alt: "Robot Reveal" }),
    photo({ id: 2, caption: "Driving the ROBOT" }),
    photo({ id: 3, category: "Robotics" }),
    photo({ id: 4, alt: "Pit crew" }),
  ]
  const ids = filterGallery(images, { ...all, query: "rObOt" }).map((i) => i.id)
  assert.deepEqual(ids, [1, 2, 3])
})

await test("search matches displayed dates and ignores surrounding spaces", () => {
  const march = photo({ date: "March 2024", year: 2024, month: 3 })
  const images = [march, photo({ date: "February 2025" })]
  assert.deepEqual(filterGallery(images, { ...all, query: " mArch 2024 " }), [
    march,
  ])
  assert.deepEqual(
    filterGallery(images, { ...all, query: "2024", year: 2025 }),
    []
  )
})

await test("no match returns an empty array", () => {
  assert.deepEqual(
    filterGallery(galleryImages, { ...all, query: "zzzz-nope" }),
    []
  )
  assert.deepEqual(filterGallery(galleryImages, { ...all, year: 1999 }), [])
})
