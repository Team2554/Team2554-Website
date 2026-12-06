import { About } from "@/components/site/About"
import { Awards } from "@/components/site/Awards"
import { ClosingCta } from "@/components/site/ClosingCta"
import { Hero } from "@/components/site/Hero"
import { Seo } from "@/components/site/Seo"

/**
 * The front page, in the order a visitor needs it:
 *
 *   Hero    identity
 *   About   who we are
 *   Awards  what the work has earned
 *   CTA     join / sponsor  — same closing ask every other page ends on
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
      <Awards />
      <section className="border-b">
        <div className="mx-auto w-full max-w-6xl px-6">
          <ClosingCta
            lines={["Be part of what we build.", "Join the Warhawks today."]}
            primary={{ label: "Join the Team", href: "/join" }}
            secondary={{ label: "Sponsor Us", href: "/sponsors" }}
          />
        </div>
      </section>
    </>
  )
}
