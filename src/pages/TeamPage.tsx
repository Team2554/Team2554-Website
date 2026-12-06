import * as React from "react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/site/Reveal"
import { board, legacyPresidents, sectionColor } from "@/data/site"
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
 * A member tile, 1:1 with linear.app/about's team grid: a bare
 * grayscale portrait (no card, no border), name in white beneath it,
 * role in the accent under the name. Members without a photo hold
 * the same box with their initials so the grid never gaps.
 */
function MemberTile({ member }: { member: { name: string; role: string; image?: string } }) {
  return (
    <figure>
      <div className="bg-card img-outline relative aspect-square overflow-hidden rounded-lg">
        {member.image ? (
          /* object-top: the source headshots are portrait; a centred
             square crop takes the top of the head off. Anchoring to the
             top keeps the face whole and crops the torso instead. */
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            width={480}
            height={480}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <span className="text-muted-foreground/60 absolute inset-0 grid place-items-center text-2xl font-semibold tracking-tight">
            {initials(member.name)}
          </span>
        )}
      </div>
      <figcaption className="mt-3.5">
        <p className="text-sm font-semibold tracking-tight">{member.name}</p>
        <p className="text-muted-foreground mt-0.5 text-[13px]">{member.role}</p>
      </figcaption>
    </figure>
  )
}

/** /team — the executive board, laid out like linear.app/about:
 *  a split masthead (claim left, voice right), then a bare portrait
 *  grid per subteam. No cards, no borders — the faces are the page. */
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
                storytellers. We are a diverse team of students, all makers
                at heart.
              </p>
              <Link
                to="/join"
                className="text-muted-foreground hover:text-foreground group mt-5 -mb-3 inline-flex items-center gap-1.5 py-3 text-sm transition-colors"
              >
                Learn more
                <ArrowRight strokeWidth={1.5} className="size-3.5 transition-transform group-hover:translate-x-0.5" />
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
                    <Reveal key={`${m.name}-${m.role}`} delay={Math.min(i * 50, 200)}>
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
            <h2 className="cta-display text-[1.75rem] sm:text-[2rem]">Legacy</h2>
            <p className="text-muted-foreground mt-3 text-sm">
              Every past president of Team 2554
            </p>
            <dl className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {legacyPresidents.map((p) => (
                <div key={p.season} className="border-t py-4">
                  <dt className="accent-text text-xs font-medium tabular-nums">{p.season}</dt>
                  <dd className="mt-1 text-sm">{p.names}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Closing CTA — same pattern as /sponsors: two-line
              .cta-display ask, backglow, two rounded-full pills. */}
          <Reveal className="relative py-24 text-center sm:py-40">
            <div
              aria-hidden
              className="cta-glow pointer-events-none absolute bottom-20 left-1/2 h-64 w-[min(38rem,90%)] -translate-x-1/2 sm:bottom-28"
            />
            <h2 className="cta-display relative mx-auto text-[clamp(1.75rem,3.6vw,2.75rem)]">
              Be part of what we build.
              <br />
              Join the Warhawks today.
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
                render={<Link to="/#contact" />}
              >
                Contact Us
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
