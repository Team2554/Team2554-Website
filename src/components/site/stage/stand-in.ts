// Procedural 2026 Warhawks robot. Inches, +y up, intake at +z.
import { DoubleSide } from "three"
import {
  across,
  assembly,
  balls,
  bumpers,
  finish,
  forward,
  half,
  materials,
  paint,
  paintColor,
  sides,
  type Assembly,
} from "./parts"
import { shooter } from "./turret"

function swerve({ m, box, disk }: Assembly, x: number, z: number) {
  disk(m.rubber, [x, 2, z], 1.96, 1.65, across)
  for (let i = 0; i < 26; i++) {
    const a = (4 * half * i) / 26
    box(
      m.rubber,
      [x, 2 + 1.95 * Math.cos(a), z + 1.95 * Math.sin(a)],
      [1.68, 0.1, 0.3],
      [a, 0, 0]
    )
  }
  disk(m.steel, [x, 2, z], 1.22, 1.8, across)
  for (const side of sides) {
    box(m.black, [x + side, 3, z], [0.2, 2.7, 1.5])
    const mx = x + side * 1.2
    disk(m.black, [mx, 5.9, z], 1.05, 3.3)
    for (const y of [4.5, 7.5]) disk(m.alloy, [mx, y, z], 1.09, 0.19)
    disk(m.black, [mx, 7.64, z], 0.76, 0.12)
  }
  disk(m.black, [x, 4.3, z], 2.38, 0.52)
}

function chassis(a: Assembly) {
  const { m, box, disk } = a
  bumpers(a)
  box(m.black, [0, 3.3, 0], [23, 0.25, 18])
  for (const s of sides) {
    box(m.alloy, [0, 4, s * 13.4], [28, 2, 1])
    box(m.alloy, [s * 13.4, 4, 0], [1, 2, 26])
    box(m.alloy, [s * 12.6, 7, 0], [1, 1.75, 26])
    box(m.alloy, [0, 7, s * 13], [25, 1.75, 1])
    for (let i = -12; i <= 12; i++) {
      for (const y of [6.6, 7.4]) {
        disk(m.rubber, [s * 13.11, y, i], 0.16, 0.04, across)
        disk(m.rubber, [i, y, s * 13.51], 0.16, 0.04, forward)
      }
      disk(m.rubber, [s * 12.6, 7.89, i], 0.16, 0.04)
      disk(m.rubber, [i, 7.89, s * 13], 0.16, 0.04)
    }
    for (const t of sides) swerve(a, s * 10.45, t * 10.45)
  }
}

function electronics({ m, box, disk }: Assembly) {
  box(m.rubber, [0, 5.5, -6], [7, 4, 6])
  box(m.black, [0, 7.5, -6], [7.3, 0.4, 6.3])
  for (const x of [-7, 7]) {
    box(m.black, [x, 6, -6], [4, 2, 7])
    box(m.alloy, [x, 7.1, -6], [3.7, 0.25, 6.8])
    for (let i = 0; i < 8; i++) {
      box(m.rubber, [x, 7.3, -8.8 + i * 0.76], [3, 0.3, 0.53])
      disk(m.led, [x + 1.2, 7.48, -8.8 + i * 0.76], 0.09, 0.08)
    }
  }
  box(m.black, [10.1, 9.1, -6], [2, 2, 5])
  for (const s of sides) {
    disk(m.steel, [3 * s, 7.85, -5], 0.35, 0.4)
    for (const i of [0, 0.32, 0.64]) {
      const wire = i ? m.rubber : m.red
      disk(wire, [7.5 * s, 8 + i, -5], 0.14, 9, across)
      disk(wire, [12 * s, 8 + i, -7.5], 0.14, 5, forward)
    }
    disk(m.led, [11.13, 9, -6 + s], 0.15, 0.1, across)
  }
  box(m.alloy, [12, 9.4, -11], [1.1, 3.1, 1.1])
  box(m.black, [12, 12, -11], [2.4, 2.5, 2.5])
  disk(m.led, [13.25, 12, -11], 0.95, 0.24, across)
  disk(m.rubber, [13.4, 12, -11], 0.78, 0.32, across)
  disk(m.black, [13.6, 12, -11], 0.51, 0.1, across)
  disk(m.steel, [11, 15, -11], 0.23, 7)
  disk(m.black, [11, 18.5, -11], 0.89, 0.38)
  disk(m.orange, [11, 19.4, -11], 0.74, 1.55)
  disk(m.black, [11, 20.2, -11], 0.65, 0.14)
}

function hopper(a: Assembly) {
  const { m, box, part, plane, disk } = a
  box(m.black, [0, 7.88, 5.8], [22, 0.24, 13])
  balls(a)
  for (const s of sides) {
    part(plane, m.glass, [s * 10.97, 13.8, 5.8], [12.8, 11.6, 1], [0, half, 0])
    part(plane, m.glass, [0, 13.8, 5.8 + s * 6.4], [22, 11.6, 1])
    box(m.alloy, [11.25 * s, 13.6, 0], [0.6, 11.75, 1.05])
    for (let y = 8.5; y < 19.6; y++) {
      disk(m.rubber, [11.57 * s, y, 0], 0.165, 0.05, across)
    }
    box(m.steel, [s * 11, 19.6, 5.8], [0.12, 0.15, 13])
    box(m.steel, [0, 19.6, 5.8 + s * 6.4], [22, 0.15, 0.12])
    for (const z of [-0.6, 12.2]) {
      box(m.black, [11 * s, 13.6, z], [0.45, 12, 0.45])
      for (let y = 8; y < 20; y += 2)
        disk(m.steel, [11.26 * s, y, z], 0.115, 0.09, across)
    }
  }
}

// A punched sheet in the side elevation. The canvas doubles as a cut mask
// for the shadow pass, avoiding a triangulator for dozens of small holes.
function cheek() {
  const mat = finish(paintColor("--cad-plate"), 0.65, 0.31)
  mat.map = paint(512, 512, (c) => {
    c.scale(32, 32)
    c.fillStyle = paintColor("--background")
    c.fill(
      new Path2D(
        "M1 3 Q0 0 2 0 L5 1 Q7 2 7 5 L7 9 Q7 11 10 12 L15 13 Q17 15 15 16 L6 16 Q3 15 3 12 L4 6 Q4 4 1 3"
      )
    )
    c.globalCompositeOperation = "destination-out"
    for (const [x, y, r] of [
      [2.2, 1.85, 0.55],
      [4.5, 2.1, 0.68],
      [5.43, 4.4, 1],
      [5.3, 6.9, 1],
      [5.1, 9.4, 1.1],
      [5.25, 12.2, 1.23],
      [7.6, 13.82, 0.99],
      [10, 14.48, 0.77],
      [12.1, 14.6, 0.64],
      [14.5, 14.5, 0.45],
    ]) {
      c.beginPath()
      c.arc(x, y, r, 0, 4 * half)
      c.fill()
    }
  })
  mat.alphaTest = 0.5
  mat.side = DoubleSide
  return mat
}

function intake(a: Assembly) {
  const { m, part, plane, disk, box } = a
  const plate = cheek()
  const wheel = assembly(m)
  wheel.root.position.set(0, 22.15, 12.8)
  disk(m.steel, [0, 22.15, 12.8], 0.43, 25, across)
  for (let i = -7; i <= 7; i++) {
    const x = i * 1.48
    wheel.disk(m.green, [x, 0, 0], 1.44, 1.1, across)
    wheel.disk(m.black, [x, 0, 0], 0.65, 1.34, across)
    wheel.disk(m.steel, [x, 0, 0], 0.52, 1.46, across)
    for (let j = 0; j < 8; j++) {
      const t = (j * half) / 2 + i * 0.24
      wheel.disk(m.rubber, [x, Math.sin(t), Math.cos(t)], 0.2, 1.12, across)
      wheel.box(
        m.green,
        [x, 1.43 * Math.sin(t), 1.43 * Math.cos(t)],
        [1.07, 0.21, 0.08],
        [-t, 0, 0]
      )
    }
  }
  for (const s of sides) {
    part(plane, plate, [11.6 * s, 16, 7], [16, 16, 1], [0, half, 0])
    // Exposed pulley at the top, motor down near the pivot.
    disk(m.black, [s * 11.6, 11.8, 9.75], 1.24, 1.18, across)
    for (const offset of [-0.77, 0.77]) {
      box(
        m.rubber,
        [s * 12, 16.97, 11.275 + offset],
        [0.19, 10.8, 0.13],
        [0.287, 0, 0]
      )
    }
    box(m.alloy, [s * 11.6, 8, 5], [0.5, 0.4, 11])
    for (const [y, z] of [
      [22.15, 12.8],
      [9.5, 0.5],
      [11.8, 9.75],
    ]) {
      disk(m.black, [s * 11.65, y, z], 0.86, 0.44, across)
      disk(m.steel, [s * 11.9, y, z], 0.54, 0.31, across)
      disk(m.rubber, [s * 12.1, y, z], 0.21, 0.12, across)
    }
  }
  a.root.add(wheel.build())
}

export function buildRobot() {
  const m = materials()
  const a = assembly(m)
  chassis(a)
  electronics(a)
  hopper(a)
  intake(a)
  shooter(a)
  return a.build()
}
