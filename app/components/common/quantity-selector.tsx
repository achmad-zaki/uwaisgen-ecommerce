import { RiSubtractLine, RiAddLine } from "@remixicon/react";
import { cn } from "~/lib/utils";

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (qty: number) => void;
  min?: number;
  max?: number;
  className?: string;
  size?: "default" | "sm";
}

export function QuantitySelector({
  quantity,
  onQuantityChange,
  min = 1,
  max = 99,
  className,
  size = "default",
}: QuantitySelectorProps) {
  const handleDecrement = () => {
    if (quantity > min) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < max) {
      onQuantityChange(quantity + 1);
    }
  };

  const isSmall = size === "sm";

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-card",
        isSmall ? "h-9" : "h-11 min-h-[44px]",
        className
      )}
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className={cn(
          "inline-flex items-center justify-center text-foreground hover:bg-muted transition-colors disabled:opacity-40 disabled:pointer-events-none rounded-l-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isSmall ? "size-9" : "size-11 min-w-[44px] min-h-[44px]"
        )}
      >
        <RiSubtractLine className={isSmall ? "size-3.5" : "size-4"} />
      </button>

      <span
        className={cn(
          "flex items-center justify-center font-medium text-foreground select-none tabular-nums text-center",
          isSmall ? "w-9 text-xs" : "w-12 text-sm"
        )}
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={handleIncrement}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className={cn(
          "inline-flex items-center justify-center text-foreground hover:bg-muted transition-colors disabled:opacity-40 disabled:pointer-events-none rounded-r-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isSmall ? "size-9" : "size-11 min-w-[44px] min-h-[44px]"
        )}
      >
        <RiAddLine className={isSmall ? "size-3.5" : "size-4"} />
      </button>
    </div>
  );
}

