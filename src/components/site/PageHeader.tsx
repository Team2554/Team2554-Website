import * as React from "react"

import { Reveal } from "@/components/site/Reveal"

export function PageHeader({
  title,
  lead,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
}) {
  return (
    <header>
      <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-6 sm:pt-24 sm:pb-8">
        <Reveal>
          <h1 className="cta-display text-display">{title}</h1>
          {lead ? (
            <p className="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">
              {lead}
            </p>
          ) : null}
        </Reveal>
      </div>
    </header>
  )
}
