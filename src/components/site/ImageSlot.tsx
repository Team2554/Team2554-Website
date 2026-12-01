import * as React from "react"

import { cn } from "@/lib/utils"

type ImageSlotProps = {
  /** Provide a URL to show a real image; omit for the hairline placeholder. */
  src?: string
  alt?: string
  /** e.g. "aspect-square", "aspect-video", "aspect-[3/4]". */
  aspect?: string
  /** Fixed-width mono monogram shown when there is no image. */
  label?: React.ReactNode
  rounded?: string
  className?: string
  /** Intrinsic pixel size of `src`, so the browser knows the ratio before load. */
  width?: number
  height?: number
  /**
   * "cover" fills the slot and crops — right for photos. "contain"
   * fits the whole mark inside with a little breathing room, which is
   * what a logo needs: a cropped wordmark is an unreadable logo.
   */
  fit?: "cover" | "contain"
}

/**
 * A framed image slot. Hairline border, no tint, no gradient.
 *
 * width/height are set explicitly so a lazy-loaded image cannot shift
 * layout as it arrives — the aspect class reserves the box, and the
 * intrinsic attributes stop the browser guessing before load.
 */
export function ImageSlot({
  src,
  alt = "",
  aspect = "aspect-video",
  label,
  rounded = "rounded-xl",
  className,
  width = 640,
  height = 640,
  fit = "cover",
}: ImageSlotProps) {
  return (
    <div
      className={cn(
        "bg-card relative flex items-center justify-center overflow-hidden border",
        aspect,
        rounded,
        className
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          width={width}
          height={height}
          className={cn(
            "absolute inset-0 h-full w-full",
            fit === "contain" ? "object-contain p-1.5" : "object-cover"
          )}
        />
      ) : label ? (
        <span className="mono accent-text text-2xl font-semibold opacity-80">{label}</span>
      ) : null}
    </div>
  )
}
