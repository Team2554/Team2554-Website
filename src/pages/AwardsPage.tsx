import { AwardRow } from "@/components/site/AwardRow"
import { Reveal } from "@/components/site/Reveal"
import { awards } from "@/data/site"
import { Seo } from "@/components/site/Seo"
import { PageHeader } from "@/components/site/PageHeader"

/** /awards — the complete recognition history, kept separate from the
 * home page so the recent-awards preview can stay concise. */
export function AwardsPage() {
  return (
    <>
      <Seo page="awards" />
      <PageHeader title="Recognition, over time." />

      <section className="border-b">
        <div className="mx-auto w-full max-w-6xl px-6 pt-8 pb-12 sm:pt-10 sm:pb-16">
          <Reveal>
            <ol className="border-t">
              {awards.map((award) => (
                <AwardRow
                  key={`${award.year}-${award.name}-${award.event}`}
                  award={award}
                />
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </>
  )
}
