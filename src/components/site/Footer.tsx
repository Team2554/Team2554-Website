import * as React from "react"
import { Link } from "react-router-dom"

import { team } from "@/data/site"

/* Brand icons, inlined — lucide-react no longer ships brand marks.
   Paths are the classic lucide outlines, stroked in currentColor. */
function IconBase(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[18px]"
      aria-hidden
      {...props}
    />
  )
}

function InstagramIcon() {
  return (
    <IconBase>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </IconBase>
  )
}

function YoutubeIcon() {
  return (
    <IconBase>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </IconBase>
  )
}

function FacebookIcon() {
  return (
    <IconBase>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </IconBase>
  )
}

function TiktokIcon() {
  return (
    <IconBase>
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </IconBase>
  )
}

function GithubIcon() {
  return (
    <IconBase>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </IconBase>
  )
}

type FooterLink = {
  label: string
  href: string
  /** External links open in a new tab; internal ones use the router. */
  external?: boolean
}

/**
 * There is deliberately NO "main site" link here. This site IS the
 * team's main site — linking jpsrobotics2554.org from its own footer
 * sent visitors in a circle. External destinations live under
 * Community only.
 *
 * Groups are by INTENT, not by link mechanics: what you can read,
 * what you can do, where else the team lives.
 */
/*
 * Three groups, no overlaps:
 *   Pages         — the site map (Home lives on the logo, socials
 *                   live on the icon row, so neither repeats here)
 *   Get involved  — the three actions a visitor can take
 *   Resources     — off-site destinations and documents
 */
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
      { label: "Become a sponsor", href: "/sponsors" },
      { label: "Contact us", href: "/info#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Press", href: "/press" },
      { label: "Info & links", href: "/info" },
      { label: "Documentation", href: "https://docs.jpsrobotics2554.org", external: true },
      { label: "Hack JPS", href: "https://hackjps.org", external: true },
      { label: "The Blue Alliance", href: "https://www.thebluealliance.com/team/2554", external: true },
    ],
  },
]

function FooterAnchor({ link }: { link: FooterLink }) {
  // py-2 below sm lifts each row to a ~36px touch target (the column
  // gap shrinks to match, so the list occupies similar space); sm+
  // keeps the original tight desktop rhythm.
  const className = "text-muted-foreground hover:text-foreground py-2 text-sm sm:py-0"

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" className={className}>
        {link.label}
      </a>
    )
  }
  return (
    <Link to={link.href} className={className}>
      {link.label}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="overflow-hidden border-t">
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <img
              src="/logo-icon.png"
              alt="The Warhawks, Team 2554"
              width={65}
              height={38}
              className="h-7 w-auto object-contain"
            />
            <p className="text-muted-foreground mt-5 max-w-xs text-sm text-pretty">
              Empowering students to innovate and make impact through FIRST
              Robotics competition.
            </p>
            <div className="mt-5 flex items-center gap-5">
              <a
                href="https://www.instagram.com/jpsrobotics2554/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-muted-foreground hover:text-foreground -m-3 p-3 transition-colors"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.youtube.com/@warhawksteam2554"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="text-muted-foreground hover:text-foreground -m-3 p-3 transition-colors"
              >
                <YoutubeIcon />
              </a>
              <a
                href="https://www.facebook.com/jpsrobotics/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-muted-foreground hover:text-foreground -m-3 p-3 transition-colors"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.tiktok.com/@warhawks2554"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="text-muted-foreground hover:text-foreground -m-3 p-3 transition-colors"
              >
                <TiktokIcon />
              </a>
              <a
                href="https://github.com/Team2554"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-muted-foreground hover:text-foreground -m-3 p-3 transition-colors"
              >
                <GithubIcon />
              </a>
            </div>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <p className="eyebrow">{group.title}</p>
              <nav className="mt-4 flex flex-col items-start gap-0.5 sm:gap-2.5">
                {group.links.map((link) => (
                  <FooterAnchor key={link.href} link={link} />
                ))}
              </nav>
            </div>
          ))}
        </div>

        {/* The whole bottom edge belongs to the numeral. Rendered as
            SVG text: vector-crisp at any size, and textLength pins the
            digits to the container's exact width, so it always runs
            edge-to-edge no matter the screen. */}
        <div aria-hidden className="mt-20 sm:mt-36">
          {/* The viewBox carries ~8 units of bleed on every side —
              digit overshoot and half the stroke land outside the
              glyph box and were getting clipped without it. */}
          <svg
            viewBox="0 0 776 212"
            preserveAspectRatio="xMidYMax meet"
            className="block w-full"
          >
            <text
              x="8"
              y="202"
              textLength="760"
              lengthAdjust="spacingAndGlyphs"
              fontFamily="'Inter Variable', sans-serif"
              fontWeight="800"
              fontSize="270"
              letterSpacing="-0.04em"
              // Stroke first, then a background fill on top: Inter's
              // variable glyphs have overlapping contours, and a bare
              // stroke draws every one of them inside the digits.
              fill="var(--background)"
              paintOrder="stroke"
              stroke="color-mix(in oklch, var(--c-season) 60%, transparent)"
              strokeWidth="5"
            >
              {team.number}
            </text>
          </svg>
        </div>
      </div>
    </footer>
  )
}
