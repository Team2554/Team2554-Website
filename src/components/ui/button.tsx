import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Square programme controls. Link buttons render through AppLink.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 border-2 border-transparent text-base leading-tight font-extrabold select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-team text-team-foreground hover:bg-team-hover",
        secondary: "border-team text-team-text hover:bg-muted",
        gold: "bg-gold text-foreground hover:bg-background hover:text-team-text",
        outline:
          "border-current text-team-foreground hover:bg-background hover:text-team-text",
        ghost: "hover:bg-muted aria-expanded:bg-muted",
        photo: "bg-background text-foreground hover:bg-gold",
        view: "border-0 font-bold hover:bg-muted aria-pressed:bg-team aria-pressed:text-team-foreground",
      },
      size: {
        sm: "min-h-11 px-4 lg:px-8",
        default: "min-h-11 px-4",
        lg: "program-button",
        view: "min-h-11 flex-auto px-1 sm:px-4",
        icon: "size-11",
        "icon-sm": "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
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

export { Button }
