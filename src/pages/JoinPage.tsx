import { PageHeader } from "@/components/site/PageHeader"
import { Hawk } from "@/components/site/Hawk"
import { Seo } from "@/components/site/Seo"

/** /join - applications are closed for the season. Just the notice and the hawk. */
export function JoinPage() {
  return (
    <>
      <Seo page="join" />
      <section className="border-b">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 sm:py-24 lg:min-h-[70vh] lg:grid-cols-[minmax(0,1fr)_auto]">
          <PageHeader
            compact
            title="Applications are closed."
            lead="Thanks to everyone who applied. Check back next season."
          />
          <div className="justify-self-center">
            <Hawk className="w-64 sm:w-80 lg:w-[22rem]" />
          </div>
        </div>
      </section>
    </>
  )
}
