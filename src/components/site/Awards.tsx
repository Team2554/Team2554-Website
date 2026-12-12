import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { awards } from "@/data/site"

const seasons = [...new Set(awards.map((award) => award.year))].sort(
  (a, b) => b - a
)

export function Awards() {
  const [selected, select] = useState<number>()
  const season = selected ?? seasons[0]
  const results = awards.filter((a) => a.year === season)
  const events = [...new Set(results.map((a) => a.event))]
  if (!season) return null
  return (
    <section id="awards" className="results" aria-label="Competition results">
      <div className="season">
        <h2>Results</h2>
        <label className="relative flex items-center">
          <span className="sr-only">Season</span>
          <select
            aria-controls="results"
            value={season}
            onChange={(e) => select(Number(e.target.value))}
            className="min-h-11 appearance-none pr-8 text-xl font-extrabold"
          >
            {seasons.map((year) => (
              <option key={year}>{year}</option>
            ))}
          </select>
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute right-0 size-5"
          />
        </label>
      </div>
      <div aria-live="polite" id="results" className="min-w-0 overflow-clip">
        <ul key={season} className={selected ? "changed" : undefined}>
          {events.map((event) => (
            <li key={event}>
              <h3>{event}</h3>
              {results
                .filter((a) => a.event === event)
                .map(({ name, person }) => (
                  <div key={name}>
                    <strong>{name.replaceAll(" \u2014 ", ", ")}</strong>
                    {person && <p>{person}</p>}
                  </div>
                ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
