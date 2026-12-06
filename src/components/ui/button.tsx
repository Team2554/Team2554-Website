import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// One shape (pill), one hover/press motion, three sizes. DESIGN.md, "Buttons".
// Every button-like element on the site goes through this: use
// `render={<Link />}` / `render={<a />}` for links, never hand-rolled classes.
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,scale] duration-150 ease-site outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:scale-[0.96] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg[data-icon=inline-end]]:opacity-60",
  {
    variants: {
      variant: {
        // Light primary: the default action.
        default: "bg-primary text-primary-foreground hover:bg-primary/85",
        // Team green: identity actions (Join). White label is AA on --team.
        team: "bg-team text-white hover:bg-team-hover",
        // Dark hairline: the secondary half of a matched pair.
        secondary:
          "border-border bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_6%)]",
        ghost:
          "text-muted-foreground hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground",
        link: "rounded-none text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 gap-1.5 px-3.5 has-data-[icon=inline-end]:pr-3",
        default: "h-10 gap-2 px-5 has-data-[icon=inline-end]:pr-4",
        // 44px: the touch-target floor, used for page-level CTAs.
        lg: "h-11 gap-2 px-6 has-data-[icon=inline-end]:pr-5",
        icon: "size-10",
        "icon-sm": "size-8 [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
