import { AppLink } from "@/components/site/AppLink"
import { ClosingCta } from "@/components/site/ClosingCta"
import { PageHeader } from "@/components/site/PageHeader"
import { Picture } from "@/components/site/Picture"
import { Seo } from "@/components/site/Seo"
import { awards, seasonsCompeted, team } from "@/data/site"
import { galleryPhoto } from "@/lib/images"

const subteams = [
  {
    name: "Mechanical",
    image: galleryPhoto("mechanical-work", 960, 540),
    lead: "The hands that build the robot.",
    body: "The Mechanical Team is in charge of creating a prototype and the physical construction of the robot. They train new members to safely use power tools and handle build equipment to create a practice field to use before competition. They also design components such as drive chains, the chassis, and shooters.",
    focus: ["Robot design", "Shop safety", "CAD", "Field building"],
  },
  {
    name: "Electrical",
    image: galleryPhoto("electrical-work", 960, 720),
    lead: "The nervous system connecting power to motion.",
    body: "The Electrical Team organizes and puts together the electrical board. The electrical board essentially connects the power and the programming to the motors and other parts of the robot so that it may perform all the desired functions!",
    focus: ["Board design", "Power systems", "Sensors", "Motor integration"],
  },
  {
    name: "Programming",
    image: galleryPhoto("programming-work-3", 960, 720),
    lead: "The code that makes it think.",
    body: "The Programming Team creates and runs a program in Java that allows students to control the robot. Programming code directs the robot to carry out a specific job within the limits of its hardware but also has to take into account the limits of human ability in order to program AI for competitions.",
    focus: ["Autonomous", "Vision systems", "Controls", "Data analysis"],
  },
  {
    name: "Operations",
    image: galleryPhoto("outreach", 960, 640),
    lead: "Everything around the robot.",
    body: "The Operations Team runs the rest: outreach events like Hack JPS and STEM Day, sponsorships and funding, social media, and the mentoring programs that bring new students into engineering.",
    focus: ["Outreach", "Funding", "PR & media", "Mentoring"],
  },
]

function Story() {
  return (
    <section className="field">
      <div className="program-width grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-16">
        <Picture
          {...team.photo}
          sizes="(min-width: 1367px) 583px, (min-width: 1024px) 43vw, 90vw"
          fetchPriority="high"
          alt="The Warhawks with their medals, robot, and lit-up 2554 sign at a competition"
          className="w-full border-b-4 border-gold"
        />
        <div className="space-y-5 lg:order-first">
          <h2>Our story</h2>
          <p className="text-xl font-bold">
            We're the Warhawks, Team {team.number}, the robotics team at{" "}
            {team.school} in {team.location}.
          </p>
          <p>
            Every January, FIRST announces a new game, and we get six weeks to
            build a robot that can play it. Students do all of it: the design,
            the machining, the wiring, the code. Six weeks later, a
            competition-ready robot rolls out of the lab.
          </p>
          <p>
            Most people join knowing nothing about robots. You pick a subteam,
            learn from the students who did it last year, and before long you're
            the one teaching.
          </p>
        </div>
      </div>
    </section>
  )
}

// The story supplies context for the big seasons. Use the record itself
// for seasons without a write-up, so gaps never imply a result.
const stories = new Map([
  [team.rookieYear, "We started as rookies at the New York City Regional."],
  [
    team.rookieYear + 1,
    "We returned to the New York City Regional and won a Website Award.",
  ],
  [
    2022,
    "VisualEyes won Altice USA's Excellence in Innovation Award, Optimum gave us their Inspiration Award, and Cheddar News ran a segment on the team.",
  ],
  [
    2025,
    "Our results on the field caught up too. We were District Event finalists and picked up a Quality Award the same season.",
  ],
  [
    2026,
    "We took home the Gracious Professionalism Award and reached the playoff quarterfinals at the Brunswick Eruption off-season event in October.",
  ],
])

const milestones = [...new Set(awards.map(({ year }) => year))].sort(
  (a, b) => a - b
)

function SeasonStory({ year }: { year: number }) {
  const story = stories.get(year)
  if (story) return <>{story}</>
  return (
    <div className="space-y-3">
      {awards
        .filter((award) => award.year === year)
        .map(({ name, person, event }) => (
          <p key={`${name}-${event}`}>
            {person && <strong>{person}: </strong>}
            {name.replaceAll(" \u2014 ", ", ")}, {event}
          </p>
        ))}
    </div>
  )
}

function History() {
  return (
    <section className="bg-card">
      <div className="program-width program-pad grid gap-8 lg:grid-cols-3">
        <div>
          <h2 className="program-heading">Our history</h2>
          <p className="mt-4 text-xl font-bold">
            We've been at this since {team.rookieYear}, {seasonsCompeted}{" "}
            straight seasons in the {team.district} district.
          </p>
          <p className="mt-4 text-lg">
            We've grown from a handful of students into four subteams and a long
            list of alumni.
          </p>
          <AppLink
            href="/awards"
            className="mt-4 inline-block py-3 font-bold text-team-text underline decoration-2 underline-offset-4"
          >
            Awards and recognition
          </AppLink>
        </div>
        <div className="text-lg lg:col-span-2">
          <dl className="border-t-4 border-gold">
            {milestones.map((year) => (
              <div
                key={year}
                className="grid grid-cols-[auto_1fr] gap-6 border-b py-4"
              >
                <dt className="text-xl font-extrabold text-team-text tabular-nums">
                  {year}
                </dt>
                <dd>
                  <SeasonStory year={year} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6">
            The next chapter is already underway. FIRST reveals a new game in
            January, a new class of students is learning the tools, and the goal
            is what it has always been: build a better robot than last year, and
            leave the team stronger than we found it.
          </p>
        </div>
      </div>
    </section>
  )
}

function Subteam({
  name,
  image,
  lead,
  body,
  focus,
}: (typeof subteams)[number]) {
  return (
    <section
      id={name.toLowerCase()}
      className="grid scroll-mt-16 items-center gap-6 border-b py-10 lg:grid-cols-2 lg:gap-16"
    >
      <Picture
        {...image}
        sizes="(min-width: 1367px) 583px, (min-width: 1024px) 43vw, 90vw"
        alt={`The ${name} subteam at work`}
        loading="lazy"
        decoding="async"
        className="aspect-[3/2] w-full border-b-4 border-gold object-cover"
      />
      <div>
        <h2 className="program-heading text-section sm:text-section-lg">
          {name}
        </h2>
        <p className="mt-4 text-xl font-bold">{lead}</p>
        <p className="mt-3 text-lg">{body}</p>
        <ul className="mt-6 grid grid-cols-2 gap-x-4 font-bold text-team-text">
          {focus.map((item) => (
            <li key={item} className="border-t py-2">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function AboutPage() {
  return (
    <>
      <Seo page="about" />
      <div className="program-width py-8">
        <PageHeader compact title="About the Warhawks" />
      </div>
      <Story />
      <History />
      <div className="program-width">
        {subteams.map((subteam) => (
          <Subteam key={subteam.name} {...subteam} />
        ))}
        <ClosingCta
          lines={["Want to work on the robot?", "Check back next season."]}
          primary={{ label: "Join the Team", href: "/join" }}
          secondary={{ label: "Meet the Team", href: "/team" }}
        />
      </div>
    </>
  )
}
