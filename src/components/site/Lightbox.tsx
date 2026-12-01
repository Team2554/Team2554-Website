import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

import type { GalleryImage } from "@/data/gallery"

const controlClass =
  "text-foreground/80 hover:text-foreground hover:bg-foreground/10 focus-visible:ring-ring/60 grid size-11 place-items-center rounded-full outline-none transition-colors focus-visible:ring-3"

/**
 * Full-screen photo viewer for the gallery. `index` points into
 * `images` (the list as currently filtered) or is null when closed.
 * Arrow keys and sideways swipes step through; Escape closes.
 */
export function Lightbox({
  images,
  index,
  onIndexChange,
}: {
  images: GalleryImage[]
  index: number | null
  onIndexChange: (index: number | null) => void
}) {
  const swipeStart = React.useRef<number | null>(null)
  const image = index === null ? null : images[index]
  const many = images.length > 1

  const step = (by: number) => {
    if (index === null || !many) return
    onIndexChange((index + by + images.length) % images.length)
  }

  return (
    <Dialog.Root open={image != null} onOpenChange={(open) => !open && onIndexChange(null)}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/95 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          className="fixed inset-0 z-50 flex flex-col outline-none transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") step(-1)
            if (e.key === "ArrowRight") step(1)
          }}
        >
          {image ? (
            <>
              <div className="flex items-center justify-between px-3 pt-3 sm:px-5 sm:pt-4">
                <p className="text-muted-foreground px-2 text-sm tabular-nums">
                  {index! + 1} of {images.length}
                </p>
                <Dialog.Close aria-label="Close photo" className={controlClass}>
                  <X className="size-5" />
                </Dialog.Close>
              </div>

              <div className="flex min-h-0 flex-1 items-center gap-1 px-1 sm:gap-3 sm:px-4">
                {many ? (
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => step(-1)}
                    className={controlClass + " shrink-0"}
                  >
                    <ChevronLeft className="size-6" />
                  </button>
                ) : null}
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  draggable={false}
                  // Vertical moves stay with the page; a sideways swipe
                  // of 48px or more steps to the neighbouring photo.
                  style={{ touchAction: "pan-y" }}
                  onPointerDown={(e) => (swipeStart.current = e.clientX)}
                  onPointerUp={(e) => {
                    const from = swipeStart.current
                    swipeStart.current = null
                    if (from === null) return
                    const dx = e.clientX - from
                    if (Math.abs(dx) >= 48) step(dx < 0 ? 1 : -1)
                  }}
                  className="mx-auto max-h-full min-w-0 flex-1 rounded-lg object-contain select-none"
                />
                {many ? (
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => step(1)}
                    className={controlClass + " shrink-0"}
                  >
                    <ChevronRight className="size-6" />
                  </button>
                ) : null}
              </div>

              <div className="mx-auto w-full max-w-3xl px-6 pt-4 pb-6 text-center">
                <Dialog.Title className="font-semibold tracking-tight">{image.alt}</Dialog.Title>
                <Dialog.Description className="text-muted-foreground mt-1 text-sm text-pretty">
                  {image.caption}
                  <span className="text-muted-foreground/70 block pt-1 text-xs">{image.date}</span>
                </Dialog.Description>
              </div>
            </>
          ) : null}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
