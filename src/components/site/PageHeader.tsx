import type { ReactNode } from "react"

/** Use compact inside a page that already provides its own gutters. */
export function PageHeader({
  title,
  lead,
  compact,
}: {
  title: ReactNode
  lead?: ReactNode
  compact?: boolean
}) {
  return (
    <header
      className={
        compact
          ? undefined
          : "mx-auto w-full max-w-6xl px-6 pt-16 pb-6 sm:pt-24 sm:pb-8"
      }
    >
      <h1 className="cta-display text-display">{title}</h1>
      {lead && (
        <p className="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">
          {lead}
        </p>
      )}
    </header>
  )
}
