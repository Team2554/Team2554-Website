import { lazy, Suspense, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PageHeader } from "@/components/site/PageHeader"
import { Picture } from "@/components/site/Picture"
import { Seo } from "@/components/site/Seo"
import { galleryImages, type GalleryImage } from "@/data/gallery"
import { filterGallery } from "@/lib/gallery-filter"

const Lightbox = lazy(() =>
  import("@/components/site/GalleryLightbox").then((m) => ({
    default: m.GalleryLightbox,
  }))
)

const months = [
  "All months",
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

const years = [...new Set(galleryImages.map((photo) => photo.year))].sort(
  (a, b) => b - a
)
const selectClass =
  "h-11 min-w-0 border border-input bg-background px-3 text-base font-bold"

// Keep each activity together, in the order it first appears in the data.
function seasonsFor(images: GalleryImage[]) {
  return years.flatMap((year) => {
    const season = images.filter((photo) => photo.year === year)
    const categories = [...new Set(season.map((photo) => photo.category))]
    const photos = categories.flatMap((category) =>
      season.filter((photo) => photo.category === category)
    )
    return photos.length ? [{ year, photos }] : []
  })
}

type Selection = { start: number; photos: GalleryImage[]; trigger: HTMLElement }

function Tile({
  photo,
  onSelect,
}: {
  photo: GalleryImage
  onSelect: (trigger: HTMLElement) => void
}) {
  const { alt, src, srcSet, avif, width, height, date, category } = photo
  return (
    <li>
      <Button
        variant="ghost"
        className="group block w-full border-0 p-0 text-left"
        aria-haspopup="dialog"
        aria-label={`View ${alt}, ${date}`}
        title={photo.caption}
        onClick={(event) => onSelect(event.currentTarget)}
      >
        <Picture
          src={src}
          srcSet={srcSet}
          avif={avif}
          width={width}
          height={height}
          sizes="(min-width: 1367px) 400px, (min-width: 640px) 30vw, 45vw"
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full border-b-4 border-gold object-cover group-hover:border-team"
          alt={photo.caption}
        />
        <span className="mt-2 block text-team-text sm:text-xl">{alt}</span>
        <span className="mt-1 block text-sm font-semibold text-muted-foreground">
          {category !== alt && <span>{category}, </span>}
          {date}
        </span>
      </Button>
    </li>
  )
}

export function GalleryPage() {
  const [query, setQuery] = useState("")
  const [year, setYear] = useState("")
  const [month, setMonth] = useState("")
  const [selection, select] = useState<Selection>()
  const seasons = seasonsFor(
    filterGallery(galleryImages, {
      query,
      year: Number(year) || "all",
      month: Number(month) || "all",
    })
  )
  const photos = seasons.flatMap((season) => season.photos)

  return (
    <>
      <Seo page="gallery" />
      <div className="program-width pt-16 pb-8">
        <PageHeader
          compact
          title="Life as a Warhawk"
          lead="Browse build sessions, outreach events, and competitions by date or activity."
        />
      </div>
      <section className="results" aria-label="Filter photos">
        <div className="season">
          <h2>Photos</h2>
          <span role="status" className="font-bold tabular-nums">
            {photos.length} of {galleryImages.length}
          </span>
        </div>
        <div className="program-width grid grid-cols-2 items-center gap-3 py-5 sm:grid-cols-[1fr_auto_auto]">
          <div className="col-span-2 min-w-0 sm:col-span-1">
            <Input
              type="search"
              aria-label="Search photos"
              placeholder="Search photos, activities, or dates"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-background md:text-base"
            />
          </div>
          <select
            aria-label="Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className={selectClass}
          >
            <option value="">All years</option>
            {years.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
          <select
            aria-label="Month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className={selectClass}
          >
            {months.map((name, index) => (
              <option key={name} value={index || ""}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </section>
      <div className="program-width pb-16">
        {seasons.map((season) => (
          <section key={season.year} className="mt-9">
            <h2 className="cta-display mb-5 text-section">
              {season.year} season
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
              {season.photos.map((photo) => (
                <Tile
                  key={photo.id}
                  photo={photo}
                  onSelect={(trigger) =>
                    select({ trigger, photos, start: photos.indexOf(photo) })
                  }
                />
              ))}
            </ul>
          </section>
        ))}
        {!photos.length && (
          <div className="mt-9 text-center">
            <p className="text-lg">No photos match this search.</p>
            <Button
              className="mt-4"
              onClick={() => {
                setQuery("")
                setYear("")
                setMonth("")
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
      {selection && (
        <Suspense
          fallback={
            <span
              role="status"
              className="fixed inset-x-0 bottom-0 bg-team p-4 text-center font-bold text-team-foreground"
            >
              Loading photo...
            </span>
          }
        >
          <Lightbox {...selection} onClose={() => select(undefined)} />
        </Suspense>
      )}
    </>
  )
}
