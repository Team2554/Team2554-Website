import * as React from "react"

import { awards, board, seasonsCompeted, sponsors, team } from "@/data/site"

/** Olivia holds two roles, so count people, not seats. */
const boardSize = new Set(board.flatMap((g) => g.members.map((m) => m.name))).size

const stats = [
  { value: seasonsCompeted, label: `seasons competed since ${team.rookieYear}` },
  { value: awards.length, label: "awards and honors" },
  { value: sponsors.length, label: "sponsors behind the team" },
  { value: boardSize, label: "students on this year's board" },
]

/**
 * A number that counts up once when it scrolls into view. The real
 * value is in the prerendered HTML; the count only runs in the browser,
 * and not at all under prefers-reduced-motion.
 */
function CountUp({ value }: { value: number }) {
  const ref = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const el = ref.current
    if (
      !el ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      // Already on screen at load: leave it alone rather than blink to 0.
      el.getBoundingClientRect().top < window.innerHeight
    )
      return

    let raf = 0
    el.textContent = "0"
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min((now - start) / 900, 1)
          el.textContent = String(Math.round(value * (1 - Math.pow(1 - t, 3))))
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 }
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      el.textContent = String(value)
    }
  }, [value])

  return <span ref={ref}>{value}</span>
}

/** The team in four numbers, each derived from data/site.ts. */
export function Stats() {
  return (
    <section aria-label="The team in numbers" className="border-b">
      <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 px-6 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={
              // Hairlines between cells only: none on the outer edges,
              // and the 2x2 phone grid gets its own middle rule.
              "flex flex-col gap-2 py-10 sm:py-14 " +
              (i % 2 === 1 ? "border-l pl-6 " : "pr-6 ") +
              (i >= 2 ? "border-t lg:border-t-0 " : "") +
              (i === 2 ? "lg:border-l lg:pl-6" : "")
            }
          >
            {/* dt comes first in the markup, the numeral first on screen. */}
            <dt className="text-muted-foreground order-2 text-sm text-pretty">{s.label}</dt>
            <dd className="tabular-nums text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-semibold tracking-tight">
              <CountUp value={s.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
