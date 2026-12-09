import * as React from "react"

import { ClosingCta } from "@/components/site/ClosingCta"
import { Reveal } from "@/components/site/Reveal"
import { SponsorStrip } from "@/components/site/SponsorStrip"
import { sectionColor, sponsors, sponsorship, team } from "@/data/site"
import { Seo } from "@/components/site/Seo"
import { spellCount } from "@/lib/utils"

/**
 * /sponsors — the sponsor logo strip, the sponsors without a mark,
 * and the closing ask. The front page carries only the strip. The
 * sponsorship tiers live in the packet PDF (`sponsorship` in
 * data/site.ts transcribes them for structured data).
 */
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
            <h1 className="cta-display text-[clamp(1.75rem,3.6vw,2.75rem)] text-pretty">
              Powered by our community of supporters.{" "}
              <span className="text-muted-foreground">
                {spellCount(sponsors.length)} companies and neighbors funding
                the engineers, the builders, and the marketers of the future.
              </span>
            </h1>
          </Reveal>

          {/* The logo strip — shared with the front-page About section. */}
          <Reveal delay={80}>
            <SponsorStrip eager className="mt-16 sm:mt-24" />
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
                  <p className="text-sm font-semibold tracking-tight">
                    {s.name}
                  </p>
                  <p className="text-sm text-pretty text-muted-foreground sm:justify-self-end sm:text-right">
                    {s.blurb}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* The tier wall is gone: the packet PDF is the canonical tier
              list, and the page ends on one clear ask. */}
          <ClosingCta
            lines={["Help build the future.", "Become a sponsor today."]}
            primary={{
              label: "Contact Us",
              href: `mailto:${sponsorship.contactEmail}?cc=${team.email}&subject=${encodeURIComponent(
                `Sponsorship enquiry — FRC Team ${team.number}`
              )}`,
            }}
            secondary={{
              label: "Sponsorship Packet",
              href: sponsorship.packetUrl,
            }}
          />
        </div>
      </section>
    </>
  )
}
