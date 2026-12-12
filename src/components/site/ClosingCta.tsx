import { ArrowRight, ArrowUpRight } from "lucide-react"

import { AppLink } from "@/components/site/AppLink"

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
    <div className={cn("py-16 text-center", className)}>
      <h2 className="cta-display relative mx-auto text-display">
        {lines[0]}
        <br />
        {lines[1]}
      </h2>
      <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
        <CtaButton action={primary} />
        <CtaButton action={secondary} variant="secondary" />
      </div>
    </div>
  )
}
