import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { Reveal } from "@/components/site/Reveal"
import { press, sectionColor } from "@/data/site"
import { Seo } from "@/components/site/Seo"

type PressItem = (typeof press)[number]

/**
 * /press — every article, grouped by year, as a plain ledger.
 *
 * Same layout language as the award ledger on /awards: a year in the
 * left column, the entries for that year to its right, one hairline
 * between each. No imagery — the page is a list, not a gallery.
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
      <header
        style={{ ["--accent"]: sectionColor.press } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-6 sm:pt-24 sm:pb-8">
          <Reveal>
            <h1 className="cta-display text-[clamp(1.75rem,3.6vw,2.75rem)]">
              Warhawks In the Press.
              <span className="block text-muted-foreground">
                See what the media has to say about us.
              </span>
            </h1>
          </Reveal>
        </div>
      </header>

      <section
        className="border-b"
        style={{ ["--accent"]: sectionColor.press } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 sm:pb-16">
          {groups.map(([year, items], groupIndex) => (
            <Reveal
              key={year ?? "undated"}
              delay={Math.min(groupIndex * 60, 240)}
            >
              <div className="grid gap-x-10 gap-y-4 py-10 sm:grid-cols-[6rem_minmax(0,1fr)] sm:py-12">
                <h2 className="mono accent-text text-sm font-semibold tabular-nums sm:pt-1">
                  {year ?? "Undated"}
                </h2>

                <ol className="border-t">
                  {items.map((item) => {
                    const body = (
                      <>
                        <p className="text-[17px] leading-snug font-semibold tracking-[-0.01em]">
                          {item.outlet}
                        </p>
                        <p className="mt-3 text-pretty text-muted-foreground">
                          {item.title}
                          {item.href ? (
                            <ArrowUpRight
                              strokeWidth={1.5}
                              className="ml-1.5 inline size-4 align-[-2px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                            />
                          ) : null}
                        </p>
                      </>
                    )

                    return (
                      <li key={item.title} className="border-b">
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            className="row-hover group -mx-4 block rounded-lg px-4 py-6"
                          >
                            {body}
                          </a>
                        ) : (
                          <div className="py-6">{body}</div>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
