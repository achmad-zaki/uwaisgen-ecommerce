import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary-600 active:bg-primary-700",
        outline:
          "border-border bg-transparent text-foreground shadow-xs hover:bg-muted hover:text-foreground active:bg-muted/80",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)] active:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_10%)]",
        ghost:
          "hover:bg-muted hover:text-foreground active:bg-muted/80",
        destructive:
          "bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90 active:bg-destructive/95 focus-visible:ring-destructive/20",
        link:
          "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-11 min-h-[44px] px-5 py-2.5 text-sm gap-2 rounded-md in-data-[slot=button-group]:rounded-md",
        sm:
          "h-9 min-h-[36px] px-3.5 py-1.5 text-xs gap-1.5 rounded-md in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-4",
        lg:
          "h-12 min-h-[48px] px-6 py-3 text-base gap-2.5 rounded-md in-data-[slot=button-group]:rounded-md",
        icon:
          "size-11 min-w-[44px] min-h-[44px] rounded-md in-data-[slot=button-group]:rounded-md",
        "icon-sm":
          "size-9 rounded-md in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-4",
        "icon-lg":
          "size-12 rounded-md in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
