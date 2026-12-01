import * as React from "react"

import { Button } from "@/components/ui/button"
import { ClosingCta } from "@/components/site/ClosingCta"
import { Reveal } from "@/components/site/Reveal"
import { SponsorStrip } from "@/components/site/SponsorStrip"
import { sectionColor, sponsors, sponsorship, team } from "@/data/site"
import { Seo } from "@/components/site/Seo"

/**
 * /sponsors — the companies backing the team, and what it takes to
 * join them.
 *
 * Same shape as /team and /press: a page masthead, then one bordered
 * section carrying the full list. The front page keeps a short
 * sponsor strip; the tiers and their dollar figures live here only.
 *
 * Tier copy comes from `sponsorship` in data/site.ts, transcribed
 * from the team's own packet (public/sponsorship-packet.pdf).
 */
/** Spells small counts out — "Eight companies", not "8 companies".
 *  Falls back to digits past twelve, where a numeral reads better. */
function spellCount(n: number) {
  const words = [
    "Zero", "One", "Two", "Three", "Four", "Five", "Six",
    "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
  ]
  return words[n] ?? String(n)
}

export function SponsorsPage() {
  // Sponsors without a usable mark fill a bare name/description
  // table beneath the shared logo strip.
  const withoutLogos = sponsors.filter((s) => !s.logo)

  return (
    <>
      <Seo page="sponsors" />
      <section
        className="border-b"
        style={{ ["--accent"]: sectionColor.sponsors } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
          {/* Two-tone headline: the claim in white, the elaboration in
              gray — never inverted (DESIGN.md, composition rule 4). */}
          <Reveal>
            {/* Same voice as the closing CTA — .cta-display, full
                container width, no max-w cap. */}
            <h1 className="cta-display text-[clamp(1.75rem,3.6vw,2.75rem)]">
              Powered by our community of supporters.{" "}
              <span className="text-muted-foreground">
                {spellCount(sponsors.length)} companies and neighbors funding the
                engineers, the builders, and the marketers of the future.
              </span>
            </h1>
          </Reveal>

          {/* The logo strip — shared with the front-page About section. */}
          <Reveal delay={80}>
            <SponsorStrip className="mt-16 sm:mt-24" />
          </Reveal>

          {/* Sponsors without a usable mark. No column headers — the
              rows are self-explanatory: name left, description right. */}
          <Reveal delay={140}>
            <ul className="mt-16 border-t sm:mt-20">
              {withoutLogos.map((s) => (
                <li
                  key={s.name}
                  className="row-hover grid gap-x-8 gap-y-1 border-b py-5 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]"
                >
                  <p className="text-sm font-semibold tracking-tight">{s.name}</p>
                  <p className="text-muted-foreground text-sm text-pretty sm:justify-self-end sm:text-right">
                    {s.blurb}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* The packet PDF is the canonical tier list, so the page ends
              on one ask rather than repeating the tiers. */}
          <ClosingCta lines={["Help build the future.", "Become a sponsor today."]}>
            <Button
              size="lg"
              nativeButton={false}
              className="rounded-full px-7"
              render={
                <a
                  href={`mailto:${sponsorship.contactEmail}?cc=${team.email}&subject=${encodeURIComponent(
                    "Sponsorship enquiry: FRC Team 2554"
                  )}`}
                />
              }
            >
              Contact Us
            </Button>
            <Button
              size="lg"
              variant="secondary"
              nativeButton={false}
              className="rounded-full px-7"
              render={<a href={sponsorship.packetUrl} target="_blank" rel="noreferrer" />}
            >
              Sponsorship Packet
            </Button>
          </ClosingCta>
        </div>
      </section>
    </>
  )
}
