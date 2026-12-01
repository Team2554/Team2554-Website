import * as React from "react"
import { flushSync } from "react-dom"
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom"

import { Nav } from "@/components/site/Nav"
import { Footer } from "@/components/site/Footer"
import { AboutPage } from "@/pages/AboutPage"
import { AwardsPage } from "@/pages/AwardsPage"
import { GalleryPage } from "@/pages/GalleryPage"
import { InfoPage } from "@/pages/InfoPage"
import { HomePage } from "@/pages/HomePage"
import { JoinPage } from "@/pages/JoinPage"
import { PressPage } from "@/pages/PressPage"
import { SponsorsPage } from "@/pages/SponsorsPage"
import { TeamPage } from "@/pages/TeamPage"

/**
 * Route changes reset the scroll position; a route WITH a hash
 * (`/#sponsors`) scrolls to that element instead. Without this the
 * browser keeps the previous page's offset and a subpage opens
 * halfway down.
 */
function ScrollBehaviour() {
  const { pathname, hash } = useLocation()

  React.useEffect(() => {
    if (hash) {
      // The target may not be mounted on the first frame after a
      // cross-page navigation, so try again once the paint lands.
      const scroll = () => document.querySelector(hash)?.scrollIntoView({ block: "start" })
      scroll()
      const id = window.requestAnimationFrame(scroll)
      return () => window.cancelAnimationFrame(id)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

/**
 * Cross-fades between pages with the View Transitions API where the
 * browser has it. One listener covers every internal link, so pages
 * and components keep using plain <Link>. Without the API, or under
 * prefers-reduced-motion, links behave exactly as before.
 */
function PageTransitions() {
  const navigate = useNavigate()

  React.useEffect(() => {
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return
      const link = (e.target as Element).closest?.("a")
      if (!link || link.target || link.hasAttribute("download")) return
      const url = new URL(link.href, window.location.href)
      // Only page-to-page moves inside the site. Same-page hash jumps
      // and files in public/ (the sponsorship PDF) are left to the browser.
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return

      // preventDefault also tells React Router's own handler to stand down.
      e.preventDefault()
      document.startViewTransition(() => {
        flushSync(() => navigate(url.pathname + url.search + url.hash))
        // Reset scroll inside the transition so the new page is
        // captured from the top, not from the old page's offset.
        if (!url.hash) window.scrollTo(0, 0)
      })
    }

    // Capture phase: this has to run before React's delegated handlers.
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [navigate])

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
      <PageTransitions />
      <div className="flex min-h-svh flex-col">
        <Nav />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/awards" element={<AwardsPage />} />
            <Route path="/join" element={<JoinPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/press" element={<PressPage />} />
            <Route path="/sponsors" element={<SponsorsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/info" element={<InfoPage />} />
            {/* Anything unknown lands on the front page rather than a
                blank screen — this site is small enough not to need a
                dedicated 404. */}
            <Route path="*" element={<Navigate to="/" replace />} />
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

export default App
