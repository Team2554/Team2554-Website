import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

import { ClosingCta } from "@/components/site/ClosingCta"
import { Reveal } from "@/components/site/Reveal"
import {
  board,
  legacyPresidents,
  sectionColor,
  team,
  type Member,
} from "@/data/site"
import { Seo } from "@/components/site/Seo"

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

/**
 * A member tile: a bare portrait (no card, no border), the name
 * beneath it, the role under that. Members without a photo hold the
 * same box with their initials so the grid never gaps.
 */
function MemberTile({ member }: { member: Member }) {
  return (
    <figure>
      <div className="img-outline relative aspect-[4/5] overflow-hidden rounded-lg bg-card">
        {member.image ? (
          /* 4:5 matches the 480x600 portraits, so the whole photo shows
             down to the waist. object-top keeps the face whole on the
             few older, taller files. */
          <img
            src={member.image.src}
            alt={member.name}
            width={member.image.width}
            height={member.image.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-2xl font-semibold tracking-tight text-muted-foreground/60">
            {initials(member.name)}
          </span>
        )}
      </div>
      <figcaption className="mt-3.5">
        <p className="text-sm font-semibold tracking-tight">{member.name}</p>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          {member.role}
        </p>
      </figcaption>
    </figure>
  )
}

/** /team — the executive board: a split masthead (claim left, voice
 *  right), then a bare portrait grid per group. No cards, no borders;
 *  the faces are the page. */
export function TeamPage() {
  return (
    <>
      <Seo page="team" />
      <section
        className="border-b"
        style={{ ["--accent"]: sectionColor.team } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-24">
          {/* Split masthead: headline left, statement + recruiting
              link right — the reference's exact arrangement. */}
          <Reveal className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <h1 className="cta-display max-w-md text-[clamp(1.9rem,3.6vw,2.6rem)]">
              Meet the team behind the Warhawks
            </h1>
            {/* The voice statement is desktop furniture — on a phone it
                pushes the faces (the point of the page) below the fold,
                so it only appears from sm up. */}
            <div className="hidden max-w-lg sm:block">
              <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
                We are builders and programmers. Problem solvers and
                storytellers. We are a diverse team of students, all makers at
                heart.
              </p>
              <Link
                to="/join"
                className="group mt-5 -mb-3 inline-flex items-center gap-1.5 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Learn more
                <ArrowUpRight
                  strokeWidth={1.5}
                  className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-20 space-y-20 sm:mt-24">
            {board.map((group) => (
              <div key={group.group}>
                <Reveal>
                  <h2 className="eyebrow accent-text">{group.group}</h2>
                </Reveal>
                <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4">
                  {group.members.map((m, i) => (
                    <Reveal
                      key={`${m.name}-${m.role}`}
                      delay={Math.min(i * 50, 200)}
                    >
                      <MemberTile member={m} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Legacy — every past president, names only, in columns
              ruled like the rest of the page. */}
          <Reveal className="mt-28 sm:mt-32">
            <h2 className="cta-display text-[1.75rem] sm:text-[2rem]">
              Legacy
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Every past president of Team 2554
            </p>
            <dl className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {legacyPresidents.map((p) => (
                <div key={p.season} className="border-t py-4">
                  <dt className="accent-text text-xs font-medium tabular-nums">
                    {p.season}
                  </dt>
                  <dd className="mt-1 text-sm">{p.names}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <ClosingCta
            lines={["Be part of what we build.", "Join the Warhawks today."]}
            primary={{ label: "Join the Team", href: "/join" }}
            secondary={{ label: "Contact Us", href: `mailto:${team.email}` }}
          />
        </div>
      </section>
    </>
  )
}
