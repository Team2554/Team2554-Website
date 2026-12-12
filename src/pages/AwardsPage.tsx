import { AwardRow } from "@/components/site/AwardRow"
import { PageHeader } from "@/components/site/PageHeader"
import { Seo } from "@/components/site/Seo"
import { awards, team } from "@/data/site"

const seasons = [...new Set(awards.map(({ year }) => year))].sort(
  (a, b) => b - a
)

function SeasonResults({ year }: { year: number }) {
  const results = awards.filter((award) => award.year === year)
  const events = [...new Set(results.map((award) => award.event))]
  return (
    <section className="results" aria-labelledby={`season-${year}`}>
      <div className="season">
        <h2 id={`season-${year}`}>
          <span className="sr-only">Season </span>
          <span className="font-sans text-section font-extrabold tabular-nums sm:text-section-lg">
            {year}
          </span>
        </h2>
      </div>
      <ul className={events.length === 2 ? "grid-cols-2" : undefined}>
        {events.map((event) => (
          <li key={event}>
            <h3>{event}</h3>
            <div className="space-y-3">
              {results
                .filter((award) => award.event === event)
                .map((award) => (
                  <AwardRow
                    key={`${award.name}-${award.person ?? "team"}`}
                    award={award}
                  />
                ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function AwardsPage() {
  return (
    <>
      <Seo page="awards" />
      <div className="program-width py-8">
        <PageHeader
          compact
          title="Awards and recognition"
          lead={`Team ${team.number} results since our rookie season in ${team.rookieYear}.`}
        />
      </div>
      {seasons.map((year) => (
        <SeasonResults key={year} year={year} />
      ))}
    </>
  )
}
