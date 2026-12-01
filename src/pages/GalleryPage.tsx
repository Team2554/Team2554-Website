import * as React from "react"
import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Lightbox } from "@/components/site/Lightbox"
import { Reveal } from "@/components/site/Reveal"
import { sectionColor } from "@/data/site"
import { galleryImages } from "@/data/gallery"
import { Seo } from "@/components/site/Seo"

/**
 * /gallery — ported 1:1 from the team's previous site
 * (app/gallery/page.tsx): a green banner header, a filter row
 * (search + year + month + count, hidden on mobile), and a boxy
 * 4:3 grid whose captions slide up over a gradient on hover.
 * Adapted only where the stacks differ: next/image → <img>,
 * hardcoded neutrals → this site's tokens.
 */

const months = [
  "All Months",
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

// From the data, newest first, so a new photo's year shows up on its own.
const years = [
  "All Years",
  ...[...new Set(galleryImages.map((i) => String(i.year)))].sort().reverse(),
]

// Matches the Input beside it.
const selectClass =
  "h-8 shrink-0 rounded-lg border border-input bg-input/30 px-2.5 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"

function GalleryImage({
  src,
  alt,
  caption,
  date,
  onOpen,
}: {
  src: string
  alt: string
  caption: string
  date: string
  onOpen: () => void
}) {
  return (
    <div className="group bg-card border-border/60 hover:border-border relative overflow-hidden rounded-2xl border transition-colors">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          width={960}
          height={720}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Touch screens have no hover, so below md the caption is
            simply there; from md up it keeps the hover slide-up. */}
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/90 via-black/50 to-transparent p-5 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
          <h3 className="mb-1 font-semibold tracking-tight text-white transition-transform duration-300 md:translate-y-4 md:group-hover:translate-y-0">
            {alt}
          </h3>
          <p className="mb-2 text-sm text-white/75 transition-transform duration-300 delay-75 md:translate-y-4 md:group-hover:translate-y-0">
            {caption}
          </p>
          <p className="text-xs text-white/55 transition-transform duration-300 delay-100 md:translate-y-4 md:group-hover:translate-y-0">
            {date}
          </p>
        </div>
        {/* The whole tile opens the photo. A covering button rather
            than a wrapping one: headings cannot sit inside a button. */}
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Open photo: ${alt}`}
          className="focus-visible:ring-ring/70 absolute inset-0 cursor-zoom-in rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-inset"
        />
      </div>
    </div>
  )
}

export function GalleryPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedYear, setSelectedYear] = React.useState("All Years")
  const [selectedMonth, setSelectedMonth] = React.useState("All Months")
  /** Index into filteredImages of the photo open in the lightbox. */
  const [openIndex, setOpenIndex] = React.useState<number | null>(null)

  const filteredImages = React.useMemo(() => {
    return galleryImages.filter((image) => {
      const matchesSearch =
        image.alt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        image.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
        image.category.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesYear =
        selectedYear === "All Years" || image.year.toString() === selectedYear

      const matchesMonth =
        selectedMonth === "All Months" || months[image.month] === selectedMonth

      return matchesSearch && matchesYear && matchesMonth
    })
  }, [searchQuery, selectedYear, selectedMonth])

  return (
    <div
      className="min-h-screen"
      style={{ ["--accent"]: sectionColor.team } as React.CSSProperties}
    >
      <Seo page="gallery" />
      {/* Same masthead voice as /team, /press, and /sponsors: a
          full-width two-tone .cta-display headline, no rule beneath. */}
      <header>
        <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-6 sm:pt-24 sm:pb-8">
          <Reveal>
            <h1 className="cta-display text-[clamp(1.75rem,3.6vw,2.75rem)]">
              Life as a Warhawk
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl text-lg text-pretty">
              Some of our favorite photos from the lab, competitions, and
              everywhere in between.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="border-b pb-16 sm:pb-20">
        <div className="mx-auto w-full max-w-6xl px-6 pt-8 sm:pt-10">
          {/* Filters — one row at every width: the search field takes
              the remaining space and the two selects stay compact
              beside it. */}
          <div className="mb-8 flex items-center gap-2 md:gap-4">
            <div className="relative min-w-0 flex-1">
              <Search className="text-muted-foreground absolute top-1/2 left-3 size-5 -translate-y-1/2" />
              <Input
                type="text"
                placeholder="Search gallery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                // text-base below md stops iOS Safari zooming the page
                // when the field takes focus; md+ keeps the shadcn size.
                className="pl-10 text-base md:text-sm"
              />
            </div>

            {/* Native selects: right picker on every phone, and no
                popover library in the bundle for two short lists. */}
            <select
              aria-label="Year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className={selectClass}
            >
              {years.map((year) => (
                <option key={year}>{year}</option>
              ))}
            </select>

            <select
              aria-label="Month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className={selectClass}
            >
              {months.map((month) => (
                <option key={month}>{month}</option>
              ))}
            </select>
          </div>

          {filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredImages.map((image, i) => (
                <GalleryImage
                  key={image.id}
                  src={image.src}
                  alt={image.alt}
                  caption={image.caption}
                  date={image.date}
                  onOpen={() => setOpenIndex(i)}
                />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-muted-foreground text-lg">
                No images found matching your filters.
              </p>
              <p className="text-muted-foreground/70 mt-2 text-sm">
                Try adjusting your search or filters.
              </p>
            </div>
          )}
        </div>
      </section>

      <Lightbox images={filteredImages} index={openIndex} onIndexChange={setOpenIndex} />
    </div>
  )
}
