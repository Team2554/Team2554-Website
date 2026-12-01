import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

import { Reveal } from "@/components/site/Reveal"
import { sectionColor, sponsorship, team } from "@/data/site"
import { Seo } from "@/components/site/Seo"

/**
 * /info — every link and resource in one place. The old site had a
 * page like this whose buttons all pointed at "#"; this one only
 * lists destinations that actually exist, drawn from data/site.ts.
 */

type InfoLink = {
  title: string
  description: string
  href: string
  /** External links open a new tab; internal ones use the router. */
  external?: boolean
  linkLabel: string
}

const groups: { title: string; id?: string; links: InfoLink[] }[] = [
  {
    title: "The program",
    links: [
      {
        title: "FIRST Robotics Competition",
        description:
          "The program we compete in. A new game every January, a robot six weeks later.",
        href: "https://www.firstinspires.org/robotics/frc",
        external: true,
        linkLabel: "firstinspires.org",
      },
      {
        title: "The Blue Alliance",
        description:
          "Our full competition record: every match, event, and award since 2008.",
        href: "https://www.thebluealliance.com/team/2554",
        external: true,
        linkLabel: "Team 2554 on TBA",
      },
    ],
  },
  {
    title: "Things we run",
    links: [
      {
        title: "Hack JPS",
        description:
          "Our annual student hackathon. Build and ship a project over one weekend.",
        href: "https://hackjps.org",
        external: true,
        linkLabel: "hackjps.org",
      },
      {
        title: "Sponsorship packet",
        description:
          "The tiers, the benefits, and what sponsorship pays for, as a PDF.",
        href: sponsorship.packetUrl,
        external: true,
        linkLabel: "View the PDF",
      },
    ],
  },
  {
    title: "Follow along",
    links: [
      {
        title: "YouTube",
        description: "Robot reveals, event recaps, and sponsor features.",
        href: "https://www.youtube.com/@warhawksteam2554",
        external: true,
        linkLabel: "@warhawksteam2554",
      },
      {
        title: "Instagram",
        description: "Day-to-day photos from the lab and competitions.",
        href: "https://www.instagram.com/jpsrobotics2554/",
        external: true,
        linkLabel: "@jpsrobotics2554",
      },
      {
        title: "Facebook",
        description: "Team news and event announcements.",
        href: "https://www.facebook.com/jpsrobotics/",
        external: true,
        linkLabel: "JPS Robotics",
      },
    ],
  },
  {
    title: "Get in touch",
    // Target of the "Contact us" links (/info#contact).
    id: "contact",
    links: [
      {
        title: "Email the team",
        description: "Students answer everything sent here.",
        href: `mailto:${team.email}`,
        external: true,
        linkLabel: team.email,
      },
      {
        title: "Sponsorship questions",
        description: "For sponsors and donations.",
        href: `mailto:${sponsorship.contactEmail}`,
        external: true,
        linkLabel: sponsorship.contactEmail,
      },
    ],
  },
]

function InfoCard({ link }: { link: InfoLink }) {
  const inner = (
    <>
      <h3 className="flex items-center gap-2 font-semibold tracking-tight">
        {link.title}
        <ArrowUpRight className="text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </h3>
      <p className="text-muted-foreground mt-2 text-sm text-pretty">
        {link.description}
      </p>
      <p className="accent-text mt-auto pt-5 text-sm font-medium">{link.linkLabel}</p>
    </>
  )

  const className =
    "row-hover group border-border/60 hover:border-border flex h-full flex-col rounded-2xl border p-6"

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" className={className}>
        {inner}
      </a>
    )
  }
  return (
    <Link to={link.href} className={className}>
      {inner}
    </Link>
  )
}

export function InfoPage() {
  return (
    <div style={{ ["--accent"]: sectionColor.contact } as React.CSSProperties}>
      <Seo page="info" />
      <header>
        <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-6 sm:pt-24 sm:pb-8">
          <Reveal>
            <h1 className="cta-display text-[clamp(1.75rem,3.6vw,2.75rem)]">
              Info & links
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl text-lg text-pretty">
              Everything worth bookmarking: the program, our events, and
              where to find us.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="border-b">
        <div className="mx-auto w-full max-w-6xl space-y-14 px-6 pt-8 pb-20 sm:pt-10 sm:pb-24">
          {groups.map((group) => (
            <div key={group.title} id={group.id} className="scroll-mt-24">
              <Reveal>
                <h2 className="eyebrow accent-text">{group.title}</h2>
              </Reveal>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.links.map((link, i) => (
                  <Reveal key={link.title} delay={Math.min(i * 60, 180)}>
                    <InfoCard link={link} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
