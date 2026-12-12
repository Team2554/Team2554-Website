import { PageHeader } from "@/components/site/PageHeader"
import { ClosingCta } from "@/components/site/ClosingCta"
import { SponsorStrip } from "@/components/site/SponsorStrip"
import { sponsors, sponsorship, team } from "@/data/site"
import { Seo } from "@/components/site/Seo"
import { spellCount } from "@/lib/utils"

/**
 * /sponsors - the sponsor logo strip, the sponsors without a mark,
 * and the closing ask. The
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
      <section className="border-b">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
          <PageHeader
            compact
            title="Our sponsors"
            lead={`${spellCount(sponsors.length)} companies and neighbors support our team.`}
          />

          <SponsorStrip eager className="mt-16 sm:mt-24" />

          {/* Sponsors without a usable mark. No column headers - the
              rows are self-explanatory: name left, description right. */}
          <ul className="mt-16 border-t sm:mt-20">
            {withoutLogos.map((s) => (
              <li
                key={s.name}
                className="row-hover grid gap-x-8 gap-y-1 border-b py-5 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]"
              >
                <p className="text-sm font-semibold tracking-tight">{s.name}</p>
                <p className="text-sm text-pretty text-muted-foreground sm:justify-self-end sm:text-right">
                  {s.blurb}
                </p>
              </li>
            ))}
          </ul>

          {/* The tier wall is gone: the packet PDF is the canonical tier
              list, and the page ends on one clear ask. */}
          <ClosingCta
            lines={["Help build our next robot.", "Sponsor the Warhawks."]}
            primary={{
              label: "Contact Us",
              href: `mailto:${sponsorship.contactEmail}?cc=${team.email}&subject=${encodeURIComponent(
                `Sponsorship enquiry - FRC Team ${team.number}`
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
