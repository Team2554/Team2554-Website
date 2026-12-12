import { CylinderGeometry, DoubleSide } from "three"
import {
  paintColor,
  across,
  assembly,
  half,
  sides,
  type Assembly,
} from "./parts"

function conveyor({ m, box, disk }: Assembly) {
  for (const x of [-10, -2, 6, 10]) {
    box(m.alloy, [x, 10, -11], [1, 5, 1])
    box(m.black, [x, 10, -2], [0.75, 5, 0.75])
  }
  for (const z of [-1.8, -4.5, -7.2]) {
    disk(m.steel, [0, 9, z], 0.24, 22, across)
    for (let x = -8; x < 9; x += 2) disk(m.rubber, [x, 9, z], 1.12, 1, across)
  }
  box(m.white, [0, 12.5, -7], [23, 0.45, 12])
  for (const s of sides) {
    for (let i = 0; i < 5; i++) {
      box(m.black, [s * 8.9, 12.74, -9.5 + i], [2.5, 0.04, 0.4])
    }
    disk(m.steel, [s * 9, 12.77, -11], 0.26, 0.12)
    box(m.black, [s * 11, 12.8, -7], [0.4, 0.26, 12])
    for (let z = -12; z < 0; z++) disk(m.steel, [11 * s, 13, z], 0.17, 0.12)
  }
}

function launcher({ m, box, disk, part }: Assembly) {
  disk(m.steel, [0, -0.33, 0], 5.15, 0.15)
  disk(m.green, [0, 0, 0], 5.42, 0.63)
  disk(m.black, [0, 0.39, 0], 4.94, 0.24)
  for (let i = 0; i < 60; i++) {
    const t = (i * half) / 15
    box(
      m.green,
      [5.51 * Math.sin(t), 0, 5.51 * Math.cos(t)],
      [0.29, 0.62, 0.36],
      [0, t, 0]
    )
    if (i % 5 === 0)
      disk(m.steel, [4.5 * Math.sin(t), 0.54, 4.5 * Math.cos(t)], 0.17, 0.14)
  }
  const hood = m.glass.clone()
  hood.transmission = 0.66
  hood.color.set(paintColor("--cad-hood"))
  hood.side = DoubleSide
  part(
    new CylinderGeometry(4.2, 4.2, 6, 24, 1, true, 0.34, 2.75),
    hood,
    [0, 3, 0],
    [1, 1, 1],
    across
  )
  const rail = new CylinderGeometry(4.24, 4.24, 0.17, 24, 1, true, 0.34, 2.75)
  for (const s of sides) {
    part(rail, m.steel, [s * 2.91, 3, 0], [1, 1, 1], across)
    const x = 3.1 * s
    box(m.black, [x, 2.95, 0], [0.32, 5, 6.6])
    box(m.alloy, [x, 5.53, 0], [0.4, 0.22, 6.6])
    for (const z of [-1.9, 1.9]) {
      disk(m.black, [x * 1.36, 3.1, z], 1.23, 2, across)
      disk(m.steel, [x * 1.68, 3.1, z], 1.25, 0.2, across)
      disk(m.black, [x * 1.75, 3.1, z], 0.82, 0.32, across)
      disk(m.steel, [x * 1.82, 3.1, z], 0.35, 0.28, across)
    }
    for (const y of [2.26, 3.94])
      box(m.rubber, [x * 1.75, y, 0], [0.24, 0.12, 3.9])
    for (let i = 0; i < 7; i++)
      disk(m.steel, [x * 1.06, 5, i - 3], 0.13, 0.13, across)
  }
}

export function shooter(a: Assembly) {
  conveyor(a)
  const t = assembly(a.m)
  const f = assembly(a.m)
  launcher(t)
  t.root.position.set(-1, 13.12, -7)
  f.root.position.set(0, 3.1, 1.9)
  f.disk(a.m.steel, [0, 0, 0], 0.58, 6.4, across)
  for (const x of [-2, 0, 2]) {
    f.disk(a.m.rubber, [x, 0, 0], 2.16, 1.6, across)
    f.box(a.m.green, [x, 2.13, 0], [1.6, 0.1, 0.3])
  }
  t.root.add(f.build())
  a.root.add(t.build())
  t.root.rotation.y = 0.58
}
