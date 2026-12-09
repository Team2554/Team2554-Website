import * as React from "react"

import { headMeta, jsonLdString, routes, type RouteKey } from "@/lib/seo"

/**
 * Keeps <head> in step with the current route on the client.
 *
 * The prerender writes the same tags (`headMeta`) into each page's
 * static HTML, so a crawler never depends on this running. This only
 * matters after a client-side navigation, where the document head
 * would otherwise still describe the page the visitor arrived on. It
 * renders nothing.
 */
export function Seo({ page }: { page: RouteKey }) {
  React.useEffect(() => {
    document.title = routes[page].title

    for (const { tag, attrs } of headMeta(page)) {
      // The first attribute (name, property or rel) identifies the tag.
      const [idKey, idValue] = Object.entries(attrs)[0]
      let el = document.head.querySelector<HTMLElement>(
        `${tag}[${idKey}="${idValue}"]`
      )
      if (!el) {
        el = document.createElement(tag)
        document.head.appendChild(el)
      }
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
    }

    let ld = document.getElementById("ld-json")
    if (!ld) {
      ld = document.createElement("script")
      ld.id = "ld-json"
      ld.setAttribute("type", "application/ld+json")
      document.head.appendChild(ld)
    }
    ld.textContent = jsonLdString(page)
  }, [page])

  return null
}
