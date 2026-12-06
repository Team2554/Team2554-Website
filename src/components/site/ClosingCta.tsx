import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/site/Reveal"

/**
 * The front page's closing ask — the same two-line .cta-display,
 * backglow, and matched pill pair the /team and /sponsors pages end on.
 */
export function ClosingCta() {
  return (
    <section className="border-b">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal className="relative py-24 text-center sm:py-40">
          <div
            aria-hidden
            className="cta-glow pointer-events-none absolute bottom-20 left-1/2 h-64 w-[min(38rem,90%)] -translate-x-1/2 sm:bottom-28"
          />
          <h2 className="cta-display relative mx-auto text-[clamp(1.75rem,3.6vw,2.75rem)]">
            Be part of what we build.
            <br />
            Join the Warhawks today.
          </h2>
          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link to="/join" />}
            >
              Join the Team
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              nativeButton={false}
              render={<Link to="/sponsors" />}
            >
              Sponsor Us
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
