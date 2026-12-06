import * as React from "react"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/site/Reveal"
import { sectionColor, seasonsCompeted, team } from "@/data/site"
import { Seo } from "@/components/site/Seo"

/**
 * /about — laid out 1:1 after linear.app/about:
 *
 *   Big two-line headline + one small muted line
 *   Full-width photo (their video slot → our team photo)
 *   Split sections: heading left, bold lead + small copy right
 *     — Our story, Our history, then one per subteam
 *   Closing CTA (site pattern)
 *
 * Subteam copy is carried from the previous site; history facts come
 * from the award data, so nothing here is unsourced.
 */

/** One Linear-style split: heading on the left, a bold lead and
 *  small muted paragraphs on the right. */
function Split({
  heading,
  media,
  lead,
  paragraphs,
  children,
}: {
  heading: React.ReactNode
  /** Optional image rendered beneath the heading in the left column. */
  media?: React.ReactNode
  lead: React.ReactNode
  paragraphs: React.ReactNode[]
  children?: React.ReactNode
}) {
  return (
    <Reveal className="grid gap-8 border-t py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="cta-display max-w-xs text-[1.75rem] sm:text-[2rem]">
          {heading}
        </h2>
        {media ? <div className="mt-6">{media}</div> : null}
      </div>
      <div>
        <p className="text-[17px] leading-snug font-semibold text-pretty">
          {lead}
        </p>
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className="text-muted-foreground mt-5 max-w-xl text-sm leading-relaxed text-pretty"
          >
            {p}
          </p>
        ))}
        {children}
      </div>
    </Reveal>
  )
}

const subteams = [
  {
    name: "Mechanical",
    image: "/gallery/mechanical-work.jpg",
    lead: "The hands that build the robot.",
    body: "The Mechanical Team is in charge of creating a prototype and the physical construction of the robot. They train new members to safely use power tools and handle build equipment to create a practice field to use before competition. They also design components such as drive chains, the chassis, and shooters.",
    focus: ["Robot design", "Shop safety", "CAD", "Field building"],
  },
  {
    name: "Electrical",
    image: "/gallery/electrical-work.jpg",
    lead: "The nervous system connecting power to motion.",
    body: "The Electrical Team organizes and puts together the electrical board. The electrical board essentially connects the power and the programming to the motors and other parts of the robot so that it may perform all the desired functions!",
    focus: ["Board design", "Power systems", "Sensors", "Motor integration"],
  },
  {
    name: "Programming",
    image: "/gallery/programming-work-3.jpg",
    lead: "The code that makes it think.",
    body: "The Programming Team creates and runs a program in Java that allows students to control the robot. Programming code directs the robot to carry out a specific job within the limits of its hardware but also has to take into account the limits of human ability in order to program AI for competitions.",
    focus: ["Autonomous", "Vision systems", "Controls", "Data analysis"],
  },
  {
    name: "Operations",
    image: "/gallery/outreach.jpg",
    lead: "Everything around the robot.",
    body: "The Operations Team runs the rest: outreach events like Hack JPS and STEM Day, sponsorships and funding, social media, and the mentoring programs that bring new students into engineering.",
    focus: ["Outreach", "Funding", "PR & media", "Mentoring"],
  },
]

export function AboutPage() {
  return (
    <div style={{ ["--accent"]: sectionColor.about } as React.CSSProperties}>
      <Seo page="about" />
      <section className="border-b">
        <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-24">
          {/* Headline: two lines, then ONE small muted sentence —
              the reference's masthead exactly. */}
          <Reveal>
            <h1 className="cta-display max-w-2xl text-[clamp(1.9rem,3.8vw,2.9rem)]">
              Building tomorrow's engineers today
            </h1>
          </Reveal>

          {/* The full-width media slot — their video, our team. */}
          <Reveal delay={80} className="mt-12 sm:mt-16">
            {/* Cropped a touch shorter than 16:9; the crop is anchored
                low (65%) so it eats the wall above the group and keeps
                the 2554 sign at their feet. */}
            <img
              src="/og-image.jpg"
              alt="The Warhawks with their medals, robot, and lit-up 2554 sign at a competition"
              className="aspect-[4/3] w-full rounded-xl img-outline object-cover object-[center_65%] sm:aspect-[1.9/1]"
            />
          </Reveal>

          <div className="mt-16 sm:mt-24">
            <Split
              heading="Our story"
              lead={
                <>
                  We're the Warhawks — Team {team.number}, the robotics team
                  at {team.school} in {team.location}.
                </>
              }
              paragraphs={[
                <>
                  Every January, FIRST announces a new game, and we get six
                  weeks to build a robot that can play it. Students do all of
                  it: the design, the machining, the wiring, the code. Six
                  weeks later, a competition-ready robot rolls out of the lab.
                </>,
                <>
                  Most people join knowing nothing about robots. You pick a
                  subteam, learn from the students who did it last year, and
                  before long you're the one teaching.
                </>,
              ]}
            />

            <Split
              heading="Our history"
              lead={
                <>
                  We've been at this since 2008 — {seasonsCompeted} straight
                  seasons in the {team.district} district.
                </>
              }
              paragraphs={[
                <>
                  The team started as rookies at the New York City Regional in
                  2008 and won a Website Award there the next year. Since then
                  we've grown from a handful of students into four subteams
                  and a long list of alumni.
                </>,
                <>
                  2022 was a big year. VisualEyes won Altice USA's Excellence
                  in Innovation Award, Optimum gave us their Inspiration
                  Award, and Cheddar News ran a segment on the team.
                </>,
                <>
                  Lately the results on the field have caught up too. We were
                  District Event finalists in 2025, picked up a Quality Award
                  the same season, and took home the Gracious Professionalism
                  Award in 2026.
                </>,
                <>
                  The next chapter is already underway. A new game reveals in
                  January, a new class of students is learning the tools, and
                  the goal is what it has always been: build a better robot
                  than last year, and leave the team stronger than we found
                  it.
                </>,
              ]}
            />

            {subteams.map((s) => (
              <Split
                key={s.name}
                heading={s.name}
                media={
                  <img
                    src={s.image}
                    alt={`The ${s.name} subteam at work`}
                    loading="lazy"
                    className="aspect-[3/2] w-full max-w-md rounded-xl img-outline object-cover"
                  />
                }
                lead={s.lead}
                paragraphs={[s.body]}
              >
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.focus.map((f) => (
                    <span
                      key={f}
                      className="accent-chip rounded-full px-3 py-1 text-xs font-medium"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </Split>
            ))}
          </div>

          {/* Closing CTA — same pattern as the other pages. */}
          <Reveal className="relative border-t py-24 text-center sm:py-40">
            <div
              aria-hidden
              className="cta-glow pointer-events-none absolute bottom-20 left-1/2 h-64 w-[min(38rem,90%)] -translate-x-1/2 sm:bottom-28"
            />
            <h2 className="cta-display relative mx-auto text-[clamp(1.75rem,3.6vw,2.75rem)]">
              Sound like your kind of thing?
              <br />
              Come build with us.
            </h2>
            <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link to="/join" />}
              >
                Join the Team
                <ArrowRight data-icon="inline-end" />
              </Button>
              <Button
                size="lg"
                variant="secondary"
                nativeButton={false}
                render={<Link to="/team" />}
              >
                Meet the Team
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
