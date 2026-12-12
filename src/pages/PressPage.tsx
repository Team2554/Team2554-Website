import { ArrowUpRight } from "lucide-react"

import { AppLink } from "@/components/site/AppLink"
import { PageHeader } from "@/components/site/PageHeader"
import { Seo } from "@/components/site/Seo"
import { press } from "@/data/site"

type PressItem = (typeof press)[number]

const years = [...new Set(press.map((item) => item.year))].sort(
  (a, b) => (b ?? 0) - (a ?? 0)
)

function Clipping({ item }: { item: PressItem }) {
  const body = (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 lg:block">
        <p className="text-lg font-extrabold text-team-text">{item.outlet}</p>
        <p className="text-muted-foreground tabular-nums">
          {item.date ?? item.year}
        </p>
      </div>
      <div className="max-w-3xl">
        <h3 className="text-2xl leading-tight font-extrabold decoration-gold decoration-2 underline-offset-4 group-hover:underline sm:text-section">
          {item.title}
          {item.href && (
            <>
              {"\u00a0"}
              <ArrowUpRight
                aria-hidden
                className="inline size-5 text-team-text"
              />
            </>
          )}
        </h3>
        <p className="mt-3 text-lead leading-relaxed text-muted-foreground">
          {item.summary}
        </p>
      </div>
    </>
  )
  const layout = "grid gap-3 py-6 lg:grid-cols-[1fr_3fr] lg:gap-8"
  return (
    <article className="border-b">
      {item.href ? (
        <AppLink
          className={`group ${layout}`}
          href={item.href}
          aria-label={`${item.title} (${item.outlet})`}
        >
          {body}
        </AppLink>
      ) : (
        <div className={layout}>{body}</div>
      )}
    </article>
  )
}

export function PressPage() {
  return (
    <>
      <Seo page="press" />
      <div className="program-width py-8">
        <PageHeader
          compact
          title="Warhawks in the press"
          lead="Coverage of Hack JPS and VisualEyes, our project for blind and low-vision users."
        />
      </div>
      <div className="program-width space-y-8 pb-16">
        {years.map((year) => (
          <section key={year ?? "undated"}>
            <h2 className="border-l-8 border-gold bg-team px-4 py-2 text-2xl font-extrabold text-team-foreground tabular-nums">
              {year ?? "Undated"}
            </h2>
            {press
              .filter((item) => item.year === year)
              .map((item) => (
                <Clipping key={item.title} item={item} />
              ))}
          </section>
        ))}
      </div>
    </>
  )
}
