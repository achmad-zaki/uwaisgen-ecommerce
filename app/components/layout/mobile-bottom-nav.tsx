import {
  RiHeartFill,
  RiHeartLine,
  RiHome5Fill,
  RiHome5Line,
  RiShoppingBag3Fill,
  RiShoppingBag3Line,
  RiStore2Fill,
  RiStore2Line,
} from "@remixicon/react";
import { Link, useLocation } from "react-router";
import { useCartStore } from "~/stores/cart-store";
import { useHydratedStore } from "~/stores/use-hydrated-store";
import { useWishlistStore } from "~/stores/wishlist-store";

export function MobileBottomNav() {
  const location = useLocation();
  const cartCount = useHydratedStore(useCartStore, (s) => s.getTotalItems(), 0);
  const wishlistCount = useHydratedStore(useWishlistStore, (s) => s.getTotalItems(), 0);

  const isHome = location.pathname === "/";
  const isShop = location.pathname.startsWith("/products");
  const isWishlist = location.pathname === "/wishlist";
  const isCart = location.pathname === "/cart";

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-border bg-background/95 backdrop-blur-md pb-safe"
      aria-label="Navigasi ponsel"
    >
      <div className="grid grid-cols-4 h-16 items-center">
        {/* Home */}
        <Link
          to="/"
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${isHome ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"
            }`}
        >
          {isHome ? <RiHome5Fill className="size-5" /> : <RiHome5Line className="size-5" />}
          <span className="text-[10px] mt-1">Beranda</span>
        </Link>

        {/* Shop */}
        <Link
          to="/products"
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${isShop ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"
            }`}
        >
          {isShop ? <RiStore2Fill className="size-5" /> : <RiStore2Line className="size-5" />}
          <span className="text-[10px] mt-1">Koleksi</span>
        </Link>

        {/* Wishlist */}
        <Link
          to="/wishlist"
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${isWishlist ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"
            }`}
        >
          <div className="relative">
            {isWishlist ? <RiHeartFill className="size-5" /> : <RiHeartLine className="size-5" />}
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 flex min-w-4 h-4 px-1 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground leading-none">
                {wishlistCount > 9 ? "9+" : wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1">Wishlist</span>
        </Link>

        {/* Cart */}
        <Link
          to="/cart"
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${isCart ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"
            }`}
        >
          <div className="relative">
            {isCart ? <RiShoppingBag3Fill className="size-5" /> : <RiShoppingBag3Line className="size-5" />}
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 flex min-w-4 h-4 px-1 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground leading-none">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1">Keranjang</span>
        </Link>
      </div>
    </nav>
  );
}

