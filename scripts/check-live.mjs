// After a deploy: every sitemap URL answers 200 on the live origin,
// an unknown path answers 404, and the script the HTML references
// exists. Usage: node scripts/check-live.mjs <origin>

import { readFile } from "node:fs/promises"

const origin = process.argv[2]?.replace(/\/$/, "")
if (!origin) throw new Error("usage: node scripts/check-live.mjs <origin>")

const sitemap = await readFile(
  new URL("../dist/sitemap.xml", import.meta.url),
  "utf8"
)
const index = await readFile(
  new URL("../dist/index.html", import.meta.url),
  "utf8"
)

const paths = [
  ...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g),
].map((m) => m[1])
const script = index.match(/<script type="module"[^>]*src="([^"]+)"/)?.[1]
if (!script) throw new Error("dist/index.html: no module script")

const checks = [
  ...paths.map((path) => ({ path, status: 200 })),
  { path: "/__no-such-page__", status: 404 },
  { path: script, status: 200 },
]

const failures = []
for (const { path, status } of checks) {
  const res = await fetch(origin + path, { redirect: "follow" })
  if (res.status !== status) {
    failures.push(
      `${origin}${path}: got ${res.status}, expected ${status} — check the deploy and the host's cleanUrls/404 config`
    )
  }
}

if (failures.length) {
  console.error(failures.join("\n"))
  process.exit(1)
}
console.log(
  `check-live: ${checks.length} URLs on ${origin} answered as expected`
)
