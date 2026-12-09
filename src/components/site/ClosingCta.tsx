import { ArrowRight, ArrowUpRight } from "lucide-react"

import { AppLink } from "@/components/site/AppLink"
import { Reveal } from "@/components/site/Reveal"
import { Button } from "@/components/ui/button"
import type { Href } from "@/lib/seo"
import { cn, isRoute } from "@/lib/utils"

type CtaAction = { label: string; href: Href }

function CtaButton({
  action,
  variant,
}: {
  action: CtaAction
  variant?: "secondary"
}) {
  // DESIGN.md, Buttons: internal destinations take ArrowRight, anything
  // that leaves the page (web link, mailto, file) takes ArrowUpRight.
  const Icon = isRoute(action.href) ? ArrowRight : ArrowUpRight
  return (
    <Button
      size="lg"
      variant={variant}
      nativeButton={false}
      render={<AppLink href={action.href} />}
    >
      {action.label}
      <Icon data-icon="inline-end" />
    </Button>
  )
}

/**
 * The closing ask every page ends on: a two-line .cta-display over the
 * team-green backglow and a matched pair of pills. Sits inside the
 * caller's container.
 */
export function ClosingCta({
  lines,
  primary,
  secondary,
  className,
}: {
  lines: [string, string]
  primary: CtaAction
  secondary: CtaAction
  className?: string
}) {
  return (
    <Reveal className={cn("relative py-24 text-center sm:py-40", className)}>
      <div
        aria-hidden
        className="cta-glow pointer-events-none absolute bottom-20 left-1/2 h-64 w-[min(38rem,90%)] -translate-x-1/2 sm:bottom-28"
      />
      <h2 className="cta-display relative mx-auto text-[clamp(1.75rem,3.6vw,2.75rem)]">
        {lines[0]}
        <br />
        {lines[1]}
      </h2>
      <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
        <CtaButton action={primary} />
        <CtaButton action={secondary} variant="secondary" />
      </div>
    </Reveal>
  )
}
