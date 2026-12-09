import * as React from "react"

import { Hawk } from "@/components/site/Hawk"
import { Reveal } from "@/components/site/Reveal"
import { sectionColor } from "@/data/site"
import { Seo } from "@/components/site/Seo"

/** /join — applications are closed for the season. Just the notice and the hawk. */
export function JoinPage() {
  return (
    <>
      <Seo page="join" />
      <section
        className="border-b"
        style={{ ["--accent"]: sectionColor.contact } as React.CSSProperties}
      >
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 sm:py-24 lg:min-h-[70vh] lg:grid-cols-[minmax(0,1fr)_auto]">
          {/* Same masthead voice as /sponsors, /team, and /press: the
              claim in white, the elaboration in gray on its own line. */}
          <Reveal>
            <h1 className="cta-display text-[clamp(1.75rem,3.6vw,2.75rem)]">
              Applications are closed.
              <span className="block text-muted-foreground">
                Thanks to everyone who applied. Check back next season.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={80} className="justify-self-center">
            <Hawk className="w-64 sm:w-80 lg:w-[22rem]" />
          </Reveal>
        </div>
      </section>
    </>
  )
}
