import * as React from "react"

import { ClosingCta } from "@/components/site/ClosingCta"
import { Reveal } from "@/components/site/Reveal"
import { sectionColor, seasonsCompeted, team } from "@/data/site"
import { Seo } from "@/components/site/Seo"
import { OG_IMAGE } from "@/lib/seo"

/**
 * /about — headline, a full-width team photo, then split sections
 * (heading left, bold lead and small copy right): Our story, Our
 * history, one per subteam, and the closing CTA.
 *
 * History facts match the award data in data/site.ts.
 */

/** One split: heading on the left, a bold lead and small muted
 *  paragraphs on the right. */
function Split({
  id,
  heading,
  media,
  lead,
  paragraphs,
  children,
}: {
  /** Anchor for links such as /about#operations. */
  id?: string
  heading: React.ReactNode
  /** Optional image rendered beneath the heading in the left column. */
  media?: React.ReactNode
  lead: React.ReactNode
  paragraphs: React.ReactNode[]
  children?: React.ReactNode
}) {
  return (
    <Reveal
      id={id}
      className="grid scroll-mt-16 gap-8 border-t py-16 sm:py-20 lg:grid-cols-2 lg:gap-16"
    >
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
    image: { src: "/gallery/mechanical-work.jpg", width: 960, height: 540 },
    lead: "The hands that build the robot.",
    body: "The Mechanical Team is in charge of creating a prototype and the physical construction of the robot. They train new members to safely use power tools and handle build equipment to create a practice field to use before competition. They also design components such as drive chains, the chassis, and shooters.",
    focus: ["Robot design", "Shop safety", "CAD", "Field building"],
  },
  {
    name: "Electrical",
    image: { src: "/gallery/electrical-work.jpg", width: 960, height: 720 },
    lead: "The nervous system connecting power to motion.",
    body: "The Electrical Team organizes and puts together the electrical board. The electrical board essentially connects the power and the programming to the motors and other parts of the robot so that it may perform all the desired functions!",
    focus: ["Board design", "Power systems", "Sensors", "Motor integration"],
  },
  {
    name: "Programming",
    image: { src: "/gallery/programming-work-3.jpg", width: 960, height: 720 },
    lead: "The code that makes it think.",
    body: "The Programming Team creates and runs a program in Java that allows students to control the robot. Programming code directs the robot to carry out a specific job within the limits of its hardware but also has to take into account the limits of human ability in order to program AI for competitions.",
    focus: ["Autonomous", "Vision systems", "Controls", "Data analysis"],
  },
  {
    name: "Operations",
    image: { src: "/gallery/outreach.jpg", width: 960, height: 640 },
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
          <Reveal>
            <h1 className="cta-display max-w-2xl text-[clamp(1.9rem,3.8vw,2.9rem)]">
              Building tomorrow's engineers today
            </h1>
          </Reveal>

          {/* Team photo. */}
          <Reveal delay={80} className="mt-12 sm:mt-16">
            {/* Cropped a touch shorter than 16:9; the crop is anchored
                low (65%) so it eats the wall above the group and keeps
                the 2554 sign at their feet. */}
            <img
              src={OG_IMAGE.path}
              alt="The Warhawks with their medals, robot, and lit-up 2554 sign at a competition"
              width={OG_IMAGE.width}
              height={OG_IMAGE.height}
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
                  We've been at this since {team.rookieYear} — {seasonsCompeted} straight
                  seasons in the {team.district} district.
                </>
              }
              paragraphs={[
                <>
                  The team started as rookies at the New York City Regional in{" "}
                  {team.rookieYear} and won a Website Award there the next year. Since then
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
                  the same season, took home the Gracious Professionalism
                  Award in 2026, and reached the playoff quarterfinals at the
                  Brunswick Eruption off-season event that October.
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
                id={s.name.toLowerCase()}
                heading={s.name}
                media={
                  <img
                    src={s.image.src}
                    alt={`The ${s.name} subteam at work`}
                    width={s.image.width}
                    height={s.image.height}
                    loading="lazy"
                    decoding="async"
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

          <ClosingCta
            className="border-t"
            lines={["Sound like your kind of thing?", "Come build with us."]}
            primary={{ label: "Join the Team", href: "/join" }}
            secondary={{ label: "Meet the Team", href: "/team" }}
          />
        </div>
      </section>
    </div>
  )
}
