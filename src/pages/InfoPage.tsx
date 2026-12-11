import { ArrowUpRight } from "lucide-react"

import { AppLink } from "@/components/site/AppLink"
import { links, socials, sponsorship, team } from "@/data/site"
import { Seo } from "@/components/site/Seo"
import type { Href } from "@/lib/seo"
import { PageHeader } from "@/components/site/PageHeader"

/** /info - every link and resource in one place, drawn from data/site.ts. */

type InfoLink = {
  title: string
  description?: string
  href: Href
  linkLabel: string
}

const social = (label: string) => {
  const link = socials.find((s) => s.label === label)
  if (!link) throw new Error(`src/data/site.ts socials: no "${label}" entry`)
  return link.href
}

const groups: { title: string; links: InfoLink[] }[] = [
  {
    title: "The program",
    links: [
      {
        title: "FIRST Robotics Competition",
        description:
          "The program we compete in: a new game every January, a robot six weeks later.",
        href: links.frc,
        linkLabel: "firstinspires.org",
      },
      {
        title: "The Blue Alliance",
        description: `Our full competition record: every match, event, and award since ${team.rookieYear}.`,
        href: links.blueAlliance,
        linkLabel: `Team ${team.number} on TBA`,
      },
    ],
  },
  {
    title: "Team resources",
    links: [
      {
        title: "Hack JPS",
        description:
          "Our annual student hackathon: build and ship a project over one weekend.",
        href: links.hackJps,
        linkLabel: "hackjps.org",
      },
      {
        title: "Documentation",
        href: links.docs,
        linkLabel: new URL(links.docs).hostname,
      },
      {
        title: "Sponsorship packet",
        description:
          "The tiers, the benefits, and what sponsorship pays for, as a PDF.",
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
      { title: "TikTok", href: social("TikTok"), linkLabel: "@warhawks2554" },
      { title: "GitHub", href: social("GitHub"), linkLabel: "Team2554" },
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
      {
        title: "Sponsorship questions",
        href: `mailto:${sponsorship.contactEmail}`,
        linkLabel: sponsorship.contactEmail,
      },
    ],
  },
]

function DirectoryRow({ link }: { link: InfoLink }) {
  return (
    <li className="border-b">
      <AppLink
        href={link.href}
        className="row-hover grid items-center gap-1 py-3 sm:grid-cols-[1fr_auto] sm:gap-4"
      >
        <div>
          <h3 className="text-xl leading-tight font-extrabold">{link.title}</h3>
          {link.description && (
            <p className="text-muted-foreground">{link.description}</p>
          )}
        </div>
        <span className="flex items-center justify-between gap-2 font-bold text-team-text underline decoration-2 underline-offset-4">
          {link.linkLabel}
          <ArrowUpRight aria-hidden className="size-5 shrink-0" />
        </span>
      </AppLink>
    </li>
  )
}

export function InfoPage() {
  return (
    <div className="program-width program-pad">
      <Seo page="info" />
      <PageHeader
        compact
        title="Info & links"
        lead="Everything worth bookmarking: the program, our events, and where to find us."
      />
      {groups.map((group) => (
        <section
          key={group.title}
          className="mt-9 grid items-start border-t-4 border-team lg:grid-cols-[1fr_3fr] lg:gap-8"
        >
          <h2 className="eyebrow border-b-4 border-gold bg-team px-4 py-3 text-team-foreground">
            {group.title}
          </h2>
          <ul>
            {group.links.map((link) => (
              <DirectoryRow key={link.title} link={link} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
