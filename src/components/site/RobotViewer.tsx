import { useEffect, useRef, useState, type PointerEvent } from "react"
import { Box, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { team, currentSeason } from "@/data/site"
import { AppLink } from "./AppLink"
import { parts, views, type View } from "./views"
import type { mountStage } from "./stage/scene"

const keys = new Map<string, [number, number]>([
  ["ArrowLeft", [-0.18, 0]],
  ["ArrowRight", [0.18, 0]],
  ["ArrowUp", [0, 0.14]],
  ["ArrowDown", [0, -0.14]],
])

function useStage() {
  const mount = useRef<HTMLDivElement>(null)
  const notes = useRef<SVGSVGElement>(null)
  const stage = useRef<ReturnType<typeof mountStage> | null>(null)
  const requested = useRef<View>("Iso")
  const [view, setView] = useState<View | "Custom">("Iso")
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const el = mount.current,
      svg = notes.current
    if (!el || !svg || typeof IntersectionObserver === "undefined") return
    let gone = false
    function fallback() {
      stage.current?.dispose()
      stage.current = null
      setReady(false)
      setView(requested.current)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.15) return
        observer.disconnect()
        import("./stage/scene")
          .then(({ mountStage }) => {
            if (gone) return
            stage.current = mountStage(el, svg, requested.current, fallback)
            setReady(true)
          })
          .catch(() => {
            if (!gone) fallback()
          })
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => {
      gone = true
      observer.disconnect()
      stage.current?.dispose()
      stage.current = null
    }
  }, [])
  function select(next: View) {
    requested.current = next
    setView(next)
    stage.current?.select(next)
  }
  function turn(dx: number, dy: number) {
    if (!stage.current) return
    setView("Custom")
    stage.current.turn(dx, dy)
  }
  const preset = view === "Custom" ? "iso" : view.toLowerCase()
  return {
    mount,
    notes,
    ready,
    view,
    turn,
    select,
    imageSrc: `/robot/view-${preset}.jpg` as const,
    imageAlt: `Our ${currentSeason} robot, ${preset === "iso" ? "isometric" : preset} view`,
  }
}

function Plot({ viewer }: { viewer: ReturnType<typeof useStage> }) {
  const { mount, notes, ready, imageSrc, imageAlt, turn } = viewer
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)
  function move(e: PointerEvent<HTMLDivElement>) {
    const last = drag.current
    if (last?.id !== e.pointerId) return
    const dx = e.clientX - last.x,
      dy = e.clientY - last.y
    if (e.pointerType === "touch" && Math.abs(dx) < Math.abs(dy)) return
    if (!dx && !dy) return
    turn(-dx * 0.012, e.pointerType === "touch" ? 0 : dy * 0.012)
    last.x = e.clientX
    last.y = e.clientY
  }
  return (
    <div className="plot">
      {!ready && (
        <img
          src={imageSrc}
          alt={imageAlt}
          width={1620}
          height={796}
          loading="lazy"
          decoding="async"
        />
      )}
      <div
        className="stage"
        ref={mount}
        data-lit={ready || undefined}
        tabIndex={ready ? 0 : undefined}
        role="group"
        aria-hidden={!ready}
        aria-label="3D robot. Drag or use the arrow keys to turn it."
        onKeyDown={(e) => {
          const step = keys.get(e.key)
          if (step) {
            e.preventDefault()
            turn(...step)
          }
        }}
        onPointerDown={(e) => {
          if (!ready || !e.isPrimary || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
        }}
        onPointerMove={move}
        onLostPointerCapture={() => {
          drag.current = null
        }}
      />
      <svg
        ref={notes}
        className="notes"
        role="img"
        aria-label={`Subsystems: ${parts.join(", ")}`}
      >
        {parts.map((part) => (
          <g key={part} data-label={part}>
            <path />
            <circle r="4" />
            <text>{part}</text>
          </g>
        ))}
      </svg>
      <Plus className="absolute top-0 left-0 sm:top-2 sm:left-2" aria-hidden />
      <Plus
        className="absolute right-0 bottom-0 sm:right-2 sm:bottom-2"
        aria-hidden
      />
    </div>
  )
}

export function RobotViewer() {
  const viewer = useStage()
  const { view, select, imageSrc, ready } = viewer
  return (
    <section
      id="robot"
      className="program-width program-pad"
      aria-labelledby="robot-heading"
    >
      <div className="drawing">
        <header>
          <h2 id="robot-heading">
            <Box aria-hidden />
            Our {currentSeason} robot
          </h2>
          <div className="views" role="group" aria-label="Robot CAD view">
            {views.map((name) => (
              <Button
                key={name}
                variant="view"
                size="view"
                aria-pressed={view === name}
                onClick={() => select(name)}
              >
                {name}
              </Button>
            ))}
          </div>
        </header>
        <Plot viewer={viewer} />
        <div className="title-block">
          <svg
            aria-hidden
            viewBox="0 0 74 38"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 3l31 7v18L3 35z" />
            <circle cx="56" cy="19" r="15" />
            <circle cx="56" cy="19" r="9" />
            <path
              d="M0 19h74M56 0v38"
              strokeWidth="1"
              strokeDasharray="7 2 2 2"
            />
          </svg>
          <div className="flex-1">
            FRC {team.number}
            <b>Robot assembly</b>
          </div>
          <div aria-live="polite">
            View:<b>{view}</b>
          </div>
          <div>
            Scale:<b>Not to scale</b>
          </div>
          <AppLink href={imageSrc}>
            {view === "Custom" ? "Open isometric image" : "Open image"}
          </AppLink>
        </div>
      </div>
      <p className="mt-3 text-center text-muted-foreground">
        Modelled from our CAD.{ready && " Drag to turn it."}
      </p>
    </section>
  )
}
