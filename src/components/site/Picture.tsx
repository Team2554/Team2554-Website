import { useState } from "react"
import type { PictureData } from "@/lib/images"

type PictureProps = PictureData &
  Omit<React.ComponentProps<"img">, keyof PictureData> & {
    alt: string
    /** Slot width for the srcsets; omit when each file is used at one size. */
    sizes?: string
  }

/** AVIF where supported, the JPEG/PNG everywhere else. The one <picture> in the site. */
export function Picture({ avif, sizes, width, height, ...img }: PictureProps) {
  // Browsers skip unsupported formats, but do not retry a failed AVIF request.
  const [failed, setFailed] = useState<string>()
  return (
    <picture>
      {failed !== avif && (
        <source type="image/avif" srcSet={avif} sizes={sizes} />
      )}
      <img
        {...img}
        width={width}
        height={height}
        sizes={sizes}
        onError={failed === avif ? img.onError : () => setFailed(avif)}
      />
    </picture>
  )
}
