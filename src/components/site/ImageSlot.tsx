import { cn } from "@/lib/utils"

type ImageSlotProps = {
  src: string
  alt: string
  /** The file's own pixel size: reserves space and stops layout shift. */
  width: number
  height: number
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
  src,
  alt,
  width,
  height,
  aspect = "aspect-video",
  className,
}: ImageSlotProps) {
  return (
    <div
      className={cn(
        "img-outline relative overflow-hidden rounded-xl bg-card",
        aspect,
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  )
}
