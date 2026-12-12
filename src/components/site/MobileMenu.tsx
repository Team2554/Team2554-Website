import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { nav } from "@/data/site"
import { AppLink } from "@/components/site/AppLink"

export function MobileMenu({
  open,
  onOpenChange,
  isCurrent,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  isCurrent: (href: string) => boolean
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>The Warhawks</SheetTitle>
        </SheetHeader>
        {/* The panel outlives a client-side navigation, so every item closes it. */}
        <nav className="flex flex-col gap-1 px-4">
          {nav.map((item) => (
            <SheetClose
              nativeButton={false}
              key={item.href}
              render={
                <AppLink
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className={cn(
                    "border-b py-3 font-bold text-team-text hover:text-foreground",
                    isCurrent(item.href) &&
                      "text-foreground underline decoration-gold decoration-2 underline-offset-4"
                  )}
                />
              }
            >
              {item.label}
            </SheetClose>
          ))}
          <SheetClose
            nativeButton={false}
            render={
              <Button
                size="lg"
                className="mt-4"
                nativeButton={false}
                render={<AppLink href="/join" />}
              />
            }
          >
            Join the team
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
