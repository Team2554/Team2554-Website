import { ArrowUpRight } from "lucide-react"
import { AppLink } from "@/components/site/AppLink"
import { Hawk } from "@/components/site/Hawk"
import { PageHeader } from "@/components/site/PageHeader"
import { Seo } from "@/components/site/Seo"
import { Button } from "@/components/ui/button"
import { team } from "@/data/site"

export function JoinPage() {
  return (
    <>
      <Seo page="join" />
      <section className="program-width program-pad">
        <div className="grid items-end gap-4 border-b-4 border-gold sm:grid-cols-2">
          <div className="self-center sm:py-8">
            <PageHeader compact title="Join the Warhawks" />
            <p className="mt-6 font-display text-section leading-tight">
              Applications are closed.
            </p>
            <p className="mt-2 text-lg text-muted-foreground">
              Check back next season to apply. You can learn to wire motors,
              write code, or organize events like Hack JPS.
            </p>
            <Button
              className="mt-4"
              size="lg"
              nativeButton={false}
              render={<AppLink href="/about#subteams" />}
            >
              Explore the subteams
            </Button>
            <p className="mt-6 font-bold">Questions about joining?</p>
            <Button
              className="mt-2"
              variant="secondary"
              nativeButton={false}
              render={<AppLink href={`mailto:${team.email}`} />}
            >
              {team.email} <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
          <Hawk className="mx-auto w-64 sm:w-full sm:max-w-xs" />
        </div>
      </section>
    </>
  )
}
