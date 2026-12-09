import { renderToString } from "react-dom/server"
import { StaticRouter } from "react-router-dom"

import { AppShell } from "./App"
import { awards, board, currentSeason, press, sponsors } from "./data/site"
import { spellCount } from "./lib/utils"
import {
  SITE_URL,
  OG_IMAGE,
  headTags,
  notFoundHead,
  routes,
  type RouteKey,
} from "./lib/seo"

/**
 * Build-time prerender entry. `scripts/prerender.mjs` calls `render`
 * once per route and writes the result into dist/<route>/index.html,
 * so every page ships as real HTML: crawlers, AI bots, link
 * unfurlers, and visitors with slow connections all get the content
 * before a byte of JavaScript runs. The client then hydrates it.
 */
export function render(key: RouteKey) {
  const html = renderToString(
    <StaticRouter location={routes[key].path}>
      <AppShell />
    </StaticRouter>
  )
  return { html, head: headTags(key) }
}

/** The 404 page: StaticRouter at an unknown path lands on the `*` route. */
export function renderNotFound() {
  const html = renderToString(
    <StaticRouter location="/404">
      <AppShell />
    </StaticRouter>
  )
  return { html, head: notFoundHead() }
}

export const routeKeys = Object.keys(routes) as RouteKey[]
export { routes, awards, board, sponsors, press, currentSeason, spellCount }
export const site = { url: SITE_URL, ogImagePath: OG_IMAGE.path }
