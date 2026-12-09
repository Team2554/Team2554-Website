import * as React from "react"
import { ArrowRight } from "lucide-react"

import { AppLink } from "@/components/site/AppLink"
import { Reveal } from "@/components/site/Reveal"
import { Button } from "@/components/ui/button"
import { sectionColor } from "@/data/site"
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
    <section
      className="border-b"
      style={{ ["--accent"]: sectionColor.contact } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24 lg:min-h-[60vh]">
        <Reveal>
          <h1 className="cta-display text-[clamp(1.75rem,3.6vw,2.75rem)]">
            This page does not exist.
            <span className="block text-muted-foreground">
              The link may be old or mistyped.
            </span>
          </h1>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button
              size="lg"
              nativeButton={false}
              render={<AppLink href="/" />}
            >
              Back to home
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              nativeButton={false}
              render={<AppLink href="/about" />}
            >
              About the team
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
