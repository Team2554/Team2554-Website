import { useState } from "react"
import { Dialog } from "@base-ui/react/dialog"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { GalleryImage } from "@/data/gallery"
import { Picture } from "./Picture"

type LightboxProps = {
  photos: GalleryImage[]
  start: number
  trigger: HTMLElement
  onClose: () => void
}

export function GalleryLightbox({
  photos,
  start,
  trigger,
  onClose,
}: LightboxProps) {
  const [index, setIndex] = useState(start)
  const { alt, caption, date, src, srcSet, avif, width, height } = photos[index]
  const step = (by: number) =>
    setIndex((i) => (i + by + photos.length) % photos.length)
  return (
    <Dialog.Root
      defaultOpen
      onOpenChangeComplete={(open) => {
        if (!open) onClose()
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-scrim/60" />
        <Dialog.Popup
          className="fixed inset-0 z-50 m-auto flex h-fit max-h-[95dvh] w-[94vw] max-w-[960px] flex-col overflow-y-auto bg-background"
          finalFocus={() => trigger}
          onKeyDown={(event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
            event.preventDefault()
            step(event.key === "ArrowRight" ? 1 : -1)
          }}
        >
          <div className="flex items-center justify-between gap-3 bg-team px-4 py-2">
            <Dialog.Title className="eyebrow text-team-foreground">
              {alt}
            </Dialog.Title>
            <Dialog.Close
              render={
                <Button
                  variant="photo"
                  size="icon"
                  className="shrink-0 focus-visible:outline-gold"
                  aria-label="Close photo"
                />
              }
            >
              <X />
            </Dialog.Close>
          </div>
          <Picture
            key={src}
            src={src}
            srcSet={srcSet}
            avif={avif}
            width={width}
            height={height}
            sizes="(min-width: 1024px) 960px, 94vw"
            alt={alt}
            className="aspect-[4/3] max-h-[min(65dvh,95dvh-13rem)] w-full bg-scrim object-contain"
          />
          <div className="grid items-center gap-3 border-t-4 border-gold p-4 sm:grid-cols-[1fr_auto]">
            <div aria-live="polite" aria-atomic="true">
              <Dialog.Description className="font-bold">
                {caption}
              </Dialog.Description>
              <p className="text-muted-foreground">{date}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex-1 font-bold tabular-nums">
                {index + 1} / {photos.length}
              </span>
              {photos.length > 1 && (
                <>
                  <Button
                    size="icon"
                    aria-label="Previous photo"
                    onClick={() => step(-1)}
                  >
                    <ChevronLeft />
                  </Button>
                  <Button
                    size="icon"
                    aria-label="Next photo"
                    onClick={() => step(1)}
                  >
                    <ChevronRight />
                  </Button>
                </>
              )}
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
