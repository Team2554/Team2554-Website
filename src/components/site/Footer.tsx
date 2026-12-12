import { AppLink } from "@/components/site/AppLink"
import { firstLogo, links, socials, team } from "@/data/site"
import type { Href } from "@/lib/seo"

type FooterLink = { label: string; href: Href }

// Grouped by intent: what you can read, what you can do, where else
// the team lives. Home lives on the logo and socials beside it,
// so neither repeats here. There is deliberately no link to
// jpsrobotics2554.org: this site is it.
const groups: { title: string; links: FooterLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Awards", href: "/awards" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Join the team", href: "/join" },
      { label: "Become a sponsor", href: "/sponsors#support" },
      { label: "Contact us", href: `mailto:${team.email}` },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Press", href: "/press" },
      { label: "Info & links", href: "/info" },
      { label: "Documentation", href: links.docs },
      { label: "Hack JPS", href: links.hackJps },
      { label: "The Blue Alliance", href: links.blueAlliance },
    ],
  },
]

export function Footer() {
  return (
    <footer className="field bg-team-hover">
      <div className="program-width flex flex-wrap items-center justify-between gap-5 py-8">
        <AppLink
          className="flex items-center gap-4 font-semibold"
          href={links.frc}
        >
          <img
            src={firstLogo.src}
            alt={firstLogo.name}
            width={firstLogo.width}
            height={firstLogo.height}
            loading="lazy"
            decoding="async"
            className="w-20"
          />
          <span>
            Team {team.number}, {team.district}
            <br />
            Competing since {team.rookieYear}
          </span>
        </AppLink>
        <div className="grid grid-cols-3 items-center gap-x-5 sm:flex">
          {socials.map(({ label, href }) => (
            <AppLink
              key={label}
              href={href}
              className="inline-flex min-h-11 items-center font-semibold"
            >
              {label}
            </AppLink>
          ))}
        </div>
        <nav
          aria-label="Site index"
          className="flex w-full flex-wrap justify-between gap-x-6 border-t border-border/40 pt-4"
        >
          {groups.map((group) => (
            <div className="flex flex-wrap gap-x-5" key={group.title}>
              {group.links.map((link) => (
                <AppLink
                  key={link.href}
                  href={link.href}
                  className="min-w-11 py-3 text-sm font-semibold"
                >
                  {link.label}
                </AppLink>
              ))}
            </div>
          ))}
        </nav>
      </div>
    </footer>
  )
}
