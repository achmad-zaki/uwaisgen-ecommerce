import * as React from "react";
import { RiHeartLine, RiHeartFill } from "@remixicon/react";
import { useWishlistStore } from "~/stores/wishlist-store";
import { useHydratedStore } from "~/stores/use-hydrated-store";
import type { Product } from "~/types/product";
import { cn } from "~/lib/utils";

interface WishlistButtonProps {
  product: Product;
  size?: "sm" | "default" | "lg";
  className?: string;
}

export function WishlistButton({
  product,
  size = "default",
  className,
}: WishlistButtonProps) {
  const toggleItem = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useHydratedStore(
    useWishlistStore,
    (s) => s.isInWishlist(product.id),
    false
  );

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
  };

  const sizeClasses = {
    sm: "size-9 min-w-[36px] min-h-[36px]",
    default: "size-11 min-w-[44px] min-h-[44px]",
    lg: "size-12 min-w-[48px] min-h-[48px]",
  };

  const iconSizes = {
    sm: "size-4",
    default: "size-5",
    lg: "size-6",
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={
        isInWishlist
          ? `Hapus ${product.name} dari wishlist`
          : `Tambahkan ${product.name} ke wishlist`
      }
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-white/90 backdrop-blur-xs text-foreground transition-all duration-200 hover:scale-105 hover:bg-white shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95",
        sizeClasses[size],
        className
      )}
    >
      {isInWishlist ? (
        <RiHeartFill className={cn(iconSizes[size], "text-primary animate-in zoom-in-75 duration-200")} />
      ) : (
        <RiHeartLine className={cn(iconSizes[size], "text-foreground/80 hover:text-primary transition-colors")} />
      )}
    </button>
  );
}

