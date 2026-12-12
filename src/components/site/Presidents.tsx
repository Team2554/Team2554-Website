import { board, currentSeason } from "@/data/site"
import { AppLink } from "./AppLink"
import { ImageSlot } from "./ImageSlot"

const presidents = board.flatMap((group) =>
  group.members.filter((m) => m.role.endsWith(" President"))
)

export function Presidents() {
  if (!presidents.length) return null
  return (
    <section className="field program-pad" id="team">
      <div className="lineup program-width">
        <div>
          <h2>Team presidents</h2>
          <p>
            {currentSeason}–{currentSeason + 1} executive board
          </p>
          <AppLink href="/team">Meet the full board</AppLink>
        </div>
        {presidents.map(({ name, role, image }) => (
          <figure key={name}>
            {image ? (
              <ImageSlot
                {...image}
                sizes="(max-width: 740px) 28vw, 23vw"
                alt=""
                aspect="portrait"
              />
            ) : (
              <div className="portrait grid place-items-center bg-card text-team-text">
                {name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
            )}
            <figcaption>
              <h3>{name}</h3>
              {role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
