import type { awards } from "@/data/site"

/** One line of the award ledger: year, award, event. Shared by the front page and /awards. */
export function AwardRow({ award }: { award: (typeof awards)[number] }) {
  return (
    <li className="row-hover grid gap-x-6 gap-y-2 border-b py-6 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(12rem,0.65fr)] sm:items-baseline">
      <span className="mono text-sm font-semibold text-team-text tabular-nums">
        {award.year}
      </span>
      <p className="font-medium tracking-tight text-pretty">
        {award.name}
        {award.person ? (
          <span className="font-normal text-muted-foreground">
            {" "}
            — {award.person}
          </span>
        ) : null}
      </p>
      <p className="text-sm text-muted-foreground sm:text-right">
        {award.event}
      </p>
    </li>
  )
}
