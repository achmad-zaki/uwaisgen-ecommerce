import { Link } from "react-router";
import type { Route } from "./+types/wishlist";
import { RiHeartLine, RiArrowRightSLine, RiDeleteBinLine } from "@remixicon/react";
import { PageContainer } from "~/components/layout/page-container";
import { ProductGrid } from "~/components/product/product-grid";
import { EmptyState } from "~/components/common/empty-state";
import { useWishlistStore } from "~/stores/wishlist-store";
import { useHydratedStore } from "~/stores/use-hydrated-store";
import { siteConfig } from "~/config/site";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Wishlist Tersimpan — ${siteConfig.name}` },
    {
      name: "description",
      content: "Lihat koleksi tas dan dompet buatan tangan Bali yang Anda simpan.",
    },
  ];
}

export default function WishlistPage() {
  const items = useHydratedStore(useWishlistStore, (s) => s.items, []);
  const clearWishlist = useWishlistStore((s) => s.clearWishlist);

  return (
    <div className="py-8 sm:py-12 bg-background min-h-[70vh]">
      <PageContainer>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground font-sans">
          <Link to="/" className="hover:text-foreground transition-colors">
            Beranda
          </Link>
          <RiArrowRightSLine className="size-3.5 text-muted-foreground/60" />
          <span className="text-foreground font-medium">Wishlist</span>
        </nav>

        {/* Page Header */}
        <div className="mb-8 border-b border-border/70 pb-6">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary block mb-2 font-sans">
            FAVORIT TERSIMPAN
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                Wishlist Tersimpan
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Simpan produk pengrajin favorit Anda dan tinjau kembali sebelum melakukan pemesanan.
              </p>
            </div>

            {items.length > 0 && (
              <div className="flex items-center gap-4 self-start sm:self-auto">
                <span className="text-xs text-muted-foreground font-medium">
                  {items.length} produk tersimpan
                </span>
                <button
                  type="button"
                  onClick={clearWishlist}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
                >
                  <RiDeleteBinLine className="size-3.5" />
                  <span>Kosongkan Wishlist</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Wishlist Content */}
        {items.length > 0 ? (
          <div>
            <ProductGrid products={items} />
          </div>
        ) : (
          <EmptyState
            icon={<RiHeartLine className="size-8" />}
            title="Wishlist Anda masih kosong."
            description="Jelajahi koleksi kerajinan kami dan tekan ikon hati pada produk yang Anda sukai untuk menyimpannya di sini."
            actionText="Jelajahi Koleksi"
            actionHref="/products"
          />
        )}
      </PageContainer>
    </div>
  );
}

