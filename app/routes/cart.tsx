import { Link } from "react-router";
import type { Route } from "./+types/cart";
import { RiShoppingBag3Line, RiArrowRightSLine, RiDeleteBinLine } from "@remixicon/react";
import { PageContainer } from "~/components/layout/page-container";
import { CartItem } from "~/components/cart/cart-item";
import { CartSummary } from "~/components/cart/cart-summary";
import { EmptyState } from "~/components/common/empty-state";
import { useCartStore } from "~/stores/cart-store";
import { useHydratedStore } from "~/stores/use-hydrated-store";
import { siteConfig } from "~/config/site";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Shopping Bag — ${siteConfig.name}` },
    {
      name: "description",
      content: "Review your selected handcrafted bags and wallets before ordering directly via WhatsApp.",
    },
  ];
}

export default function CartPage() {
  const items = useHydratedStore(useCartStore, (s) => s.items, []);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="py-8 sm:py-12 bg-background min-h-[70vh]">
      <PageContainer>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground font-sans">
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <RiArrowRightSLine className="size-3.5 text-muted-foreground/60" />
          <span className="text-foreground font-medium">Shopping Bag</span>
        </nav>

        {/* Page Header */}
        <div className="mb-8 border-b border-border/70 pb-6">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary block mb-2 font-sans">
            YOUR SELECTION
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
              Shopping Bag
            </h1>
            {items.length > 0 && (
              <span className="text-sm text-muted-foreground">
                {totalItems} {totalItems === 1 ? "item" : "items"} ready for WhatsApp order
              </span>
            )}
          </div>
        </div>

        {/* Cart Content */}
        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Items List */}
            <div className="lg:col-span-8 rounded-xl border border-border bg-card p-6 shadow-2xs">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <h2 className="font-serif text-lg font-medium text-foreground">
                  Bag Items ({totalItems})
                </h2>
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
                >
                  <RiDeleteBinLine className="size-3.5" />
                  <span>Clear Bag</span>
                </button>
              </div>

              <div className="divide-y divide-border/60">
                {items.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            </div>

            {/* Cart Summary Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <CartSummary
                items={items}
                totalItems={totalItems}
                subtotal={subtotal}
              />
            </div>
          </div>
        ) : (
          <EmptyState
            icon={<RiShoppingBag3Line className="size-8" />}
            title="Your bag is waiting for something special."
            description="Explore our collection of handcrafted Balinese bags and wallets made from authentic Endek, natural jute, and genuine leather."
            actionText="Explore Collection"
            actionHref="/products"
          />
        )}
      </PageContainer>
    </div>
  );
}

