import * as React from "react"

import { AwardRow } from "@/components/site/AwardRow"
import { Reveal } from "@/components/site/Reveal"
import { awards, sectionColor } from "@/data/site"
import { Seo } from "@/components/site/Seo"

/** /awards — the complete recognition history, kept separate from the
 * home page so the recent-awards preview can stay concise. */
export function AwardsPage() {
  return (
    <>
      <Seo page="awards" />
      <header
        className="border-b"
        style={{ ["--accent"]: sectionColor.impact } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
          <Reveal className="grid gap-10 md:grid-cols-[minmax(0,1fr)_24rem] md:items-end">
            <div>
              <h1 className="text-3xl font-medium tracking-[-0.035em] text-balance sm:text-4xl">
                Recognition, over time.
              </h1>
            </div>

            {/* Same type as the voice statement on the team page. */}
            <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
              Every award we've won since 2008, newest first.
            </p>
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
