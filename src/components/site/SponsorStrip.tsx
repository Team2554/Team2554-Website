import { cn } from "@/lib/utils"
import { sponsors } from "@/data/site"

/** Keep the original artwork on white. FIRST is credited separately in the footer. */
export function SponsorStrip({
  className,
  eager,
}: {
  className?: string
  eager?: boolean
}) {
  return (
    <ul className={cn("marks", className)}>
      {sponsors.map(
        ({ name, logo }) =>
          logo && (
            <li key={name}>
              <img
                src={logo.src}
                width={logo.width}
                height={logo.height}
                alt={name}
                loading={eager ? undefined : "lazy"}
                decoding="async"
              />
            </li>
          )
      )}
    </ul>
  )
}
