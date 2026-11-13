import * as React from "react";
import { Link, useLocation } from "react-router";
import {
  RiMenu3Line,
  RiSearchLine,
  RiHeartLine,
  RiHeartFill,
  RiShoppingBag3Line,
} from "@remixicon/react";
import { siteConfig } from "~/config/site";
import { useCartStore } from "~/stores/cart-store";
import { useWishlistStore } from "~/stores/wishlist-store";
import { useHydratedStore } from "~/stores/use-hydrated-store";
import { MobileMenuDrawer } from "./mobile-menu-drawer";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const cartCount = useHydratedStore(useCartStore, (s) => s.getTotalItems(), 0);
  const wishlistCount = useHydratedStore(useWishlistStore, (s) => s.getTotalItems(), 0);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md transition-all">
        <div className="container-uwais flex h-18 items-center justify-between">
          {/* Mobile Left: Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex size-11 items-center justify-center rounded-md p-2 text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Open mobile menu"
            >
              <RiMenu3Line className="size-6" />
            </button>
          </div>

          {/* Brand Logo */}
          <div className="flex items-center">
            <Link
              to="/"
              className="group flex flex-col items-center lg:items-start text-center lg:text-left transition-opacity hover:opacity-90"
            >
              <span className="font-serif text-2xl font-semibold tracking-wider text-primary-900 group-hover:text-primary transition-colors">
                UWAISGEN
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-muted-foreground -mt-1">
                Bali · Heritage
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {siteConfig.navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full animate-in fade-in" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons (Search, Wishlist, Bag) */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Search Link */}
            <Link
              to="/products"
              className="inline-flex size-11 items-center justify-center rounded-md text-foreground hover:bg-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Search collection"
            >
              <RiSearchLine className="size-5" />
            </Link>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="relative inline-flex size-11 items-center justify-center rounded-md text-foreground hover:bg-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Wishlist (${wishlistCount} items)`}
            >
              {wishlistCount > 0 ? (
                <RiHeartFill className="size-5 text-primary" />
              ) : (
                <RiHeartLine className="size-5" />
              )}
              {wishlistCount > 0 && (
                <span className="absolute top-2 right-2 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {wishlistCount > 9 ? "9+" : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart / Shopping Bag Link */}
            <Link
              to="/cart"
              className="relative inline-flex size-11 items-center justify-center rounded-md text-foreground hover:bg-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <RiShoppingBag3Line className="size-5" />
              {cartCount > 0 && (
                <span className="absolute top-2 right-2 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <MobileMenuDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}

