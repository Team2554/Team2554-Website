import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * The box the hero's robot drawing lives in. three.js is fetched only
 * after the page is interactive, so it costs the first paint nothing
 * and never runs during the prerender. If WebGL is unavailable the
 * stage removes itself and the hero is just the wordmark and buttons.
 */
export function RobotStage({ className }: { className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [failed, setFailed] = React.useState(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    let dispose: (() => void) | undefined
    let cancelled = false
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const load = () =>
      import("./robot/scene")
        .then(({ mountRobot }) => {
          if (!cancelled) dispose = mountRobot(el, { reducedMotion })
        })
        .catch(() => setFailed(true))

    // Wait for an idle moment so the download does not compete with
    // the fonts and the wordmark.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(load, { timeout: 1200 })
      : window.setTimeout(load, 200)

    return () => {
      cancelled = true
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
      dispose?.()
    }
  }, [])

  if (failed) return null

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Line drawing of the team's 2025 robot. Drag, or use the left and right arrow keys, to turn it."
      tabIndex={0}
      className={cn(
        "focus-visible:ring-ring/50 rounded-xl outline-none focus-visible:ring-3",
        className
      )}
    />
  )
}
