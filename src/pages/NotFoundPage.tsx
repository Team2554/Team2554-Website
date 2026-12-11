import { PageHeader } from "@/components/site/PageHeader"
import * as React from "react"
import { ArrowRight } from "lucide-react"

import { AppLink } from "@/components/site/AppLink"
import { Button } from "@/components/ui/button"
import { notFound } from "@/lib/seo"

/**
 * Any URL that is not a route. The build also renders this to
 * dist/404.html, which the hosts serve with a 404 status.
 */
export function NotFoundPage() {
  // Client-side arrivals (a link inside the app) keep the old tab title otherwise.
  React.useEffect(() => {
    document.title = notFound.title
  }, [])

  return (
    <section className="program-pad">
      <div className="results">
        <div className="season">
          <span className="font-display text-display">404</span>
        </div>
        <div className="program-width program-pad">
          <PageHeader
            compact
            title="Out of bounds"
            lead="This page does not exist. The link may be old or mistyped."
          />
          <div className="actions justify-start">
            <Button
              size="lg"
              nativeButton={false}
              render={<AppLink href="/" />}
            >
              Back to home <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              nativeButton={false}
              render={<AppLink href="/about" />}
            >
              About the team <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
