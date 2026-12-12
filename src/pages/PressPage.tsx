import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { press } from "@/data/site"
import { Seo } from "@/components/site/Seo"
import { AppLink } from "@/components/site/AppLink"
import { PageHeader } from "@/components/site/PageHeader"

type PressItem = (typeof press)[number]

/**
 * /press - every article, grouped by year, as a plain ledger.
 *
 * Same layout language as the award ledger on /awards: a year in the
 * left column, the entries for that year to its right, one hairline
 * between each. No imagery - the page is a list, not a gallery.
 *
 * An item without an `href` renders as plain text rather than a dead
 * link. An item without a `year` lands in the trailing "Undated"
 * group.
 */
export function PressPage() {
  const groups = React.useMemo(() => {
    const byYear = new Map<number | null, PressItem[]>()
    for (const item of press) {
      const key = item.year ?? null
      byYear.set(key, [...(byYear.get(key) ?? []), item])
    }
    return [...byYear.entries()].sort(([a], [b]) => {
      if (a === null) return 1
      if (b === null) return -1
      return b - a
    })
  }, [])

  return (
    <>
      <Seo page="press" />
      <PageHeader
        title="Warhawks in the press"
        lead="See what the media has to say about us."
      />

      <section className="border-b">
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 sm:pb-16">
          {groups.map(([year, items]) => (
            <div key={year ?? "undated"}>
              <div className="grid gap-x-10 gap-y-4 py-10 sm:grid-cols-[6rem_minmax(0,1fr)] sm:py-12">
                <h2 className="text-sm font-semibold text-team-text tabular-nums sm:pt-1">
                  {year ?? "Undated"}
                </h2>

                <ol className="border-t">
                  {items.map((item) => {
                    const body = (
                      <>
                        <p className="text-lead leading-snug font-semibold tracking-snug">
                          {item.outlet}
                        </p>
                        <p className="mt-3 text-pretty text-muted-foreground">
                          {item.title}
                          {item.href ? (
                            <ArrowUpRight
                              strokeWidth={1.5}
                              className="ml-1.5 inline size-4 align-[-2px] transition-transform group-hover:text-foreground motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                            />
                          ) : null}
                        </p>
                      </>
                    )

                    return (
                      <li key={item.title} className="border-b">
                        {item.href ? (
                          <AppLink
                            href={item.href}
                            className="row-hover group -mx-4 block px-4 py-6"
                          >
                            {body}
                          </AppLink>
                        ) : (
                          <div className="py-6">{body}</div>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
