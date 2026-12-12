// Imported only when the drawing sheet approaches the viewport. Inches, Y up, +Z front.
import {
  ACESFilmicToneMapping,
  BufferGeometry,
  DirectionalLight,
  InstancedMesh,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  PMREMGenerator,
  Scene,
  Texture,
  Vector3,
  WebGLRenderer,
} from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"
import { buildRobot } from "./stand-in"
import type { View } from "../views"

// Match the axes used by the five supplied CAD captures, not the chassis axes.
const presets: Record<View, [number, number]> = {
  Iso: [2.31, 0.54],
  Front: [Math.PI / 2, 0],
  Right: [Math.PI, 0],
  Top: [Math.PI / 2, Math.PI / 2],
  Back: [-Math.PI / 2, 0],
}

// Locations in model coordinates, including the drive module behind the bumper.
const anchors = {
  "Roller intake": new Vector3(-4.4, 22.15, 12.8),
  Hopper: new Vector3(4.4, 15.9, 6.5),
  Bumpers: new Vector3(16.8, 4.1, 4),
  Shooter: new Vector3(-1, 19, -7),
  Turret: new Vector3(-4, 13.1, -11),
  "Swerve drive": new Vector3(-10.45, 7.5, -10.45),
}

function leader(width: number, height: number, bank: number, index: number) {
  if (width < height * 1.5) {
    const tx = ((index + 0.5) * width) / 3
    const ty = bank ? height - 16 : 26
    return {
      tx,
      ty,
      line: `M${tx} ${ty + (bank ? -20 : 6)} V${bank ? height - 46 : 46}`,
    }
  }
  const tx = width * (bank ? 0.885 : 0.115)
  const ty = height * (0.2 + index * 0.31)
  return {
    tx,
    ty,
    line: `M${width * (bank ? 0.96 : 0.04)} ${ty + 8} H${width * (bank ? 0.79 : 0.21)}`,
  }
}

function project(
  camera: OrthographicCamera,
  svg: SVGSVGElement,
  width: number,
  height: number
) {
  const mobile = width < height * 1.5
  const points = Object.entries(anchors).map(([label, point]) => {
    const v = point.clone().project(camera)
    return { label, x: ((1 + v.x) * width) / 2, y: ((1 - v.y) * height) / 2 }
  })
  // Split along the wide axis. Keep each bank ordered to avoid crossed leaders.
  points.sort((a, b) => (mobile ? a.y - b.y : a.x - b.x))
  for (const bank of [0, 1]) {
    const group = points
      .slice(bank * 3, bank * 3 + 3)
      .sort((a, b) => (mobile ? a.x - b.x : a.y - b.y))
    group.forEach(({ label, x, y }, index) => {
      const g = svg.querySelector(`[data-label="${label}"]`)
      if (!g) return
      const { tx, ty, line } = leader(width, height, bank, index)
      g.querySelector("path")?.setAttribute("d", `${line} L${x} ${y}`)
      g.querySelector("circle")?.setAttribute(
        "transform",
        `translate(${x} ${y})`
      )
      g.querySelector("text")?.setAttribute(
        "transform",
        `translate(${tx} ${ty})`
      )
    })
  }
}

function release(scene: Scene) {
  const resources = new Set<{ dispose(): void }>()
  scene.traverse((node) => {
    if (node instanceof InstancedMesh) resources.add(node)
    if (!(node instanceof Mesh)) return
    const geometry: unknown = node.geometry
    const material: unknown = node.material
    if (geometry instanceof BufferGeometry) resources.add(geometry)
    if (material instanceof MeshStandardMaterial) {
      resources.add(material)
      for (const value of Object.values(material))
        if (value instanceof Texture) resources.add(value)
    }
  })
  resources.forEach((resource) => resource.dispose())
}

function studio(renderer: WebGLRenderer) {
  const scene = new Scene()
  const pmrem = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const environment = pmrem.fromScene(room, 0.04)
  room.dispose()
  pmrem.dispose()
  scene.environment = environment.texture
  scene.environmentIntensity = 0.72
  const key = new DirectionalLight(undefined, 2.1)
  key.position.set(28, 48, 30)
  const rim = new DirectionalLight(undefined, 1.6)
  rim.position.set(-25, 30, -35)
  scene.add(key, rim, buildRobot())
  return { scene, environment }
}

function orbit(draw: (yaw: number, pitch: number) => void, initial: View) {
  let [yaw, pitch] = presets[initial]
  let frame = 0
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
  function turn(dx: number, dy: number) {
    cancelAnimationFrame(frame)
    yaw += dx
    pitch = Math.max(-0.18, Math.min(Math.PI / 2, pitch + dy))
    draw(yaw, pitch)
  }
  function select(view: View) {
    cancelAnimationFrame(frame)
    const [target, elevation] = presets[view]
    const from = yaw,
      startPitch = pitch
    const delta = Math.atan2(Math.sin(target - yaw), Math.cos(target - yaw))
    const start = performance.now()
    function animate(now: number) {
      const t = motion.matches
        ? 1
        : Math.min(1, Math.max(0, (now - start) / 450))
      const progress = t * t * (3 - 2 * t)
      yaw = from + delta * progress
      pitch = startPitch + (elevation - startPitch) * progress
      draw(yaw, pitch)
      if (t < 1) frame = requestAnimationFrame(animate)
    }
    if (motion.matches) animate(start)
    else frame = requestAnimationFrame(animate)
  }
  return {
    turn,
    select,
    resize: () => draw(yaw, pitch),
    stop: () => cancelAnimationFrame(frame),
  }
}

export function mountStage(
  container: HTMLElement,
  svg: SVGSVGElement,
  initial: View,
  onLoss: () => void
) {
  const canvas = document.createElement("canvas")
  const context = canvas.getContext("webgl2", { antialias: true, alpha: true })
  if (!context) throw new Error("WebGL unavailable")
  const renderer = new WebGLRenderer({
    canvas,
    context,
    antialias: true,
    alpha: true,
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.transmissionResolutionScale = 0.5
  const { scene, environment } = studio(renderer)
  const camera = new OrthographicCamera(-1, 1, 1, -1, 1, 200)
  function draw(yaw: number, pitch: number) {
    const { clientWidth: w, clientHeight: h } = container
    if (!w || !h) return
    const side = Math.sin(yaw),
      front = Math.cos(yaw),
      up = Math.sin(pitch),
      level = Math.cos(pitch)
    // Reserve two annotation gutters. Fit the rotated chassis and the narrower upper frame.
    const span = Math.abs(side) + Math.abs(front)
    const height = Math.max(
      (26 * level + 35 * span * Math.abs(up)) / (w < h * 1.5 ? 0.71 : 0.88),
      (36 * span * h) / (w * (w < h * 1.5 ? 0.91 : 0.55))
    )
    camera.top = height / 2
    camera.bottom = -camera.top
    camera.right = (camera.top * w) / h
    camera.left = -camera.right
    camera.up.set(-side * up, level, -front * up)
    camera.position.set(side * level * 100, 12 + up * 100, front * level * 100)
    camera.lookAt(0, 12, 0)
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)
    project(camera, svg, w, h)
  }
  const controls = orbit(draw, initial)
  function resize() {
    renderer.setSize(container.clientWidth, container.clientHeight, false)
    controls.resize()
  }
  const observer = new ResizeObserver(resize)
  function dispose() {
    observer.disconnect()
    controls.stop()
    canvas.removeEventListener("webglcontextlost", onLoss)
    release(scene)
    environment.dispose()
    renderer.dispose()
    canvas.remove()
  }
  try {
    resize()
    container.appendChild(canvas)
    observer.observe(container)
    canvas.addEventListener("webglcontextlost", onLoss)
  } catch (error) {
    dispose()
    throw error
  }
  return { turn: controls.turn, select: controls.select, dispose }
}
