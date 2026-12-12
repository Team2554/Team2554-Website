import { useState } from "react"
import { Camera, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { galleryImages } from "@/data/gallery"
import { team } from "@/data/site"
import { heroSizes } from "@/lib/seo"
import { AppLink } from "./AppLink"
import { Jersey } from "./Jersey"
import { Picture } from "./Picture"

const photos = [
  {
    image: team.photo,
    description: "The Warhawks together with their medals",
    label: "",
  },
  ...[7, 1, 9, 5, 4].flatMap((id) =>
    galleryImages
      .filter((image) => image.id === id)
      .map((image) => ({
        image,
        description: image.caption,
        label: `${image.alt}, ${image.date}`,
      }))
  ),
]

function TeamPhotos() {
  const [index, setIndex] = useState(0)
  const { image, description, label } = photos[index]
  const step = (by: number) =>
    setIndex((i) => (i + by + photos.length) % photos.length)
  return (
    <figure className="team-photos" aria-label="Team gallery">
      <div className="photo-frame">
        <Picture
          src={image.src}
          srcSet={image.srcSet}
          avif={image.avif}
          width={image.width}
          height={image.height}
          alt={description}
          sizes={heroSizes}
          fetchPriority="high"
        />
      </div>
      <figcaption>
        <span
          aria-live="polite"
          aria-atomic="true"
          className="flex items-center gap-2 px-3"
        >
          {label && <span>{label}</span>}
          <Camera aria-hidden className="hidden size-5 lg:block" />
          <span className="shrink-0 tabular-nums">
            {index + 1} / {photos.length}
          </span>
        </span>
        <Button
          size="icon"
          variant="photo"
          aria-label="Previous photo"
          onClick={() => step(-1)}
        >
          <ChevronLeft />
        </Button>
        <Button
          size="icon"
          variant="photo"
          aria-label="Next photo"
          onClick={() => step(1)}
        >
          <ChevronRight />
        </Button>
      </figcaption>
    </figure>
  )
}

export function Hero() {
  return (
    <section id="top" className="jersey field">
      <svg width="0" height="0" aria-hidden className="absolute">
        <defs>
          <filter id="newsprint" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues=".025 .15 .46 .79 1" />
              <feFuncG type="table" tableValues=".078 .23 .52 .83 1" />
              <feFuncB type="table" tableValues=".056 .19 .485 .80 .98" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <div className="jersey-copy" id="about">
        <Jersey />
        <p>
          We’re the FIRST Robotics Competition team at {team.school} in{" "}
          {team.location}.
        </p>
        <div className="actions">
          <Button
            size="lg"
            variant="gold"
            nativeButton={false}
            render={<AppLink href="/team" />}
          >
            Meet the team
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<AppLink href="/#robot" />}
          >
            See the robot
          </Button>
        </div>
      </div>
      <TeamPhotos />
    </section>
  )
}
