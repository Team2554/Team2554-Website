import * as React from "react"

import { Reveal } from "@/components/site/Reveal"
import { cn } from "@/lib/utils"

/**
 * The closing ask every page ends on: a two-line headline over the
 * green backglow, with the page's own pair of buttons as children.
 * Buttons should be `size="lg"` with `className="rounded-full px-7"`.
 */
export function ClosingCta({
  lines,
  className,
  children,
}: {
  /** One sentence per line. */
  lines: [string, string]
  className?: string
  children: React.ReactNode
}) {
  return (
    <Reveal className={cn("relative py-24 text-center sm:py-40", className)}>
      <div
        aria-hidden
        className="cta-glow pointer-events-none absolute bottom-20 left-1/2 h-64 w-[min(38rem,90%)] -translate-x-1/2 sm:bottom-28"
      />
      <h2 className="cta-display relative mx-auto text-[clamp(1.75rem,3.6vw,2.75rem)]">
        {lines[0]}
        <br />
        {lines[1]}
      </h2>
      <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
        {children}
      </div>
    </Reveal>
  )
}
