import * as React from "react"
import { Menu } from "lucide-react"
import { Link, useLocation } from "react-router-dom"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { nav } from "@/data/site"
import warhawksLogo from "../../../images/Warhawks.png"

export function Nav() {
  const [scrolled, setScrolled] = React.useState(false)
  const { pathname } = useLocation()

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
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
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src={warhawksLogo}
            alt="The Warhawks — home"
            width={156}
            height={60}
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={cn(
                "eyebrow transition-colors hover:text-foreground",
                isCurrent(item.href) && "text-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
          <Button
            size="sm"
            variant="team"
            nativeButton={false}
            render={<Link to="/join" />}
          >
            Join the team
          </Button>
        </nav>

        <div className="ml-auto lg:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" aria-label="Open menu" />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>The Warhawks</SheetTitle>
              </SheetHeader>
              {/* The panel outlives a client-side navigation, so every item closes it. */}
              <nav className="flex flex-col gap-1 px-4">
                {nav.map((item) => (
                  <SheetClose
                    key={item.href}
                    render={
                      <Link
                        to={item.href}
                        aria-current={isCurrent(item.href) ? "page" : undefined}
                        className={cn(
                          "border-b py-3 text-sm text-muted-foreground transition-colors hover:text-foreground",
                          isCurrent(item.href) && "text-foreground"
                        )}
                      />
                    }
                  >
                    {item.label}
                  </SheetClose>
                ))}
                <SheetClose
                  render={
                    <Button
                      variant="team"
                      size="lg"
                      className="mt-4"
                      nativeButton={false}
                      render={<Link to="/join" />}
                    />
                  }
                >
                  Join the team
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
