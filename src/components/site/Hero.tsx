import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"

/**
 * Hero — the Warhawks wordmark centred on the canvas with two actions
 * beneath it, nothing else. The earlier orbit of photo tiles crowded
 * the fold; the photos still appear in the sections further down.
 */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b">
      {/* The same backglow the closing CTAs use — one soft pool of the
          team green behind the wordmark and its two actions. Sits
          outside .hero-rise so it is not staggered in with the copy. */}
      <div
        aria-hidden
        className="cta-glow pointer-events-none absolute top-1/2 left-1/2 h-72 w-[min(44rem,90%)] -translate-x-1/2 -translate-y-[40%] sm:h-96"
      />
      <div className="hero-rise relative mx-auto flex min-h-[26rem] w-full max-w-5xl flex-col items-center justify-center px-6 py-16 text-center sm:min-h-[34rem] sm:py-20 lg:min-h-[42rem]">
        <img
          src="/warhawks-logo-2-smol_orig.png"
          alt="The Warhawks, FRC Team 2554"
          width={1500}
          height={236}
          className="w-full max-w-3xl"
        />

        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-12">
          <Button
            size="lg"
            variant="team"
            nativeButton={false}
            render={<Link to="/#about" />}
          >
            Learn More
            <ArrowRight data-icon="inline-end" />
          </Button>
          <Button
            size="lg"
            variant="secondary"
            nativeButton={false}
            render={<Link to="/#events" />}
          >
            Outreach
            <ArrowUpRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  )
}
