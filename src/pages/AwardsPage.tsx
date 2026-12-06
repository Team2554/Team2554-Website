import * as React from "react"

import { AwardRow } from "@/components/site/AwardRow"
import { Reveal } from "@/components/site/Reveal"
import { awards, sectionColor, team } from "@/data/site"
import { spellCount } from "@/lib/utils"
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
                Team {team.number} / Recognition
              </p>
              <h1 className="mt-7 text-3xl font-medium tracking-[-0.035em] text-balance sm:text-4xl">
                Recognition, over time.
              </h1>
            </div>

            <div className="border-l pl-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {spellCount(awards.length)} moments that mark the work—from a rookie season to the teams and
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
                <AwardRow award={award} />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
