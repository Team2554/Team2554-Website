import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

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
            className="text-muted-foreground hover:text-foreground group -my-3 inline-flex items-center gap-1.5 py-3 text-sm transition-colors"
          >
            All awards
            <ArrowUpRight strokeWidth={1.5} className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <Reveal delay={80}>
          <ol className="mt-12 border-t">
            {recent.map((a) => (
              <li
                key={`${a.year}-${a.name}-${a.event}`}
                className="row-hover grid gap-x-6 gap-y-2 border-b py-6 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(12rem,0.65fr)] sm:items-baseline"
              >
                <span className="mono accent-text text-sm font-semibold tabular-nums">
                  {a.year}
                </span>
                <p className="font-medium tracking-tight text-pretty">
                  {a.name}
                  {a.person ? (
                    <span className="font-normal text-muted-foreground">, {a.person}</span>
                  ) : null}
                </p>
                <p className="text-sm text-muted-foreground sm:text-right">{a.event}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
