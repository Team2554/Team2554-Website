import {
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  Group,
  InstancedMesh,
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  Object3D,
  PlaneGeometry,
  SphereGeometry,
  SRGBColorSpace,
  Vector3,
  type BufferGeometry,
  type Matrix4,
} from "three"

/** Canvas and three.js need resolved paint, not a CSS var() expression. */
export function paintColor(role: string) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(role)
    .trim()
}

export type Vec = [number, number, number]
export const half = Math.PI / 2
export const across: Vec = [0, 0, half]
export const forward: Vec = [half, 0, 0]
export const sides = [-1, 1]

export function paint(
  w: number,
  h: number,
  draw: (c: CanvasRenderingContext2D) => void
) {
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext("2d")
  if (ctx) draw(ctx)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

// Round the edges without stretching the lettering around the corners.
function pad() {
  const geometry = new BoxGeometry(31, 5.4, 3.3, 46, 12, 8)
  const { position, normal, uv } = geometry.attributes
  const limit = new Vector3(14.7, 1.9, 0.85)
  const low = limit.clone().negate()
  for (let i = 0; i < position.count; i++) {
    const p = new Vector3().fromBufferAttribute(position, i)
    const face = normal.getZ(i) > 0
    const core = p.clone().clamp(low, limit)
    const n = p.sub(core).normalize()
    const v = core.addScaledVector(n, 0.8)
    // Subtle gathers where the cloth folds over the foam.
    const crease = Math.sin(v.x * 4 + v.y) * Math.cos(v.x * 1.2 - v.y * 0.37)
    v.z += 0.055 * crease * (v.y / 2.7) ** 2
    position.setXYZ(i, v.x, v.y, v.z)
    uv.setXY(i, face ? v.x / 31 + 0.5 : 0.055, v.y / 5.4 + 0.5)
  }
  geometry.computeVertexNormals()
  return geometry
}

function cloth(c: CanvasRenderingContext2D) {
  c.fillStyle = paintColor("--cad-cloth")
  c.fillRect(0, 0, 1024, 180)
  for (const x of [46, 966]) {
    c.fillStyle = paintColor("--cad-seam")
    c.fillRect(x, 0, 12, 180)
    c.fillStyle = paintColor("--cad-welt")
    c.fillRect(x, 0, 2, 180)
  }
  c.fillStyle = paintColor("--background")
  c.textAlign = "center"
  c.font = "172px 'Russo One', sans-serif"
  c.strokeStyle = paintColor("--background")
  c.lineWidth = 4
  c.strokeText("2554", 512, 151)
  c.fillText("2554", 512, 151)
  c.fillStyle = paintColor("--foreground")
  for (let i = 0; i < 1024; i++) {
    c.globalAlpha = 0.14 * Math.random()
    c.fillRect(i, 0, 1, 180)
    c.fillRect(0, i, 1024, 1)
  }
  c.globalAlpha = 1
  for (const y of [17, 162]) {
    c.fillStyle = paintColor("--cad-thread")
    for (let x = 0; x < 1024; x += 9) c.fillRect(x, y, 5, 1)
  }
}

export function finish(
  color: string,
  metalness = 0,
  roughness = 0.58,
  emissive?: string
) {
  return new MeshStandardMaterial({
    color,
    metalness,
    roughness,
    ...(emissive && { emissive }),
  })
}

export function materials() {
  const grain = paint(256, 256, (c) => {
    c.fillStyle = paintColor("--background")
    c.fillRect(0, 0, 256, 256)
    c.fillStyle = paintColor("--foreground")
    for (let y = 0; y < 256; y++) {
      c.globalAlpha = 0.38 * Math.random()
      c.fillRect(0, y, 256, 1)
    }
  })
  const alloy = finish(paintColor("--cad-alloy"), 0.79, 0.29)
  alloy.roughnessMap = grain
  const bumper = finish(paintColor("--background"), 0, 0.98)
  bumper.map = paint(1024, 180, cloth)
  bumper.bumpMap = bumper.map
  bumper.bumpScale = 0.018
  const glass = new MeshPhysicalMaterial({
    color: paintColor("--cad-glass"),
    roughness: 0.105,
    transmission: 0.94,
    thickness: 0.09,
    ior: 1.58,
    side: DoubleSide,
    depthWrite: false,
    forceSinglePass: true,
  })
  return {
    bumper,
    alloy,
    glass,
    black: finish(paintColor("--cad-case"), 0.54, 0.36),
    rubber: finish(paintColor("--cad-rubber"), 0, 0.88),
    green: finish(paintColor("--cad-roller"), 0.04, 0.5),
    steel: finish(paintColor("--cad-steel"), 0.65, 0.24),
    white: finish(paintColor("--cad-deck"), 0.1, 0.36),
    led: finish(paintColor("--cad-lamp"), 0, 0.3, paintColor("--cad-signal")),
    orange: finish(
      paintColor("--cad-beacon"),
      0,
      0.34,
      paintColor("--cad-light")
    ),
    red: finish(paintColor("--cad-wire")),
  }
}

// Batch in local coordinates so a moving assembly costs one transform per frame.
export function assembly(m: ReturnType<typeof materials>) {
  const root = new Group()
  const batches = new Map<
    BufferGeometry,
    Map<MeshStandardMaterial, Matrix4[]>
  >()
  const cube = new BoxGeometry()
  const round = new CylinderGeometry(1, 1, 1, 24)
  const plane = new PlaneGeometry()
  const dot = new CylinderGeometry(1, 1, 1, 10)
  const transform = new Object3D()
  function part(
    geometry: BufferGeometry,
    material: MeshStandardMaterial,
    p: Vec,
    size: Vec = [1, 1, 1],
    rotation: Vec = [0, 0, 0]
  ) {
    transform.position.set(...p)
    transform.rotation.set(...rotation)
    transform.scale.set(...size)
    transform.updateMatrix()
    const batch =
      batches.get(geometry) ?? new Map<MeshStandardMaterial, Matrix4[]>()
    const matrices = batch.get(material) ?? []
    matrices.push(transform.matrix.clone())
    batch.set(material, matrices)
    batches.set(geometry, batch)
  }
  function build() {
    for (const [geometry, batch] of batches) {
      for (const [material, matrices] of batch) {
        const mesh = new InstancedMesh(geometry, material, matrices.length)
        matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix))
        mesh.castShadow =
          !(material instanceof MeshPhysicalMaterial) && geometry !== dot
        mesh.receiveShadow = true
        root.add(mesh)
      }
    }
    return root
  }
  function box(mat: MeshStandardMaterial, p: Vec, size: Vec, rotation?: Vec) {
    part(cube, mat, p, size, rotation)
  }
  function disk(
    mat: MeshStandardMaterial,
    p: Vec,
    r: number,
    h: number,
    rotation?: Vec
  ) {
    part(r < 0.21 ? dot : round, mat, p, [r, h, r], rotation)
  }
  return { root, m, part, box, disk, build, plane }
}
export type Assembly = ReturnType<typeof assembly>

export function bumpers({ m, part }: Assembly) {
  const cushion = pad()
  const corner = new CylinderGeometry(1.65, 1.65, 5.15, 24)
  const end = finish(paintColor("--cad-corner"), 0, 0.96)
  for (let i = 0; i < 4; i++) {
    const a = i * half
    part(
      cushion,
      m.bumper,
      [15.4 * Math.sin(a), 4.1, 15.4 * Math.cos(a)],
      [1, 1, 1],
      [0, a, 0]
    )
    part(corner, end, [
      15.4 * (Math.sin(a) + Math.cos(a)),
      4.1,
      15.4 * (Math.cos(a) - Math.sin(a)),
    ])
  }
}

export function balls({ part }: Assembly) {
  const ball = new SphereGeometry(3, 32, 20)
  const foam = finish(paintColor("--cad-ball"), 0, 0.98)
  foam.bumpMap = paint(256, 256, (c) => {
    c.fillStyle = paintColor("--background")
    c.fillRect(0, 0, 256, 256)
    c.fillStyle = paintColor("--cad-mask")
    for (let i = 0; i < 16000; i++)
      c.fillRect(Math.random() * 256, Math.random() * 256, 1.4, 1.4)
  })
  foam.bumpScale = 0.028
  const stack: Vec[] = [
    [-7.6, 11, 8.85],
    [-1.6, 11, 8.85],
    [4.4, 11, 8.85],
    [-4.6, 11, 3.65],
    [1.4, 11, 3.65],
    [-4.6, 15.9, 7.12],
    [1.4, 15.9, 7.12],
  ]
  for (const p of stack) part(ball, foam, p)
}
