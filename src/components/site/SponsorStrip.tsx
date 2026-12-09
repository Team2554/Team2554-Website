import { cn } from "@/lib/utils"
import { firstLogo, sponsors } from "@/data/site"

const stripLogos = [
  ...sponsors.flatMap((s) =>
    s.logo ? [{ name: s.name, ...s.logo, invert: s.logoInvert }] : []
  ),
  // Reverse (white-text) art: already dark-bg native, so no invert.
  { ...firstLogo, invert: false },
]

/**
 * The sponsor logo strip: a single row from sm up, a three-column grid
 * below it. Shared by /sponsors and the front-page About section so the
 * two never drift. Every mark shows in its own colour. The strip ends
 * with the FIRST program mark (see `firstLogo`).
 *
 * `eager` is for a strip near the top of the page (/sponsors); on the
 * front page it sits below the fold and loads lazily.
 */
export function SponsorStrip({
  className,
  eager,
}: {
  className?: string
  eager?: boolean
}) {
  return (
    /* flex-nowrap with responsive heights so all marks share the line
       at every width. Marks whose source art is black (Optimum, Kasa
       Bella) are inverted so they read on the dark ground. A paired
       hue-rotate undoes the colour flip so any accent in the mark —
       Optimum's orange dot — keeps its real hue. */
    <ul
      className={cn(
        // Below sm the marks sit in a fixed three-column grid: seven
        // logos on one 360px line render illegibly small. Each mark
        // scales to its cell's width (w-full + object-contain). From
        // sm up the strip is a single justified row.
        "grid grid-cols-3 items-center gap-x-6 gap-y-7 sm:flex sm:flex-nowrap sm:justify-between sm:gap-x-8 sm:gap-y-0",
        className
      )}
    >
      {stripLogos.map((s) => (
        <li
          key={s.name}
          className={cn(
            "flex w-full justify-center sm:w-auto",
            // A last row with one orphan is centred rather than left
            // against the edge; from sm up the strip is one flex row.
            stripLogos.length % 3 === 1 &&
              "last:col-start-2 sm:last:col-start-auto"
          )}
        >
          <img
            src={s.src}
            alt={s.name}
            width={s.width}
            height={s.height}
            loading={eager ? undefined : "lazy"}
            decoding="async"
            className={cn(
              // Tall or loose artwork gets a bigger box to land at the
              // same optical size as the flat wordmarks: the Hack Club
              // flag is mostly transparent canvas, and the FIRST art is
              // a vertical emblem+word lockup.
              s.name === "Hack Club"
                ? "h-14 sm:h-12 lg:h-16"
                : s.name === firstLogo.name || s.name === "True Edu"
                  ? "h-12 sm:h-11 lg:h-14"
                  : "h-10 sm:h-8 lg:h-11",
              "w-full object-contain sm:w-auto",
              s.invert && "hue-rotate-180 invert"
            )}
          />
        </li>
      ))}
    </ul>
  )
}
