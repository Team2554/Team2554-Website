import { ArrowUpRight } from "lucide-react"
import { AppLink } from "@/components/site/AppLink"
import { PageHeader } from "@/components/site/PageHeader"
import { Seo } from "@/components/site/Seo"
import { sponsors, sponsorship, team } from "@/data/site"
import type { Href } from "@/lib/seo"
import { spellCount } from "@/lib/utils"

const contact: Href = `mailto:${sponsorship.contactEmail}?cc=${team.email}&subject=${encodeURIComponent(
  `Sponsorship inquiry - FRC Team ${team.number}`
)}`

function Support() {
  return (
    <section
      className="field tickets program-pad"
      id="support"
      aria-label="Support the team"
    >
      <div className="program-width">
        <article>
          <h2>Sponsor the Warhawks</h2>
          <p>
            Help build our next robot. Our {sponsorship.packetSeason} packet
            lists sponsorship levels and benefits.
          </p>
          <AppLink
            href={sponsorship.packetUrl}
            className="inline-flex min-h-11 items-center gap-2"
          >
            Sponsorship packet (PDF){" "}
            <ArrowUpRight aria-hidden className="size-5" />
          </AppLink>
        </article>
        <article>
          <h2>Contact our team</h2>
          <p>
            Email us about current sponsor options. In-kind gifts of materials,
            machining, or expertise may qualify for a higher level.
          </p>
          <AppLink
            href={contact}
            className="inline-flex min-h-11 items-center gap-2 text-base"
          >
            {sponsorship.contactEmail}{" "}
            <ArrowUpRight aria-hidden className="size-5" />
          </AppLink>
        </article>
      </div>
    </section>
  )
}

export function SponsorsPage() {
  return (
    <>
      <Seo page="sponsors" />
      <section className="program-width program-pad">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <PageHeader
            compact
            title="Our sponsors"
            lead={`${spellCount(sponsors.length)} companies and neighbors support our team.`}
          />
          <AppLink
            href="/sponsors#support"
            className="inline-flex min-h-11 items-center font-bold text-team-text underline decoration-2 underline-offset-4"
          >
            How to sponsor us
          </AppLink>
        </div>
        <ul className="mt-9 grid gap-x-10 border-t-4 border-team lg:grid-cols-2">
          {sponsors.map(({ name, logo, blurb }, index) => (
            <li
              key={name}
              className="grid items-center gap-3 border-b py-5 text-center sm:grid-cols-[10rem_1fr] sm:text-left"
            >
              {logo && (
                <img
                  src={logo.src}
                  width={logo.width}
                  height={logo.height}
                  alt=""
                  loading={index < 2 ? "eager" : "lazy"}
                  decoding="async"
                  className="mx-auto h-16 w-40 object-contain"
                />
              )}
              <div className={logo ? undefined : "sm:col-span-2"}>
                <h2 className="eyebrow text-team-text">{name}</h2>
                <p className="mt-2 text-muted-foreground">{blurb}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <Support />
    </>
  )
}
