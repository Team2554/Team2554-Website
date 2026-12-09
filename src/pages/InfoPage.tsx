import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { AppLink } from "@/components/site/AppLink"
import { Reveal } from "@/components/site/Reveal"
import { links, sectionColor, socials, sponsorship, team } from "@/data/site"
import { Seo } from "@/components/site/Seo"
import type { Href } from "@/lib/seo"

/** /info — every link and resource in one place, drawn from data/site.ts. */

type InfoLink = {
  title: string
  description: string
  href: Href
  linkLabel: string
}

const social = (label: string) => socials.find((s) => s.label === label)!.href

const groups: { title: string; links: InfoLink[] }[] = [
  {
    title: "The program",
    links: [
      {
        title: "FIRST Robotics Competition",
        description:
          "The program we compete in — a new game every January, a robot six weeks later.",
        href: links.frc,
        linkLabel: "firstinspires.org",
      },
      {
        title: "The Blue Alliance",
        description:
          "Our full competition record: every match, event, and award since 2008.",
        href: links.blueAlliance,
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
          "Our annual student hackathon — build and ship a project over one weekend.",
        href: links.hackJps,
        linkLabel: "hackjps.org",
      },
      {
        title: "Sponsorship packet",
        description:
          "The tiers, the benefits, and what sponsorship pays for — as a PDF.",
        href: sponsorship.packetUrl,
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
        href: social("YouTube"),
        linkLabel: "@warhawksteam2554",
      },
      {
        title: "Instagram",
        description: "Day-to-day photos from the lab and competitions.",
        href: social("Instagram"),
        linkLabel: "@jpsrobotics2554",
      },
      {
        title: "Facebook",
        description: "Team news and event announcements.",
        href: social("Facebook"),
        linkLabel: "JPS Robotics",
      },
    ],
  },
  {
    title: "Get in touch",
    links: [
      {
        title: "Email the team",
        description: "Students answer everything sent here.",
        href: `mailto:${team.email}`,
        linkLabel: team.email,
      },
    ],
  },
]

function InfoCard({ link }: { link: InfoLink }) {
  return (
    <AppLink
      href={link.href}
      className="row-hover group flex h-full flex-col rounded-xl border border-border/60 p-6 hover:border-border"
    >
      <h3 className="flex items-center gap-2 font-semibold tracking-tight">
        {link.title}
        <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </h3>
      <p className="mt-2 text-sm text-pretty text-muted-foreground">
        {link.description}
      </p>
      <p className="accent-text mt-auto pt-5 text-sm font-medium">
        {link.linkLabel}
      </p>
    </AppLink>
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
            <p className="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">
              Everything worth bookmarking — the program, our events, and where
              to find us.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="border-b">
        <div className="mx-auto w-full max-w-6xl space-y-14 px-6 pt-8 pb-20 sm:pt-10 sm:pb-24">
          {groups.map((group) => (
            <div key={group.title}>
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
