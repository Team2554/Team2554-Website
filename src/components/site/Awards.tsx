import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

import { AwardRow } from "@/components/site/AwardRow"
import { Reveal } from "@/components/site/Reveal"
import { awards, sectionColor } from "@/data/site"

/**
 * Recent recognition on the front page: the newest few awards as a
 * ledger, with a pointer to the complete history on /awards.
 */
export function Awards() {
  const recent = awards.slice(0, 5)

  return (
    <section
      id="awards"
      className="border-b"
      style={{ ["--accent"]: sectionColor.impact } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="cta-display text-[clamp(1.75rem,3.6vw,2.75rem)]">
            Awards and Recognition
          </h2>
          <Link
            to="/awards"
            className="group -my-3 inline-flex items-center gap-1.5 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            See the coverage
            <ArrowUpRight
              strokeWidth={1.5}
              className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </Reveal>

        <Reveal delay={80}>
          <ol className="mt-12 border-t">
            {recent.map((a) => (
              <AwardRow key={`${a.year}-${a.name}-${a.event}`} award={a} />
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
