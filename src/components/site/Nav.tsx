import * as React from "react"
import { Menu } from "lucide-react"
import { useLocation } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { nav } from "@/data/site"
import warhawksLogo from "../../../images/Warhawks.png"
import { AppLink } from "@/components/site/AppLink"

// The dialog code stays out of the main bundle; it loads after hydration
// on screens that show the menu button.
const loadMobileMenu = () =>
  import("./MobileMenu").then((m) => ({ default: m.MobileMenu }))
const MobileMenu = React.lazy(loadMobileMenu)

export function Nav() {
  const [scrolled, setScrolled] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [menuLoaded, setMenuLoaded] = React.useState(false)
  const { pathname } = useLocation()

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    if (window.matchMedia("(width < 64rem)").matches) void loadMobileMenu()
  }, [])

  const current = pathname.replace(/\/+$/, "") || "/"
  const isCurrent = (href: string) => current === href

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-200",
        scrolled
          ? "border-b bg-background/80 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-6">
        <AppLink href="/" className="flex shrink-0 items-center">
          <img
            src={warhawksLogo}
            alt="The Warhawks — home"
            width={156}
            height={60}
            className="h-10 w-auto object-contain"
          />
        </AppLink>

        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <AppLink
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={cn(
                "eyebrow transition-colors hover:text-foreground",
                isCurrent(item.href) &&
                  "text-foreground underline decoration-team-text decoration-2 underline-offset-8"
              )}
            >
              {item.label}
            </AppLink>
          ))}
          <Button
            size="sm"
            variant="team"
            nativeButton={false}
            render={<AppLink href="/join" />}
          >
            Join the team
          </Button>
        </nav>

        <div className="ml-auto lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuLoaded(true)
              setMenuOpen(true)
            }}
          >
            <Menu />
          </Button>
          {menuLoaded && (
            <React.Suspense fallback={null}>
              <MobileMenu
                open={menuOpen}
                onOpenChange={setMenuOpen}
                isCurrent={isCurrent}
              />
            </React.Suspense>
          )}
        </div>
      </div>
    </header>
  )
}
