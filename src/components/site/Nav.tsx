import * as React from "react"
import { Menu } from "lucide-react"
import { useLocation } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { LOGO } from "@/lib/seo"
import { nav } from "@/data/site"
import { Picture } from "./Picture"
import { AppLink } from "@/components/site/AppLink"

// The dialog code stays out of the main bundle; it loads after hydration
// on screens that show the menu button.
const loadMobileMenu = () =>
  import("./MobileMenu").then((m) => ({ default: m.MobileMenu }))
const MobileMenu = React.lazy(loadMobileMenu)

export function Nav() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [menuLoaded, setMenuLoaded] = React.useState(false)
  const { pathname } = useLocation()

  React.useEffect(() => {
    if (window.matchMedia("(width < 64rem)").matches) void loadMobileMenu()
  }, [])

  const current = pathname.replace(/\/+$/, "") || "/"
  const isCurrent = (href: string) => current === href

  return (
    <header className="mast program-width">
      <AppLink href="/" className="brand">
        <Picture
          src={LOGO.path}
          avif={LOGO.avif}
          sizes={LOGO.sizes}
          alt="Warhawks home"
          width={LOGO.width}
          height={LOGO.height}
        />
      </AppLink>
      <nav aria-label="Main" className="hidden items-center lg:flex">
        {nav.map(({ label, href }) => (
          <AppLink
            key={href}
            href={href}
            aria-current={isCurrent(href) ? "page" : undefined}
          >
            {label}
          </AppLink>
        ))}
      </nav>
      <Button size="sm" nativeButton={false} render={<AppLink href="/join" />}>
        Join
      </Button>
      <div className="lg:hidden">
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
    </header>
  )
}
