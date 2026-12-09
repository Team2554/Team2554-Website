import * as React from "react"

type RevealProps = React.ComponentProps<"div"> & { delay?: number }

/** Content is revealed no matter what after this long. */
const FAILSAFE_MS = 1200

/**
 * Subtle one-time fade-up when scrolled into view.
 *
 * Only content that is below the fold when the page loads is hidden,
 * and only once JS runs. Prerendered content already on screen stays
 * put instead of blinking out and fading back in on hydration. A
 * failsafe timer reveals regardless after FAILSAFE_MS, so a viewport
 * that never scrolls (screenshot, print, headless crawler) still ends
 * up with visible content.
 *
 * Classes are toggled on the DOM directly: no re-render per section.
 */
export function Reveal({
  delay = 0,
  className,
  style,
  children,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const el = ref.current
    if (
      !el ||
      typeof IntersectionObserver === "undefined" ||
      el.getBoundingClientRect().top < window.innerHeight
    )
      return

    el.classList.add("reveal-hidden")
    const show = () => {
      el.style.transitionDelay = `${delay}ms`
      el.classList.add("reveal-in")
      obs.disconnect()
      window.clearTimeout(failsafe)
    }
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && show(),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    )
    obs.observe(el)
    const failsafe = window.setTimeout(show, FAILSAFE_MS)

    return () => {
      window.clearTimeout(failsafe)
      obs.disconnect()
    }
  }, [delay])

  return (
    <div ref={ref} className={className} style={style} {...props}>
      {children}
    </div>
  )
}
