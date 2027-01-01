import { describe, expect, it } from "vitest"

import { render, renderNotFound, routeKeys, routes } from "./entry-server"

describe("server-rendered routes", () => {
  for (const key of routeKeys) {
    it(`renders the ${key} page with a heading and title`, () => {
      const { html, head } = render(key)

      expect(html).toContain("<main")
      expect([...html.matchAll(/<h1\b/g)]).toHaveLength(1)
      expect(head).toContain(
        `<title>${routes[key].title.replaceAll("&", "&amp;")}</title>`
      )
    })
  }

  it("renders the not-found page", () => {
    const { html, head } = renderNotFound()

    expect(html).toContain("<main")
    expect([...html.matchAll(/<h1\b/g)]).toHaveLength(1)
    expect(head).toContain("<title>Page not found")
  })
})
