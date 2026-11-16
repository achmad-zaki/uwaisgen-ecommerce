import * as React from "react";
import { RiHeartLine, RiHeartFill } from "@remixicon/react";
import { useWishlistStore } from "~/stores/wishlist-store";
import { useHydratedStore } from "~/stores/use-hydrated-store";
import type { Product } from "~/types/product";
import { cn } from "~/lib/utils";

interface WishlistButtonProps {
  product: Product;
  size?: "sm" | "default" | "lg";
  variant?: "floating" | "button";
  className?: string;
}

export function WishlistButton({
  product,
  size = "default",
  variant = "floating",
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
    lg: "size-5.5",
  };

  const baseVariantClasses = {
    floating:
      "rounded-full bg-white/90 backdrop-blur-xs text-foreground hover:scale-105 hover:bg-white shadow-xs",
    button: cn(
      "rounded-lg border bg-card text-foreground transition-all duration-200 shadow-2xs",
      isInWishlist
        ? "border-rose-200 bg-rose-50/60 text-rose-600 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-400"
        : "border-border hover:bg-muted hover:text-foreground active:bg-muted/80"
    ),
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title={isInWishlist ? "Hapus dari Wishlist" : "Tambah ke Wishlist"}
      aria-label={
        isInWishlist
          ? `Hapus ${product.name} dari wishlist`
          : `Tambahkan ${product.name} ke wishlist`
      }
      className={cn(
        "inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 shrink-0",
        sizeClasses[size],
        baseVariantClasses[variant],
        className
      )}
    >
      {isInWishlist ? (
        <RiHeartFill className={cn(iconSizes[size], "text-red-500 animate-in zoom-in-75 duration-200")} />
      ) : (
        <RiHeartLine className={cn(iconSizes[size], "text-foreground/70 hover:text-red-500 transition-colors")} />
      )}
    </button>
  );
}

