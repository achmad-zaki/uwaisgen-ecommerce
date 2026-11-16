import { RiSubtractLine, RiAddLine } from "@remixicon/react";
import { cn } from "~/lib/utils";

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (qty: number) => void;
  min?: number;
  max?: number;
  className?: string;
  size?: "sm" | "default" | "lg";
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
  const isLarge = size === "lg";

  return (
    <div
      className={cn(
        "inline-flex items-center border border-border bg-card shadow-2xs",
        isSmall
          ? "h-9 rounded-md"
          : isLarge
          ? "h-12 min-h-[48px] rounded-lg"
          : "h-11 min-h-[44px] rounded-md",
        className
      )}
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= min}
        aria-label="Kurangi jumlah"
        className={cn(
          "inline-flex items-center justify-center text-foreground hover:bg-muted active:bg-muted/80 transition-colors disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isSmall
            ? "size-9 rounded-l-md"
            : isLarge
            ? "size-12 min-w-[48px] min-h-[48px] rounded-l-lg"
            : "size-11 min-w-[44px] min-h-[44px] rounded-l-md"
        )}
      >
        <RiSubtractLine className={isSmall ? "size-3.5" : isLarge ? "size-4.5" : "size-4"} />
      </button>

      <span
        className={cn(
          "flex items-center justify-center font-medium text-foreground select-none tabular-nums text-center",
          isSmall ? "w-8 text-xs" : isLarge ? "w-12 text-base font-semibold" : "w-10 text-sm"
        )}
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={handleIncrement}
        disabled={quantity >= max}
        aria-label="Tambah jumlah"
        className={cn(
          "inline-flex items-center justify-center text-foreground hover:bg-muted active:bg-muted/80 transition-colors disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isSmall
            ? "size-9 rounded-r-md"
            : isLarge
            ? "size-12 min-w-[48px] min-h-[48px] rounded-r-lg"
            : "size-11 min-w-[44px] min-h-[44px] rounded-r-md"
        )}
      >
        <RiAddLine className={isSmall ? "size-3.5" : isLarge ? "size-4.5" : "size-4"} />
      </button>
    </div>
  );
}

