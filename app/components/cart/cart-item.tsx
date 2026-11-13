import { Link } from "react-router";
import { RiDeleteBinLine } from "@remixicon/react";
import type { CartItem as CartItemType } from "~/types/cart";
import { formatIDR } from "~/lib/format";
import { QuantitySelector } from "~/components/common/quantity-selector";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const lineSubtotal = item.price * item.quantity;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-5 border-b border-border/80">
      {/* Product Image & Info */}
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <Link
          to={`/products/${item.slug}`}
          className="relative aspect-[4/5] w-20 sm:w-24 shrink-0 overflow-hidden rounded-md border border-border bg-secondary/40 shadow-xs"
        >
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover object-center"
          />
        </Link>

        <div className="flex flex-col space-y-1 min-w-0">
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-sans">
            {item.categoryName}
          </span>
          <h3 className="font-sans text-sm sm:text-base font-medium text-foreground truncate hover:text-primary transition-colors">
            <Link to={`/products/${item.slug}`}>{item.name}</Link>
          </h3>

          {item.selectedColor && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span
                className="size-2.5 rounded-full border border-black/20"
                style={{ backgroundColor: item.selectedColor.hex }}
              />
              <span>{item.selectedColor.name}</span>
            </div>
          )}

          <span className="text-xs font-medium text-muted-foreground sm:hidden pt-0.5">
            Satuan: {formatIDR(item.price)}
          </span>
        </div>
      </div>

      {/* Quantity & Price Controls */}
      <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto pt-2 sm:pt-0">
        <QuantitySelector
          quantity={item.quantity}
          onQuantityChange={(qty) => onUpdateQuantity(item.id, qty)}
          min={1}
          max={10}
          size="sm"
        />

        <div className="text-right min-w-[100px]">
          <span className="block text-sm sm:text-base font-semibold text-foreground">
            {formatIDR(lineSubtotal)}
          </span>
          <span className="hidden sm:block text-[11px] text-muted-foreground">
            {formatIDR(item.price)} per pcs
          </span>
        </div>

        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label={`Hapus ${item.name} dari keranjang`}
          className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RiDeleteBinLine className="size-4" />
        </button>
      </div>
    </div>
  );
}

