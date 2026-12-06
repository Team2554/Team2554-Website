import { cn } from "@/lib/utils"
import { sponsors } from "@/data/site"

/**
 * The sponsor logo strip — a single row from sm up, a three-column grid
 * below it. Shared by /sponsors and the front-page About section so the two
 * never drift.
 *
 * Every mark shows in its own colour.
 *
 * The strip carries one extra mark: the FIRST program logo. It is
 * recognition, not sponsorship — deliberately NOT in `sponsors`, so
 * any headline count never includes it.
 */
export function SponsorStrip({ className }: { className?: string }) {
  const stripLogos = [
    ...sponsors
      .filter((s) => s.logo)
      .map((s) => ({ name: s.name, logo: s.logo!, invert: s.logoInvert })),
    // Reverse (white-text) art: already dark-bg native, so no invert.
    { name: "FIRST Robotics Competition", logo: "/sponsor-logos/first.png", invert: false },
  ]

  return (
    /* flex-nowrap with responsive heights so all marks share the line
       at every width. Marks whose source art is black (Optimum, Kasa
       Bella) are inverted so they read on the dark ground. A paired
       hue-rotate undoes the colour flip so any accent in the mark —
       Optimum's orange dot — keeps its real hue. */
    <ul
      className={cn(
        // Below sm the marks sit in a fixed three-column grid — seven
        // logos on one 360px line render illegibly small. Each cell centres its
        // mark, and the mark scales up to the cell's width (max-w-full +
        // object-contain below) so the two rows fill out with nothing
        // cropped. From sm up the strip is the single justified row it
        // has always been.
        "grid grid-cols-3 items-center gap-x-6 gap-y-7 sm:flex sm:flex-nowrap sm:justify-between sm:gap-x-8 sm:gap-y-0",
        className
      )}
    >
      {stripLogos.map((s) => (
        <li
          key={s.name}
          className={cn(
            "flex w-full justify-center sm:w-auto",
            // The mark count no longer divides by three, so the last
            // row is short. Centre its orphan rather than let it hang
            // against the left edge. No-op once the count is a
            // multiple of three again, and never applies from sm up
            // where the strip is one flex row.
            stripLogos.length % 3 === 1 && "last:col-start-2 sm:last:col-start-auto"
          )}
        >
          <img
            src={s.logo}
            alt={s.name}
            height={44}
            className={cn(
              // Tall/loose artwork gets a bigger box to land at the
              // same optical size as the flat wordmarks: the Hack Club
              // flag is mostly transparent canvas, and the FIRST art is
              // a vertical emblem+word lockup.
              // Below sm each mark fills its grid cell's width (w-full +
              // object-contain, capped by the cell-height class) so the
              // grid reads full and nothing crops; from sm up the
              // marks go back to the height-led single-row sizing.
              s.name === "Hack Club" ? "h-14 sm:h-12 lg:h-16"
                : s.name === "FIRST Robotics Competition" ||
                  s.name === "True Edu" ? "h-12 sm:h-11 lg:h-14"
                : "h-10 sm:h-8 lg:h-11",
              "w-full object-contain sm:w-auto",
              s.invert && "invert hue-rotate-180"
            )}
          />
        </li>
      ))}
    </ul>
  )
}
