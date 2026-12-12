import { AppLink } from "@/components/site/AppLink"
import { Awards } from "@/components/site/Awards"
import { Hero } from "@/components/site/Hero"
import { Presidents } from "@/components/site/Presidents"
import { RobotViewer } from "@/components/site/RobotViewer"
import { Seo } from "@/components/site/Seo"
import { SponsorStrip } from "@/components/site/SponsorStrip"
import { sponsors } from "@/data/site"

function Sponsors() {
  return (
    <section className="program-pad program-width text-center">
      <h2 className="program-heading">Our sponsors</h2>
      <SponsorStrip className="my-9" />
      <ul className="mb-5 flex flex-wrap justify-center gap-x-8 gap-y-2 font-bold">
        {sponsors.map((s) => !s.logo && <li key={s.name}>{s.name}</li>)}
      </ul>
      <AppLink
        className="font-bold text-team-text underline decoration-2 underline-offset-4"
        href="/sponsors"
      >
        Meet our sponsors
      </AppLink>
    </section>
  )
}

function Tickets() {
  return (
    <section className="field tickets program-pad" aria-label="Get involved">
      <div className="program-width">
        <article>
          <h2>Join the Warhawks</h2>
          <p>
            <strong>Applications are closed.</strong> Check back next season to
            join the team.
          </p>
          <AppLink href="/join">Joining the team</AppLink>
        </article>
        <article>
          <h2>Sponsor our team</h2>
          <p>
            Help us build our next robot. We welcome funding, materials,
            machining and advice.
          </p>
          <AppLink href="/sponsors">How to sponsor us</AppLink>
        </article>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <Seo page="home" />
      <Hero />
      <Awards />
      <RobotViewer />
      <Presidents />
      <Sponsors />
      <Tickets />
    </>
  )
}
