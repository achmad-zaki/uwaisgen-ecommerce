import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "~/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary-600",
        secondary:
          "bg-secondary text-secondary-foreground border border-border/40 hover:bg-muted",
        outline:
          "border border-border text-foreground hover:bg-muted/50",
        destructive:
          "bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90",
        // UwaisGen brand badges
        teal:
          "bg-primary-50 text-primary-700 border border-primary-200/60",
        tan:
          "bg-[color-mix(in_srgb,var(--color-woven-tan),white_85%)] text-[color-mix(in_srgb,var(--color-woven-tan),black_25%)] border border-[color-mix(in_srgb,var(--color-woven-tan),white_60%)]",
        soldout:
          "bg-muted text-muted-foreground border border-border",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

