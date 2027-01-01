// Deterministic checks over the built site (dist/). Run after `npm run build`.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs"
import { join, relative, sep } from "node:path"
import { gzipSync } from "node:zlib"

const budgets = {
  initialJsGzipKB: 107,
  totalJsGzipKB: 124,
  cssGzipKB: 9,
  htmlGzipKB: 16,
  imageRawKB: 270,
}

const dist = "dist"
const failures = []
const fail = (file, problem, fix) =>
  failures.push(`${file}: ${problem} — ${fix}`)

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })

// dist/server is the SSR bundle, not shipped content
const all = walk(dist).filter((f) => !f.startsWith(join(dist, "server")))
// The prerender also writes flat <route>.html mirrors for Vercel cleanUrls; check only the directory form
const htmlFiles = all.filter(
  (f) => f.endsWith(".html") && !existsSync(f.replace(/\.html$/, "/index.html"))
)
const pageKey = (f) => {
  const r = relative(dist, f).split(sep).join("/")
  return r === "index.html" ? "" : r.replace(/(\/index)?\.html$/, "")
}
const html = new Map(htmlFiles.map((f) => [f, readFileSync(f, "utf8")]))
const idsOf = (src) =>
  new Set([...src.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1]))
const pageIds = new Map([...html].map(([f, s]) => [f, idsOf(s)]))

const resolveTarget = (path) => {
  if (path === "/") return join(dist, "index.html")
  const base = join(dist, path.replace(/\/$/, ""))
  return [join(base, "index.html"), base + ".html", base].find(
    (c) => existsSync(c) && statSync(c).isFile()
  )
}

const titles = new Map()
for (const [file, src] of html) {
  const h1s = [...src.matchAll(/<h1\b([^>]*)>/g)]
  if (h1s.length !== 1)
    fail(
      file,
      `${h1s.length} <h1> elements`,
      "each page has exactly one h1; add or demote h1s until there is one"
    )
  else if (
    file !== join(dist, "index.html") &&
    !["cta-display", "text-display"].every((c) =>
      new RegExp(`class="[^"]*\\b${c}\\b`).test(h1s[0][1])
    )
  )
    fail(
      file,
      "h1 lacks cta-display text-display",
      "give the page h1 `cta-display text-display`, or render it with <PageHeader>"
    )

  for (const m of src.matchAll(/<img\b[^>]*>/g))
    if (!/\swidth="/.test(m[0]) || !/\sheight="/.test(m[0]))
      fail(
        file,
        `<img> without width/height (${(m[0].match(/src="([^"]*)"/) || [])[1]})`,
        "add intrinsic width and height attributes to the img"
      )

  const assets = [
    ...[...src.matchAll(/\s(?:src|href)="([^"]*)"/g)].map((m) => m[1]),
    ...[...src.matchAll(/\s(?:srcset|imagesrcset)="([^"]*)"/gi)].flatMap((m) =>
      m[1].split(",").map((c) => c.trim().split(/\s+/)[0])
    ),
  ].filter((u) => /^\/[^/]/.test(u) && /\.[a-z0-9]+$/i.test(u))
  for (const u of new Set(assets))
    if (!existsSync(join(dist, u)))
      fail(
        file,
        `references ${u}, which is not in dist/`,
        "add the file to public/ (scripts/images.sh writes the image variants) or fix the path"
      )

  if (/<link\b[^>]*rel="stylesheet"/.test(src))
    fail(
      file,
      "render-blocking <link rel=stylesheet>",
      "inline it: match its markup in the stylesheet pattern in scripts/prerender.mjs"
    )
  if (!src.includes("<style>"))
    fail(
      file,
      "no inlined <style>",
      "run the prerender, which inlines the built CSS"
    )
  if (!/<link rel="preload" as="font"[^>]*\.woff2"/.test(src))
    fail(
      file,
      "no Inter font preload",
      "keep the font preload the prerender adds; check its font pattern"
    )

  for (const m of src.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    const href = m[1]
    if (/^(mailto:|tel:|https?:|\/\/)/.test(href)) continue
    const [path, hash] = href.split("#")
    const target = path === "" ? file : resolveTarget(path)
    if (!target) {
      fail(
        file,
        `href "${href}" points at no built page or file`,
        "fix the link or add the route to routes in src/lib/seo.ts"
      )
      continue
    }
    if (hash && target.endsWith(".html") && !pageIds.get(target)?.has(hash))
      fail(
        file,
        `href "${href}" has no matching id="${hash}" on the target page`,
        `add id="${hash}" to the target or fix the link`
      )
  }

  // lengths are of the decoded text, not the escaped markup
  const decode = (s) =>
    s
      ?.replace(/&amp;/g, "&")
      .replace(/&#x27;|&#39;/g, "'")
      .replace(/&quot;/g, '"')
  const title = decode((src.match(/<title>([^<]*)<\/title>/) || [])[1])
  if (title === undefined)
    fail(file, "no <title>", "set a title in src/lib/seo.ts")
  else {
    if (titles.has(title))
      fail(
        file,
        `duplicate <title> "${title}" (also ${titles.get(title)})`,
        "give each route a unique title in src/lib/seo.ts"
      )
    titles.set(title, file)
    if (title.length > 60)
      fail(
        file,
        `title is ${title.length} chars`,
        "shorten the title to 60 chars or fewer in src/lib/seo.ts"
      )
  }
  const desc = decode(
    (src.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/) ||
      src.match(/<meta[^>]*content="([^"]*)"[^>]*name="description"/) ||
      [])[1]
  )
  if (desc && desc.length > 165)
    fail(
      file,
      `description is ${desc.length} chars`,
      "shorten the description to 165 chars or fewer in src/lib/seo.ts"
    )

  if (/<script\b[^>]*\ssrc="(https?:)?\/\//.test(src))
    fail(
      file,
      "external <script src>",
      "bundle the script or remove it; no third-party scripts"
    )

  const seen = new Set()
  const dupes = new Set()
  for (const m of src.matchAll(/\sid="([^"]*)"/g))
    (seen.has(m[1]) ? dupes : seen).add(m[1])
  for (const d of dupes)
    fail(file, `duplicate id="${d}"`, "make each id unique within the page")
}

const nf = join(dist, "404.html")
if (!html.has(nf)) fail(nf, "missing", "the prerender must write 404.html")
else if (!/noindex/.test(html.get(nf)))
  fail(nf, "no noindex robots meta", "render NotFoundPage with noindex")

// Sitemap must list exactly the prerendered pages (404 excluded)
const smPath = join(dist, "sitemap.xml")
if (!existsSync(smPath))
  fail(smPath, "missing", "the prerender must write sitemap.xml")
else {
  const got = new Set(
    [...readFileSync(smPath, "utf8").matchAll(/<loc>([^<]*)<\/loc>/g)].map(
      (m) => new URL(m[1]).pathname.replace(/(.)\/$/, "$1")
    )
  )
  const want = new Set(
    htmlFiles.filter((f) => f !== nf).map((f) => "/" + pageKey(f))
  )
  for (const p of want)
    if (!got.has(p))
      fail(
        smPath,
        `missing <loc> for ${p}`,
        "add the route to routes in src/lib/seo.ts"
      )
  for (const p of got)
    if (!want.has(p))
      fail(
        smPath,
        `<loc> ${p} has no prerendered page`,
        "remove it from sitemap generation or prerender the page"
      )
}

// Budgets
const gz = (f) => gzipSync(readFileSync(f), { level: 9 }).length
const assets = all.filter((f) =>
  f.startsWith(join(dist, "assets") + sep)
)
const sum = (ext) =>
  assets.filter((f) => f.endsWith(ext)).reduce((n, f) => n + gz(f), 0)
const js = sum(".js")
const css = sum(".css")
const pageWeight = (src) => {
  const refs = [
    ...src.matchAll(
      /<(?:script|link)\b[^>]*(?:src|href)="(\/assets\/[^"]+\.js)"/g
    ),
  ].map((m) => join(dist, m[1]))
  return {
    js: [...new Set(refs)].reduce((n, f) => n + gz(f), 0),
    html: gzipSync(src, { level: 9 }).length,
  }
}
let heaviest = { js: 0, html: 0, jsFile: "-", htmlFile: "-" }
for (const [file, src] of html) {
  const w = pageWeight(src)
  if (w.js > heaviest.js) heaviest = { ...heaviest, js: w.js, jsFile: file }
  if (w.html > heaviest.html)
    heaviest = { ...heaviest, html: w.html, htmlFile: file }
}
const over = (used, limitKB, where, fix) => {
  if (used > limitKB * 1024)
    fail(
      where,
      `${(used / 1024).toFixed(1)} KB gzip exceeds ${limitKB} KB`,
      fix
    )
}
over(
  heaviest.js,
  budgets.initialJsGzipKB,
  heaviest.jsFile,
  "load more code on first use (React.lazy), or raise budgets.initialJsGzipKB deliberately"
)
over(
  js,
  budgets.totalJsGzipKB,
  "dist/assets/*.js",
  "drop dependencies, or raise budgets.totalJsGzipKB deliberately"
)
over(
  css,
  budgets.cssGzipKB,
  "dist/assets/*.css",
  "remove unused styles, or raise budgets.cssGzipKB deliberately"
)
over(
  heaviest.html,
  budgets.htmlGzipKB,
  heaviest.htmlFile,
  "trim the page markup or the inlined CSS, or raise budgets.htmlGzipKB deliberately"
)
// Large AVIFs are stored as a grid of 4:2:0 tiles, which needs even dimensions.
// Each "ispe" box holds a width and height after its 4-byte version/flags.
const hasInvalidGrid = (buf) => {
  if (!buf.includes("infe") || !buf.includes("grid")) return false
  for (let i = buf.indexOf("ispe"); i !== -1; i = buf.indexOf("ispe", i + 4))
    if ((buf.readUInt32BE(i + 8) | buf.readUInt32BE(i + 12)) & 1) return true
  return false
}
let maxImg = { size: 0, file: "-" }
for (const f of all.filter((f) => /\.(jpe?g|png|webp|avif|svg)$/i.test(f))) {
  const size = statSync(f).size
  if (size > maxImg.size) maxImg = { size, file: f }
  if (size > budgets.imageRawKB * 1024)
    fail(
      f,
      `${(size / 1024).toFixed(0)} KB exceeds ${budgets.imageRawKB} KB`,
      "resize or recompress the image"
    )
  if (f.endsWith(".avif") && hasInvalidGrid(readFileSync(f)))
    fail(
      f,
      "tiled AVIF with an odd width or height, which browsers render blank",
      "resize it to an even width and height in scripts/images.sh"
    )
}

if (failures.length) {
  console.error(failures.join("\n"))
  console.error(`\ncheck-dist: ${failures.length} failure(s)`)
  process.exit(1)
}
console.log(`check-dist: ${html.size} pages OK`)
console.table([
  {
    budget: `initial JS gzip KB (${heaviest.jsFile})`,
    used: +(heaviest.js / 1024).toFixed(1),
    limit: budgets.initialJsGzipKB,
  },
  {
    budget: "total JS gzip KB",
    used: +(js / 1024).toFixed(1),
    limit: budgets.totalJsGzipKB,
  },
  {
    budget: "CSS gzip KB",
    used: +(css / 1024).toFixed(1),
    limit: budgets.cssGzipKB,
  },
  {
    budget: `HTML gzip KB (${heaviest.htmlFile})`,
    used: +(heaviest.html / 1024).toFixed(1),
    limit: budgets.htmlGzipKB,
  },
  {
    budget: `largest image KB (${maxImg.file})`,
    used: +(maxImg.size / 1024).toFixed(0),
    limit: budgets.imageRawKB,
  },
])
