// The hero's line drawing of the robot. Loaded with import() from
// RobotStage only: nothing here may be imported at module top level
// elsewhere, or three.js lands in the main bundle and the prerender.
//
// The model is an estimate built from photos of the 2025 robot, in
// inches, y up, front toward +z. To use real CAD instead, replace
// buildRobot() with a GLTFLoader for a file in public/ and keep the
// rest (see DESIGN.md, "The hero robot").

import {
  BoxGeometry,
  CylinderGeometry,
  EdgesGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
} from "three"
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js"
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js"
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js"

// three.js cannot parse the oklch tokens in index.css, so these are
// their sRGB equivalents. Keep them in step with the tokens.
const BACKGROUND = 0x0a0a0a // --background
const STRUCTURE = 0x989898 // --muted-foreground
const MOVING = 0x4ade80 // --c-season

/** How far the elevator's two stages travel when fully raised. */
const STAGE_TRAVEL = 22
const CARRIAGE_TRAVEL = 20

type Part = {
  group: Group
  lines: LineMaterial[]
  /** Order in the load-in sequence. */
  step: number
}

type Tone = "structure" | "moving"

/** Collects boxes and cylinders into one subsystem with its own
 *  materials, so each subsystem can fade in on its own. */
function makePart(step: number) {
  const group = new Group()
  const fill = new MeshBasicMaterial({
    color: BACKGROUND,
    // Push faces back a hair so their own edges are not z-fought away.
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  })
  const line = (color: number) =>
    new LineMaterial({ color, linewidth: 1.15, transparent: true, opacity: 0 })
  const materials = { structure: line(STRUCTURE), moving: line(MOVING) }

  const add = (
    geometry: BufferGeometry,
    position: [number, number, number],
    tone: Tone,
    rotation?: [number, number, number]
  ) => {
    const mesh = new Mesh(geometry, fill)
    const edges = new EdgesGeometry(geometry, 30)
    const outline = new LineSegments2(
      new LineSegmentsGeometry().setPositions(
        edges.getAttribute("position").array as Float32Array
      ),
      materials[tone]
    )
    edges.dispose()
    const node = new Group()
    node.add(mesh, outline)
    node.position.set(...position)
    if (rotation) node.rotation.set(...rotation)
    group.add(node)
    return node
  }

  return {
    part: { group, lines: [materials.structure, materials.moving], step } as Part,
    fill,
    box: (
      size: [number, number, number],
      position: [number, number, number],
      tone: Tone = "structure",
      rotation?: [number, number, number]
    ) => add(new BoxGeometry(...size), position, tone, rotation),
    /** A cylinder lying along x: wheels and rollers. */
    roller: (
      radius: number,
      length: number,
      position: [number, number, number],
      tone: Tone = "moving"
    ) =>
      add(new CylinderGeometry(radius, radius, length, 24), position, tone, [
        0,
        0,
        Math.PI / 2,
      ]),
  }
}

function buildRobot() {
  const robot = new Group()
  const parts: Part[] = []
  const fills: MeshBasicMaterial[] = []
  const start = (step: number) => {
    const p = makePart(step)
    parts.push(p.part)
    fills.push(p.fill)
    return p
  }

  // Drivetrain: a 28in square tube frame, belly pan, a wheel module in
  // each corner, and the electronics that sit on the pan.
  const drive = start(0)
  drive.box([28, 2, 2], [0, 3, 13])
  drive.box([28, 2, 2], [0, 3, -13])
  drive.box([2, 2, 24], [13, 3, 0])
  drive.box([2, 2, 24], [-13, 3, 0])
  drive.box([24, 2, 2], [0, 3, 1])
  drive.box([24, 0.25, 24], [0, 1.9, 0])
  for (const x of [-10.5, 10.5]) {
    for (const z of [-10.5, 10.5]) {
      drive.box([4.5, 4, 4.5], [x, 5.5, z])
      drive.roller(2, 1.5, [x, 2, z])
    }
  }
  drive.box([7, 3.2, 3], [-4.5, 3.7, -7.5])
  drive.box([3, 1.2, 5], [6, 2.7, -7])
  robot.add(drive.part.group)

  // Bumpers wrap the frame.
  const bumpers = start(1)
  bumpers.box([34.5, 5, 3.25], [0, 5, 15.6])
  bumpers.box([34.5, 5, 3.25], [0, 5, -15.6])
  bumpers.box([3.25, 5, 28], [15.6, 5, 0])
  bumpers.box([3.25, 5, 28], [-15.6, 5, 0])
  robot.add(bumpers.part.group)

  // Elevator, fixed stage: two uprights, braces, and the rear ramp
  // that feeds the scorer.
  const outer = start(2)
  outer.box([1, 40, 2], [9, 24, 1])
  outer.box([1, 40, 2], [-9, 24, 1])
  outer.box([19, 1, 2], [0, 44.5, 1])
  outer.box([17, 1, 1], [0, 16, 0.5])
  outer.box([1, 15, 1], [9, 11.5, -10])
  outer.box([1, 15, 1], [-9, 11.5, -10])
  outer.box([9.5, 0.25, 13], [4.6, 19, -5], "structure", [0.35, 0, 0.3])
  outer.box([9.5, 0.25, 13], [-4.6, 19, -5], "structure", [0.35, 0, -0.3])
  robot.add(outer.part.group)

  // Elevator, moving stage. Rides up the fixed stage.
  const inner = start(3)
  inner.box([1, 37, 1.5], [7.5, 24.5, 1.5], "moving")
  inner.box([1, 37, 1.5], [-7.5, 24.5, 1.5], "moving")
  inner.box([16, 1, 1.5], [0, 43.5, 1.5], "moving")
  inner.box([16, 1, 1.5], [0, 6.5, 1.5], "moving")
  robot.add(inner.part.group)

  // Carriage and scorer: a tilted chute with a pair of rollers. Rides
  // up the moving stage, so it is a child of it.
  const carriage = start(4)
  carriage.box([13, 8, 0.5], [0, 13, 3])
  // The chute is modelled flat and tilted as one piece, so its floor,
  // walls and rollers stay square to each other.
  const chute = new Group()
  chute.position.set(0, 12, 3.5)
  chute.rotation.x = 0.55
  chute.add(
    carriage.box([9.6, 0.25, 13], [0, 0, 6.5]),
    carriage.box([0.4, 4.5, 13], [5, 2.25, 6.5]),
    carriage.box([0.4, 4.5, 13], [-5, 2.25, 6.5]),
    carriage.roller(1.4, 9.2, [0, 3.4, 2.5]),
    carriage.roller(1.4, 9.2, [0, 3.4, 10.5])
  )
  carriage.part.group.add(chute)
  inner.part.group.add(carriage.part.group)

  // A square on the floor to stand it on, the way a drawing has a datum.
  const floor = start(0)
  floor.box([46, 0.01, 46], [0, 0, 0])
  robot.add(floor.part.group)

  return { robot, parts, fills, inner: inner.part.group, carriage: carriage.part.group }
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))

/**
 * Draws the robot into `container` and returns a function that tears
 * it down. Throws if the browser cannot give us a WebGL context, so
 * the caller can drop the stage and leave the hero as it was.
 */
export function mountRobot(container: HTMLElement, options: { reducedMotion: boolean }) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(BACKGROUND, 0)
  const canvas = renderer.domElement
  canvas.style.display = "block"
  // Vertical swipes scroll the page; only sideways drags turn the robot.
  canvas.style.touchAction = "pan-y"
  canvas.style.cursor = "grab"
  container.appendChild(canvas)

  const scene = new Scene()
  const camera = new PerspectiveCamera(30, 1, 10, 800)
  const { robot, parts, fills, inner, carriage } = buildRobot()
  scene.add(robot)

  // State. `lift` is the elevator height the page scroll asks for;
  // `shown` eases toward it so the stage never snaps.
  let angle = -0.62
  let spin = options.reducedMotion ? 0 : 0.12
  let lift = 0
  let shown = 0
  let visible = true
  let frame = 0
  let last = 0
  const born = performance.now()

  const size = () => {
    const { clientWidth: w, clientHeight: h } = container
    if (!w || !h) return
    renderer.setSize(w, h, false)
    canvas.style.width = "100%"
    canvas.style.height = "100%"
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    for (const p of parts) for (const m of p.lines) m.resolution.set(w, h)
  }

  const draw = (now: number) => {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
    last = now

    // Load-in: each subsystem settles into place in build order.
    let settling = false
    for (const p of parts) {
      const t = options.reducedMotion ? 1 : clamp01((now - born - p.step * 170) / 800)
      if (t < 1) settling = true
      const k = easeOut(t)
      for (const m of p.lines) m.opacity = k
      p.group.visible = t > 0
      p.group.position.y = (1 - k) * 9 + (p.group.userData.rest ?? 0)
    }

    shown += (lift - shown) * (options.reducedMotion ? 1 : Math.min(1, dt * 6))
    inner.userData.rest = shown * STAGE_TRAVEL
    carriage.userData.rest = shown * CARRIAGE_TRAVEL

    angle += spin * dt
    robot.rotation.y = angle

    // Pull back and look higher as the elevator goes up, and pull back
    // further on a narrow stage so the bumpers stay in frame.
    const narrow = Math.max(1, 1.15 / camera.aspect)
    const distance = (114 + shown * 74) * narrow
    const target = 21 + shown * 19
    camera.position.set(0, target + distance * 0.2, distance)
    camera.lookAt(new Vector3(0, target, 0))

    renderer.render(scene, camera)
    if (import.meta.env.DEV) canvas.dataset.frames = String(++frame)

    const moving = settling || spin !== 0 || Math.abs(lift - shown) > 0.001
    if (visible && moving) request()
  }

  let pending = 0
  const request = () => {
    if (!pending)
      pending = requestAnimationFrame((now) => {
        pending = 0
        draw(now)
      })
  }

  // Scroll raises the elevator: fully up once the stage has scrolled
  // most of the way out.
  const onScroll = () => {
    const rect = container.getBoundingClientRect()
    const travelled = (window.innerHeight * 0.55 - rect.top) / (rect.height * 0.9)
    lift = clamp01(travelled)
    request()
  }

  // Drag to turn. Letting go keeps a little of the throw, then the
  // idle turn takes over again.
  let dragging = false
  let lastX = 0
  const onDown = (e: PointerEvent) => {
    dragging = true
    lastX = e.clientX
    spin = 0
    canvas.setPointerCapture(e.pointerId)
    canvas.style.cursor = "grabbing"
  }
  const onMove = (e: PointerEvent) => {
    if (!dragging) return
    angle += (e.clientX - lastX) * 0.01
    lastX = e.clientX
    request()
  }
  const onUp = (e: PointerEvent) => {
    if (!dragging) return
    dragging = false
    canvas.releasePointerCapture(e.pointerId)
    canvas.style.cursor = "grab"
    spin = options.reducedMotion ? 0 : 0.12
    last = 0
    request()
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
    e.preventDefault()
    angle += e.key === "ArrowLeft" ? -0.25 : 0.25
    request()
  }

  // Stop drawing when the stage is off screen or the tab is hidden.
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    last = 0
    if (visible) request()
  })
  observer.observe(container)
  const resizer = new ResizeObserver(() => {
    size()
    request()
  })
  resizer.observe(container)

  canvas.addEventListener("pointerdown", onDown)
  canvas.addEventListener("pointermove", onMove)
  canvas.addEventListener("pointerup", onUp)
  canvas.addEventListener("pointercancel", onUp)
  container.addEventListener("keydown", onKey)
  window.addEventListener("scroll", onScroll, { passive: true })

  size()
  onScroll()

  return () => {
    cancelAnimationFrame(pending)
    observer.disconnect()
    resizer.disconnect()
    canvas.removeEventListener("pointerdown", onDown)
    canvas.removeEventListener("pointermove", onMove)
    canvas.removeEventListener("pointerup", onUp)
    canvas.removeEventListener("pointercancel", onUp)
    container.removeEventListener("keydown", onKey)
    window.removeEventListener("scroll", onScroll)
    scene.traverse((node) => {
      if (node instanceof Mesh || node instanceof LineSegments2) node.geometry.dispose()
    })
    for (const p of parts) for (const m of p.lines) m.dispose()
    for (const f of fills) f.dispose()
    renderer.dispose()
    canvas.remove()
  }
}
