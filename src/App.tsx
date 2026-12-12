import * as React from "react"
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"

import { Nav } from "@/components/site/Nav"
import { Footer } from "@/components/site/Footer"
import { PrintFilter } from "@/components/site/PrintFilter"
import { routeKeys, routes, type RouteKey } from "@/lib/seo"
import { AboutPage } from "@/pages/AboutPage"
import { AwardsPage } from "@/pages/AwardsPage"
import { GalleryPage } from "@/pages/GalleryPage"
import { InfoPage } from "@/pages/InfoPage"
import { HomePage } from "@/pages/HomePage"
import { JoinPage } from "@/pages/JoinPage"
import { NotFoundPage } from "@/pages/NotFoundPage"
import { PressPage } from "@/pages/PressPage"
import { SponsorsPage } from "@/pages/SponsorsPage"
import { TeamPage } from "@/pages/TeamPage"

const pages: Record<RouteKey, React.ComponentType> = {
  home: HomePage,
  about: AboutPage,
  team: TeamPage,
  press: PressPage,
  sponsors: SponsorsPage,
  gallery: GalleryPage,
  awards: AwardsPage,
  join: JoinPage,
  info: InfoPage,
}

/**
 * Route changes reset the scroll position; a route with a hash
 * (`/about#operations`) scrolls to that element instead. Without this
 * the browser keeps the previous page's offset and a subpage opens
 * halfway down.
 */
function ScrollBehaviour() {
  // A second tap on the same link changes the location key, not the URL.
  const { hash, key } = useLocation()

  React.useEffect(() => {
    if (hash) {
      // Fragments are IDs, not CSS selectors. Retry after cross-page mounts.
      const scroll = () => {
        const target = document.getElementById(hash.slice(1))
        if (target) target.scrollIntoView({ block: "start" })
        else window.scrollTo(0, 0)
      }
      scroll()
      const id = window.requestAnimationFrame(scroll)
      return () => window.cancelAnimationFrame(id)
    }
    window.scrollTo(0, 0)
  }, [key, hash])

  return null
}

/**
 * Everything inside the router. Shared by the browser entry (wrapped
 * in BrowserRouter) and the build-time prerender (wrapped in a
 * StaticRouter per route), so both render the identical tree.
 */
export function AppShell() {
  return (
    <>
      <ScrollBehaviour />
      <PrintFilter />
      <div className="flex min-h-svh flex-col">
        <Nav />
        <main className="flex-1">
          <Routes>
            {routeKeys.map((key) => {
              const Page = pages[key]
              return (
                <Route key={key} path={routes[key].path} element={<Page />} />
              )
            })}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
