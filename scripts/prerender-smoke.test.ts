import { readFile } from "node:fs/promises"
import path from "node:path"
import { describe, expect, it } from "vitest"

const dist = path.resolve("dist")

describe("prerendered site smoke test", () => {
  it("writes visible content and a title for every sitemap route", async () => {
    const sitemap = await readFile(path.join(dist, "sitemap.xml"), "utf8")
    const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      ([, loc]) => new URL(loc).pathname
    )

    expect(paths.length).toBeGreaterThan(0)

    for (const route of paths) {
      const file =
        route === "/"
          ? path.join(dist, "index.html")
          : path.join(dist, route.slice(1), "index.html")
      const html = await readFile(file, "utf8")
      const rootIndex = html.indexOf('<div id="root">')

      expect(html, `${route} should have a title`).toMatch(
        /<title>[^<]+<\/title>/
      )
      expect(rootIndex, `${route} should have a root element`).toBeGreaterThan(
        -1
      )
      expect(
        html.indexOf("<main", rootIndex),
        `${route} should have server-rendered content`
      ).toBeGreaterThan(rootIndex)
      expect(
        [...html.matchAll(/<h1\b/g)],
        `${route} heading count`
      ).toHaveLength(1)
    }
  })

  it("writes the not-found page with noindex metadata", async () => {
    const html = await readFile(path.join(dist, "404.html"), "utf8")

    expect(html).toMatch(/<meta name="robots" content="noindex, follow"/)
    expect(html).toMatch(/<div id="root">[\s\S]*?<h1\b/)
  })
})
