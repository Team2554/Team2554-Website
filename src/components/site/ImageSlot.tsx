import { Picture } from "@/components/site/Picture"
import type { PictureData } from "@/lib/images"
import { cn } from "@/lib/utils"

type ImageSlotProps = PictureData & {
  alt: string
  /** Slot width for the srcsets, e.g. "(min-width: 1152px) 1104px, 100vw". */
  sizes: string
  /** e.g. "aspect-square", "aspect-video", "aspect-[3/4]". */
  aspect?: string
  className?: string
}

/**
 * A framed photo: hairline outline, no tint, no gradient. The aspect
 * class sets the box; the image fills it and crops. Lazy by default:
 * every use sits below the fold.
 */
export function ImageSlot({
  alt,
  aspect = "aspect-video",
  className,
  ...picture
}: ImageSlotProps) {
  return (
    <div
      className={cn(
        "img-outline relative overflow-hidden rounded-xl bg-card",
        aspect,
        className
      )}
    >
      <Picture
        {...picture}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  )
}
