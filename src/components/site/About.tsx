import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

import { ImageSlot } from "@/components/site/ImageSlot"
import { Reveal } from "@/components/site/Reveal"
import { SponsorStrip } from "@/components/site/SponsorStrip"
import { sectionColor, team } from "@/data/site"

/**
 * The introduction immediately below the hero, laid out like Linear's
 * front page: the sponsor strip on top with a one-line caption, a
 * full-width two-tone statement beneath it (the claim in white, the
 * elaboration in gray), and the team photograph where Linear runs
 * its figures.
 */
export function About() {
  return (
    <section
      id="about"
      className="border-b"
      style={{ ["--accent"]: sectionColor.about } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <SponsorStrip />
          <div className="mt-8 flex flex-wrap items-center gap-x-1 gap-y-2">
            <p className="eyebrow">Backed by the companies and programs behind us</p>
            <Link
              to="/sponsors"
              aria-label="Our sponsors"
              className="text-muted-foreground hover:text-foreground group inline-flex size-11 items-center justify-center transition-colors"
            >
              <ArrowUpRight strokeWidth={1.5} className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="cta-display mt-16 text-[clamp(1.75rem,3.6vw,2.75rem)] sm:mt-24">
            We are the Warhawks.{" "}
            <span className="text-muted-foreground">
              {team.school}&apos;s FIRST robotics team. Every year
              since {team.rookieYear}, our students have built a new
              competition robot from scratch, connecting and learning along the way as we try to
              open the door to engineering for everyone around us.
            </span>
          </h2>
        </Reveal>

        {team.photo ? (
          <Reveal delay={140}>
            <ImageSlot
              src={team.photo}
              alt={`Students from FIRST Robotics Team ${team.number}, the Warhawks`}
              aspect="aspect-[4/3] sm:aspect-[16/9]"
              rounded="rounded-2xl"
              label={team.number}
              className="mt-20 sm:mt-28"
            />
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}
