// Build-time prerender.
//
// Runs after `vite build` (client) and `vite build --ssr` (server):
//   1. loads dist/index.html - the client template with hashed assets
//   2. renders every route through src/entry-server.tsx
//   3. writes dist/<route>/index.html with the markup in #root and the
//      route's title/description/canonical/OG/JSON-LD in <head>
//   4. writes 404.html from the not-found page
//   5. writes sitemap.xml from the same route table
//   6. rewrites the Awards, Executive board, Sponsors and Press sections of
//      llms.txt from src/data/site.ts, so the AI-facing copy can't drift
//
// Hosts serve the matching file for each route (/about returns
// dist/about/index.html) and 404.html, with a 404 status, for anything else.

import { mkdir, readFile, rm, writeFile } from "node:fs/promises"
import { execFileSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
const serverDir = path.join(dist, "server")

// The stylesheet is small enough to inline, which saves a render-blocking
// round trip; the body font is preloaded so text paints in Barlow at once.
const shell = await readFile(path.join(dist, "index.html"), "utf8")
const cssHref = shell.match(
  /<link rel="stylesheet" crossorigin href="([^"]+)">/
)?.[1]
if (!cssHref) throw new Error("dist/index.html: no stylesheet link to inline")
const css = await readFile(path.join(dist, cssHref), "utf8")
const font = css.match(
  /url\((\/assets\/barlow-latin-400-normal-[^)]+\.woff2)\)/
)?.[1]
if (!font) throw new Error(`${cssHref}: no Barlow latin font to preload`)
// The shell is shared with development. Derive browser chrome from the inlined team token.
const teamColor = css.match(/--team:\s*(#[a-f\d]{6})/i)?.[1]
if (!teamColor) throw new Error("Missing team surface colour")
const template = shell
  .replaceAll(" \u2014 ", " - ")
  .replace(
    'name="color-scheme" content="dark"',
    'name="color-scheme" content="light"'
  )
  .replace(/(name="theme-color" content=")[^"]+/, `$1${teamColor}`)
  .replace(
    `<link rel="stylesheet" crossorigin href="${cssHref}">`,
    () =>
      `<link rel="preload" as="font" type="font/woff2" crossorigin href="${font}">\n    <style>${css}</style>`
  )
const {
  render,
  renderNotFound,
  routeKeys,
  routes,
  site,
  awards,
  board,
  sponsors,
  press,
  currentSeason,
  spellCount,
} = await import(pathToFileURL(path.join(serverDir, "entry-server.js")).href)

const today = new Date().toISOString().slice(0, 10)

// lastmod should be when the content last changed, not the build date:
// crawlers learn to ignore a lastmod that moves on every deploy. Use the
// newest commit touching the route's page or the shared content files;
// fall back to today where history is unavailable (shallow CI clone).
// Pages live at src/pages/<Key>Page.tsx, keyed like the route table.
const pageFile = (key) => `${key[0].toUpperCase()}${key.slice(1)}Page`
function lastmod(key) {
  try {
    const out = execFileSync(
      "git",
      [
        "log",
        "-1",
        "--format=%cs",
        "--",
        `src/pages/${pageFile(key)}.tsx`,
        "src/data",
      ],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim()
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : today
  } catch {
    return today
  }
}

for (const key of routeKeys) {
  const { html, head } = render(key)
  const page = template
    .replace("<!--seo-head-->", () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)

  const route = routes[key].path
  const outDir = route === "/" ? dist : path.join(dist, route.slice(1))
  await mkdir(outDir, { recursive: true })
  await writeFile(path.join(outDir, "index.html"), page)
  // Also as a flat file: Vercel's cleanUrls serves /about from about.html
  // (and redirects /about.html to /about); the directory form covers
  // hosts that resolve /about to about/index.html instead.
  if (route !== "/")
    await writeFile(path.join(dist, route.slice(1) + ".html"), page)
  console.log(
    `prerendered ${route.padEnd(10)} → ${path.relative(root, path.join(outDir, "index.html"))}`
  )
}

// The 404 page: noindex, and a head with no canonical, Open Graph or
// JSON-LD, so it can never be indexed or name another URL as its own.
const notFound = renderNotFound()
const notFoundPage = template
  .replace("<!--seo-head-->", () => notFound.head)
  .replace(
    '<div id="root"></div>',
    () => `<div id="root">${notFound.html}</div>`
  )
  .replace(
    /<meta name="robots" content="[^"]*" \/>/,
    '<meta name="robots" content="noindex, follow" />'
  )
await writeFile(path.join(dist, "404.html"), notFoundPage)
console.log("prerendered 404       → dist/404.html")

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routeKeys
  .map((key) => {
    const r = routes[key]
    const loc = `${site.url}${r.path}`
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod(key)}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
${
  // The same preview photo on every URL says nothing; list it once.
  r.path === "/"
    ? `    <image:image>
      <image:loc>${site.url}${site.ogImagePath}</image:loc>
    </image:image>
`
    : ""
}  </url>`
  })
  .join("\n")}
</urlset>
`
await writeFile(path.join(dist, "sitemap.xml"), sitemap)
console.log("wrote sitemap.xml")

// The SSR bundle is a build tool, not a deliverable.
await rm(serverDir, { recursive: true, force: true })

// These llms.txt sections are generated, not hand-kept: each one is replaced
// from its heading to the next "## " line.
const sections = {
  Awards: [
    `## Awards (${awards.at(-1).year}–${awards[0].year}, ${awards.length} entries)`,
    "",
    ...awards.map(
      (a) =>
        // Some award names carry their own em dash; a comma keeps the
        // "award - event" split unambiguous
        `- ${a.year}: ${a.name.replaceAll(" \u2014 ", ", ")}${a.person ? ` (${a.person})` : ""} - ${a.event}`
    ),
    "",
  ],
  "Executive board": [
    `## Executive board (${currentSeason}-${currentSeason + 1})`,
    "",
    ...board.flatMap((g) => [
      `${g.group}:`,
      ...g.members.map((m) => `- ${m.name} - ${m.role}`),
      "",
    ]),
  ],
  Sponsors: [
    "## Sponsors",
    "",
    `${spellCount(sponsors.length)} companies and neighbors funding the engineers, the builders, and the marketers of the future:`,
    "",
    ...sponsors.map((s) => `- ${s.name} - ${s.blurb}`),
    "",
  ],
  Press: [
    "## Press",
    "",
    ...press.map(
      (p) =>
        `- ${p.year ? `${p.year} - ` : ""}${p.outlet}, "${p.title.replaceAll('"', "'")}"${p.date ? ` (${p.date})` : ""}: ${p.summary}${p.href ? ` ${p.href}` : ""}`
    ),
    "",
  ],
}

async function spliceSection(file, heading, lines) {
  const full = path.join(dist, file)
  const all = (await readFile(full, "utf8")).split("\n")
  const start = all.findIndex((l) => l === `## ${heading}`)
  if (start === -1) throw new Error(`no "## ${heading}" section in ${file}`)
  let end = all.findIndex((l, i) => i > start && l.startsWith("## "))
  if (end === -1) end = all.length
  all.splice(start, end - start, ...lines)
  await writeFile(full, all.join("\n"))
}
for (const [heading, lines] of Object.entries(sections)) {
  await spliceSection("llms.txt", heading, lines)
}
console.log(`wrote ${Object.keys(sections).join(", ")} into llms.txt`)
