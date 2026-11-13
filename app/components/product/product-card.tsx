import { Link } from "react-router";
import type { Product } from "~/types/product";
import { ProductPrice } from "./product-price";
import { ProductBadge } from "./product-badge";
import { WishlistButton } from "~/components/common/wishlist-button";
import { cn } from "~/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const primaryImage = product.images[0] ?? "";
  const secondaryImage = product.images[1] ?? primaryImage;

  return (
    <div
      className={cn(
        "group flex flex-col justify-between rounded-lg border border-border/80 bg-card p-3 sm:p-3.5 transition-all duration-300 hover:border-border hover:shadow-md",
        className
      )}
    >
      <div>
        {/* Image Container with 4:5 Aspect Ratio */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-secondary/60">
          <Link
            to={`/products/${product.slug}`}
            className="block h-full w-full"
            tabIndex={-1}
            aria-hidden="true"
          >
            <img
              src={primaryImage}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </Link>

          {/* Top-Left Status Badge */}
          {product.badge && (
            <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
              <ProductBadge badge={product.badge} isAvailable={product.isAvailable} />
            </div>
          )}

          {/* Top-Right Wishlist Action */}
          <div className="absolute top-2.5 right-2.5 z-10">
            <WishlistButton product={product} size="sm" />
          </div>

          {/* Availability Overlay if Sold Out */}
          {!product.isAvailable && (
            <div className="absolute inset-0 bg-background/60 backdrop-blur-xs flex items-center justify-center p-2 text-center pointer-events-none">
              <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground bg-card/90 px-3 py-1 rounded-full shadow-xs">
                Sold Out
              </span>
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="pt-3 pb-1 space-y-1">
          {/* Material / Category Label */}
          <div className="flex items-center justify-between text-[11px] text-muted-foreground uppercase tracking-wider font-medium">
            <span>{product.categoryName}</span>
            {product.materials.length > 0 && (
              <span className="capitalize text-muted-foreground/80 truncate max-w-[100px] text-right">
                {product.materials[0]}
              </span>
            )}
          </div>

          {/* Product Title */}
          <h3 className="font-sans text-sm sm:text-base font-medium text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            <Link to={`/products/${product.slug}`} className="focus-visible:outline-none focus-visible:underline">
              {product.name}
            </Link>
          </h3>
        </div>
      </div>

      {/* Price & Action */}
      <div className="pt-2 border-t border-border/50 flex items-center justify-between mt-auto">
        <ProductPrice
          price={product.price}
          compareAtPrice={product.compareAtPrice}
          size="default"
        />
        <Link
          to={`/products/${product.slug}`}
          className="text-xs font-medium text-primary hover:underline sm:opacity-0 group-hover:opacity-100 transition-opacity"
        >
          View Details &rarr;
        </Link>
      </div>
    </div>
  );
}

