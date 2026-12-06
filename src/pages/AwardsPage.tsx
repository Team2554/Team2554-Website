import * as React from "react"

import { Reveal } from "@/components/site/Reveal"
import { awards, sectionColor } from "@/data/site"
import { Seo } from "@/components/site/Seo"

/** /awards — the complete recognition history, kept separate from the
 * home page so the recent-awards preview can stay concise. */
export function AwardsPage() {
  const firstYear = awards.at(-1)?.year
  const latestYear = awards[0]?.year

  return (
    <>
      <Seo page="awards" />
      <header
        className="border-b"
        style={{ ["--accent"]: sectionColor.impact } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
          <Reveal className="grid gap-10 md:grid-cols-[minmax(0,1fr)_18rem] md:items-end">
            <div>
              <p className="eyebrow flex items-center gap-2.5 text-muted-foreground">
                <span className="accent-rule h-px w-6" />
                Team 2554 / Recognition
              </p>
              <h1 className="mt-7 text-3xl font-medium tracking-[-0.035em] text-balance sm:text-4xl">
                Recognition, over time.
              </h1>
            </div>

            <div className="border-l pl-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Fourteen moments that mark the work—from a rookie season to the teams and
                students recognized today.
              </p>
              <p className="mt-4 text-sm text-muted-foreground/70">
                <span className="mono">{firstYear}—{latestYear}</span> · <span className="tabular">{awards.length}</span> entries
              </p>
            </div>
          </Reveal>
        </div>
      </header>

      <section
        className="border-b"
        style={{ ["--accent"]: sectionColor.impact } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-12 sm:py-16">
          <ol className="border-t">
            {awards.map((award, index) => (
              <Reveal
                key={`${award.year}-${award.name}-${award.event}`}
                delay={Math.min(index * 35, 210)}
              >
                <li className="row-hover grid gap-x-6 gap-y-2 border-b py-6 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(12rem,0.65fr)] sm:items-baseline">
                  <span className="mono accent-text text-sm font-semibold tabular-nums">
                    {award.year}
                  </span>
                  <p className="font-medium tracking-tight text-pretty">
                    {award.name}
                    {award.person ? (
                      <span className="font-normal text-muted-foreground">
                        {" "}— {award.person}
                      </span>
                    ) : null}
                  </p>
                  <p className="text-sm text-muted-foreground sm:text-right">
                    {award.event}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
