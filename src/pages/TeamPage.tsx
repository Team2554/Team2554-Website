import { AppLink } from "@/components/site/AppLink"
import { ClosingCta } from "@/components/site/ClosingCta"
import { PageHeader } from "@/components/site/PageHeader"
import { Picture } from "@/components/site/Picture"
import { Seo } from "@/components/site/Seo"
import {
  board,
  currentSeason,
  legacyPresidents,
  team,
  type Member,
} from "@/data/site"

function RosterCard({
  member,
  eager = false,
}: {
  member: Member
  eager?: boolean
}) {
  const { name, role, image } = member
  return (
    <figure>
      {image ? (
        <div className="portrait relative overflow-hidden bg-card">
          <Picture
            {...image}
            alt=""
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      ) : (
        <div
          aria-hidden
          className="portrait grid place-items-center bg-team font-display text-display text-gold"
        >
          {name
            .split(" ")
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase()}
        </div>
      )}
      <figcaption>
        <h3>{name}</h3>
        {role}
      </figcaption>
    </figure>
  )
}

function HonourRoll() {
  return (
    <section className="program-width program-pad grid gap-8 lg:grid-cols-3">
      <div>
        <h2 className="program-heading">Legacy</h2>
        <p className="mt-4 text-xl font-bold">Presidents’ honour roll</p>
        <p className="text-muted-foreground">
          Every past president of Team {team.number}
        </p>
      </div>
      <dl className="border-t-4 border-gold lg:col-span-2">
        {legacyPresidents.map(({ season, names }) => (
          <div
            key={season}
            className="grid gap-x-6 border-b py-4 sm:grid-cols-[auto_1fr]"
          >
            <dt className="text-lg font-extrabold text-team-text tabular-nums">
              {season}
            </dt>
            <dd className="text-lg">{names}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function RosterGroup({ group, members }: (typeof board)[number]) {
  // Keep six-person groups in two even rows and smaller groups on one line.
  const columns =
    members.length === 5
      ? "lg:grid-cols-5"
      : members.length === 4
        ? "lg:grid-cols-4"
        : ""
  return (
    <section className="program-width border-b py-10">
      <h2 className="cta-display mb-4 text-section sm:text-section-lg">
        {group}
      </h2>
      <div className={`lineup grid-cols-3 ${columns}`}>
        {members.map((member) => (
          <RosterCard key={`${member.name}-${member.role}`} member={member} />
        ))}
      </div>
    </section>
  )
}

const [leadership, ...subteams] = board

export function TeamPage() {
  return (
    <>
      <Seo page="team" />
      <div className="program-width py-8">
        <PageHeader
          compact
          title="Meet the Warhawks"
          lead="Meet the presidents and captains who lead our subteams."
        />
      </div>
      <section className="field py-10">
        <div className="lineup program-width">
          <div>
            <h2 className="text-section sm:text-section-lg">
              {leadership.group}
            </h2>
            <p className="tabular-nums">
              {currentSeason}–{currentSeason + 1} executive board
            </p>
            <AppLink className="inline-flex min-h-11 items-center" href="/join">
              How to join
            </AppLink>
          </div>
          {leadership.members.map((member) => (
            <RosterCard key={member.name} member={member} eager />
          ))}
        </div>
      </section>
      <div className="bg-card">
        {subteams.map((group) => (
          <RosterGroup key={group.group} {...group} />
        ))}
      </div>
      <HonourRoll />
      <ClosingCta
        className="program-width border-t"
        lines={["Interested in robotics?", "Get involved next season."]}
        primary={{ label: "Join the Team", href: "/join" }}
        secondary={{ label: "Contact Us", href: `mailto:${team.email}` }}
      />
    </>
  )
}
