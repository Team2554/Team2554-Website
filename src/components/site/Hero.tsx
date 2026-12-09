import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

import { Picture } from "@/components/site/Picture"
import { Button } from "@/components/ui/button"
import { LOGO } from "@/lib/seo"
import { team } from "@/data/site"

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
        {/* The wordmark is the page's h1: its alt text is the accessible name. */}
        <h1 className="w-full max-w-3xl">
          <Picture
            src={LOGO.path}
            srcSet={LOGO.srcSet}
            avif={LOGO.avif}
            sizes={LOGO.sizes}
            width={LOGO.width}
            height={LOGO.height}
            alt={`${team.name}, FRC Team ${team.number}`}
            fetchPriority="high"
            className="w-full"
          />
        </h1>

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
            render={<Link to="/about#operations" />}
          >
            Outreach
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  )
}
