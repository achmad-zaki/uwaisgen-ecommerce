import { formatIDR } from "~/lib/format";
import { cn } from "~/lib/utils";

interface ProductPriceProps {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "default" | "lg";
  className?: string;
}

export function ProductPrice({
  price,
  compareAtPrice,
  size = "default",
  className,
}: ProductPriceProps) {
  const isDiscounted = compareAtPrice && compareAtPrice > price;

  const sizeClasses = {
    sm: "text-xs sm:text-sm font-medium",
    default: "text-sm sm:text-base font-medium",
    lg: "text-lg sm:text-xl font-semibold",
  };

  return (
    <div className={cn("flex items-center gap-2 flex-wrap", className)}>
      <span className={cn(sizeClasses[size], "text-foreground")}>
        {formatIDR(price)}
      </span>

      {isDiscounted && (
        <span
          className={cn(
            size === "lg" ? "text-sm sm:text-base" : "text-xs",
            "text-muted-foreground line-through decoration-muted-foreground/60"
          )}
        >
          {formatIDR(compareAtPrice)}
        </span>
      )}
    </div>
  );
}

