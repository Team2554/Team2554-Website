import type { awards } from "@/data/site"

/** An event heading can have several awards, each with its own recipient. */
export function AwardRow({ award }: { award: (typeof awards)[number] }) {
  return (
    <div>
      <strong>{award.name.replaceAll(" \u2014 ", ", ")}</strong>
      {award.person && (
        <p className="font-semibold text-team-text">{award.person}</p>
      )}
    </div>
  )
}
