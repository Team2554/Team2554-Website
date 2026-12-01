import { About } from "@/components/site/About"
import { Awards } from "@/components/site/Awards"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { ClosingCta } from "@/components/site/ClosingCta"
import { Hero } from "@/components/site/Hero"
import { Seo } from "@/components/site/Seo"
import { Stats } from "@/components/site/Stats"

/**
 * The front page, in the order a visitor needs it:
 *
 *   Hero    identity
 *   About   who we are
 *   Stats   the team in four numbers
 *   Awards  what the work has earned
 *   CTA     join / sponsor
 *
 * The board, sponsors, and press coverage each have their own page.
 * Keeping those off the home page prevents it becoming a scroll with
 * no argument.
 */
export function HomePage() {
  return (
    <>
      <Seo page="home" />
      <Hero />
      <About />
      <Stats />
      <Awards />
      <section className="border-b">
        <div className="mx-auto w-full max-w-6xl px-6">
          <ClosingCta lines={["Be part of what we build.", "Join the Warhawks today."]}>
            <Button
              size="lg"
              nativeButton={false}
              className="rounded-full px-7"
              render={<Link to="/join" />}
            >
              Join the Team
            </Button>
            <Button
              size="lg"
              variant="secondary"
              nativeButton={false}
              className="rounded-full px-7"
              render={<Link to="/sponsors" />}
            >
              Sponsor Us
            </Button>
          </ClosingCta>
        </div>
      </section>
    </>
  )
}
