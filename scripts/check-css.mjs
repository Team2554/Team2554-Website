// Enforces the colour rules in src/index.css (see DESIGN.md, Colour):
//   1. every rule is inside @layer / @theme / :root / @keyframes / @media
//   2. colour literals live only in the :root token block; @theme --color-*
//      only references var()
//   3. no pure-black box-shadow, background or token
//   4. the contrast pairs below clear their WCAG ratio
//   5. every :root token is referenced, and every @theme colour is used by a class
// Plain Node, no dependencies. Fails with `src/index.css:<line>: <problem> - <fix>`.
import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"

const FILE = "src/index.css"
const src = readFileSync(FILE, "utf8")

// Foreground, background, minimum ratio. Text is 4.5; non-text UI is 3.
const pairs = [
  ["--foreground", "--background", 4.5],
  ["--foreground", "--card", 4.5],
  ["--muted-foreground", "--background", 4.5],
  ["--muted-foreground", "--card", 4.5],
  ["--team-text", "--background", 4.5],
  ["--team-text", "--card", 4.5],
  ["--team-foreground", "--team", 4.5],
  ["--team-foreground", "--team-hover", 4.5],
  ["--foreground", "--gold", 4.5],
  ["--gold", "--team", 4.5],
  ["--gold", "--team-hover", 4.5],
  ["--team-foreground", "--scrim", 4.5],
  ["--popover-foreground", "--popover", 4.5],
  ["--graphite", "--paper", 4.5],
  ["--team-text", "--paper", 4.5],
  ["--team-foreground", "--viewport", 4.5],
  ["--gold", "--viewport", 3],
  ["--ring", "--background", 3],
  ["--ring", "--card", 3],
  ["--ring", "--paper", 3],
  ["--ring", "--gold", 3],
  ["--input", "--card", 3],
  ["--destructive", "--card", 3],
  ["--input", "--background", 3],
]

// ── Parse: comments blanked (line numbers kept), then a brace walk ──
const text = src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
const errors = []
const fail = (line, problem, fix) =>
  errors.push(`${FILE}:${line}: ${problem} - ${fix}`)

const tokens = new Map() // --name -> { value, line }
const decls = [] // { prop, value, line, ctx }
const OK_TOP = /^(@layer|@theme|@keyframes|@media|:root)/

const stack = []
let buf = ""
let bufLine = 1
let line = 1
let paren = 0
const ctxOf = () => ({
  root: stack.some((s) => s.header.startsWith(":root")),
  theme: stack.some((s) => s.header.startsWith("@theme")),
  media: stack.some((s) => s.header.startsWith("@media")),
})
const flush = () => {
  const d = buf.trim()
  buf = ""
  if (!d || d.startsWith("@")) return
  const i = d.indexOf(":")
  if (i < 0) return
  const rec = {
    prop: d.slice(0, i).trim(),
    value: d.slice(i + 1).trim(),
    line: bufLine,
    ctx: ctxOf(),
  }
  decls.push(rec)
  if (rec.ctx.root && rec.prop.startsWith("--")) tokens.set(rec.prop, rec)
}
for (const ch of text) {
  if (ch === "\n") line++
  if (ch === "(") paren++
  if (ch === ")") paren--
  if (paren === 0 && ch === "{") {
    const header = buf.trim().replace(/\s+/g, " ")
    if (stack.length === 0 && !OK_TOP.test(header)) {
      fail(
        bufLine,
        `unlayered rule \`${header}\``,
        "wrap it in `@layer components { … }` (or base/utilities) so utilities can override it"
      )
    }
    stack.push({ header, line: bufLine })
    buf = ""
  } else if (paren === 0 && ch === "}") {
    flush()
    stack.pop()
  } else if (paren === 0 && ch === ";") {
    flush()
  } else {
    if (buf.trim() === "" && ch.trim() !== "") bufLine = line
    buf += ch
  }
}

// ── Colour maths: oklch / hex / rgb -> linear sRGB -> WCAG ──
const lin = (c) => Math.min(1, Math.max(0, c))
const s2l = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
function oklchToLinear(L, C, H) {
  const h = (H * Math.PI) / 180
  const a = C * Math.cos(h)
  const b = C * Math.sin(h)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(lin)
}
const num = (t) => (t.endsWith("%") ? parseFloat(t) / 100 : parseFloat(t))
// Parses one colour literal to { rgb: linear [r,g,b], alpha } or null.
function parseColour(s) {
  s = s.trim().toLowerCase()
  let m = s.match(
    /^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+|none)\s*(?:\/\s*([\d.]+%?))?\s*\)$/
  )
  if (m)
    return {
      rgb: oklchToLinear(
        num(m[1]),
        parseFloat(m[2]),
        m[3] === "none" ? 0 : parseFloat(m[3])
      ),
      alpha: m[4] ? num(m[4]) : 1,
    }
  m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/)
  if (m) {
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1]
    return {
      rgb: [0, 2, 4].map((i) => s2l(parseInt(h.slice(i, i + 2), 16) / 255)),
      alpha: 1,
    }
  }
  m = s.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/)
  if (m) return { rgb: [m[1], m[2], m[3]].map((c) => s2l(c / 255)), alpha: 1 }
  if (s === "black") return { rgb: [0, 0, 0], alpha: 1 }
  if (s === "white") return { rgb: [1, 1, 1], alpha: 1 }
  return null
}
const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
const hex = (rgb) =>
  "#" +
  rgb
    .map((c) => {
      const v = c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055
      return Math.round(v * 255)
        .toString(16)
        .padStart(2, "0")
    })
    .join("")

// Resolve var(--x) chains against the :root tokens.
const resolve = (value, depth = 0) =>
  depth > 8
    ? value
    : value.replace(/var\(\s*(--[\w-]+)\s*(?:,[^)]*)?\)/g, (_, n) =>
        tokens.has(n)
          ? resolve(tokens.get(n).value, depth + 1)
          : "var(" + n + ")"
      )

const LITERAL =
  /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/
const KEYWORD = /(^|[\s,(])(black|white)(?=$|[\s,)])/i
const COLOUR_RE =
  /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|oklch)\([^)]*\)|(?<![\w-])(?:black|white)(?![\w-])/gi

const sources = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? sources(join(dir, e.name))
      : /\.tsx?$/.test(e.name)
        ? [readFileSync(join(dir, e.name), "utf8")]
        : []
  )
const code = sources("src").join("\n")
// SVG paint attributes and the canvas bridge consume tokens directly, without a utility.
const art = new Set(
  [
    ...code.matchAll(
      /(?:paintColor\(\s*"|(?:fill|stroke|stopColor)="var\()(--[\w-]+)(?:"\s*\)|\)")/g
    ),
  ].map((m) => m[1])
)
for (const role of art)
  if (!tokens.has(role))
    fail(1, `unknown artwork token ${role}`, "define the role in :root")
for (const [name, { line }] of tokens)
  if (!art.has(name) && !new RegExp(`var\\(\\s*${name}(?![\\w-])`).test(text))
    fail(line, `${name} is never referenced`, "delete the token")
for (const d of decls) {
  const m = d.prop.match(/^--color-([\w-]+)$/)
  if (
    m &&
    !d.ctx.root &&
    !new RegExp(`-${m[1]}(?![\\w-])`).test(code) &&
    !text.includes(`var(${d.prop}`)
  )
    fail(
      d.line,
      `no class uses ${d.prop}`,
      "delete the @theme entry (and its :root token if nothing else uses it)"
    )
}

for (const d of decls) {
  const { prop, value, line: ln, ctx } = d
  // 2. literals only in :root; @theme colours are var() references
  if (!ctx.root && (LITERAL.test(value) || KEYWORD.test(value))) {
    fail(
      ln,
      `raw colour in \`${prop}: ${value}\``,
      "move it into a role token in the :root block and use var(--token)"
    )
  }
  if (
    ctx.theme &&
    prop.startsWith("--color-") &&
    !/^var\(--[\w-]+\)$/.test(value)
  ) {
    fail(
      ln,
      `@theme \`${prop}\` is not a plain var() reference`,
      "point it at a :root token, e.g. var(--background)"
    )
  }
  // 3. pure black in shadows, backgrounds and tokens
  if (
    ctx.root ||
    /^(box-shadow|background|background-color|background-image)$/.test(prop) ||
    prop.startsWith("--")
  ) {
    for (const lit of resolve(value).match(COLOUR_RE) ?? []) {
      const c = parseColour(lit)
      if (c && c.alpha > 0 && lum(c.rgb) < 0.0005) {
        fail(
          ln,
          `pure black in \`${prop}: ${value}\``,
          "use print ink (--foreground) or the photo scrim (--scrim)"
        )
      }
    }
  }
}

// 4. contrast pairs (solid tokens only)
const rows = []
for (const [fg, bg, min] of pairs) {
  const ref = tokens.get(fg)
  const parse = (name) => {
    const t = tokens.get(name)
    if (!t) return null
    const c = parseColour(resolve(t.value))
    return c && c.alpha === 1 ? c : null
  }
  const [a, b] = [parse(fg), parse(bg)]
  if (!a || !b) {
    fail(
      ref?.line ?? 1,
      `cannot resolve ${fg} / ${bg} to solid colours`,
      "define both as opaque oklch/hex tokens in :root"
    )
    continue
  }
  const r = ratio(a.rgb, b.rgb)
  rows.push({ fg, bg, min, r, fgHex: hex(a.rgb), pass: r >= min })
  if (r < min) {
    fail(
      ref.line,
      `${fg} on ${bg} is ${r.toFixed(2)}:1, needs ${min}:1`,
      `increase the luminance difference between ${fg} and ${bg} in the :root block`
    )
  }
}

console.log("pair".padEnd(44), "hex".padEnd(8), "ratio  min  ok")
for (const r of rows) {
  console.log(
    `${r.fg} on ${r.bg}`.padEnd(44),
    r.fgHex.padEnd(8),
    r.r.toFixed(2).padStart(5),
    String(r.min).padStart(4),
    r.pass ? " ok" : " FAIL"
  )
}

if (errors.length) {
  console.error("\n" + errors.join("\n"))
  console.error(
    `\ncheck-css: ${errors.length} problem${errors.length > 1 ? "s" : ""}`
  )
  process.exit(1)
}
console.log("\ncheck-css: ok")
