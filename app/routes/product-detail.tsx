import * as React from "react";
import { useParams, Link } from "react-router";
import type { Route } from "./+types/product-detail";
import {
  RiArrowRightSLine,
  RiShoppingBag3Line,
  RiWhatsappLine,
  RiShieldCheckLine,
  RiTruckLine,
  RiCheckLine,
  RiSparklingLine,
} from "@remixicon/react";
import { getProductBySlug, getRelatedProducts, productsData } from "~/data/products";
import { PageContainer } from "~/components/layout/page-container";
import { ProductGallery } from "~/components/product/product-gallery";
import { ProductPrice } from "~/components/product/product-price";
import { ProductBadge } from "~/components/product/product-badge";
import { ProductGrid } from "~/components/product/product-grid";
import { QuantitySelector } from "~/components/common/quantity-selector";
import { WishlistButton } from "~/components/common/wishlist-button";
import { StickyMobileCTA } from "~/components/product/sticky-mobile-cta";
import { Button } from "~/components/ui/button";
import { useCartStore } from "~/stores/cart-store";
import { getProductOrderWhatsAppUrl } from "~/lib/whatsapp";
import { siteConfig } from "~/config/site";

export function meta({ params }: Route.MetaArgs) {
  const product = productsData.find((p) => p.slug === params.slug);

  if (!product) {
    return [
      { title: `Produk Tidak Ditemukan — ${siteConfig.name}` },
      { name: "description", content: "Produk yang Anda cari tidak dapat ditemukan." },
    ];
  }

  return [
    { title: `${product.name} — ${siteConfig.name}` },
    { name: "description", content: product.shortDescription },
    { property: "og:title", content: `${product.name} | ${siteConfig.name}` },
    { property: "og:description", content: product.shortDescription },
    { property: "og:image", content: product.images[0] },
  ];
}

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  const [quantity, setQuantity] = React.useState(1);
  const [addedToast, setAddedToast] = React.useState(false);

  const addItemToCart = useCartStore((s) => s.addItem);

  // Reset quantity when navigating between products
  React.useEffect(() => {
    if (product) {
      setQuantity(1);
      setAddedToast(false);
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="py-20 bg-background text-center">
        <PageContainer className="max-w-md">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold block mb-2 font-sans">
            PEMBERITAHUAN KATALOG
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight mb-4">
            Produk Tidak Ditemukan
          </h1>
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
            Karya pengrajin yang Anda cari tidak lagi tersedia atau tautan produk telah berpindah.
          </p>
          <Button asChild size="lg">
            <Link to="/products">Lihat Semua Koleksi</Link>
          </Button>
        </PageContainer>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItemToCart(product, quantity);
    setAddedToast(true);
    setTimeout(() => {
      setAddedToast(false);
    }, 3000);
  };

  const productPageUrl = typeof window !== "undefined" ? window.location.href : `${siteConfig.url}/products/${product.slug}`;

  const whatsAppUrl = getProductOrderWhatsAppUrl({
    product,
    quantity,
    productUrl: productPageUrl,
  });

  const relatedProducts = getRelatedProducts(product.slug, 4);

  return (
    <div className="py-8 sm:py-12 bg-background">
      <PageContainer>
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground font-sans">
          <Link to="/" className="hover:text-foreground transition-colors">
            Beranda
          </Link>
          <RiArrowRightSLine className="size-3.5 text-muted-foreground/60" />
          <Link to="/products" className="hover:text-foreground transition-colors">
            Koleksi
          </Link>
          <RiArrowRightSLine className="size-3.5 text-muted-foreground/60" />
          <Link
            to={`/products?category=${product.category}`}
            className="hover:text-foreground transition-colors capitalize"
          >
            {product.categoryName}
          </Link>
          <RiArrowRightSLine className="size-3.5 text-muted-foreground/60" />
          <span className="text-foreground font-medium truncate max-w-[180px] sm:max-w-none">
            {product.name}
          </span>
        </nav>

        {/* 2-Column Product Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left: Product Image Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Right: Product Info & Purchase Actions */}
          <div className="lg:col-span-6 space-y-6">
            {/* Header info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary font-sans">
                  {product.categoryName}
                </span>
                {product.badge && <ProductBadge badge={product.badge} />}
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground leading-tight">
                {product.name}
              </h1>

              <div className="mt-3">
                <ProductPrice
                  price={product.price}
                  compareAtPrice={product.compareAtPrice}
                  size="lg"
                />
              </div>

              {/* Product Description */}
              <div className="mt-5 pt-5 border-t border-border/70 whitespace-pre-line text-sm sm:text-base text-foreground/90 leading-relaxed font-sans">
                {product.description}
              </div>
            </div>

            {/* Quantity Selector & Main Actions */}
            <div className="space-y-3 pt-4 border-t border-border/70">
              <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                {/* Section Jumlah */}
                <div className="flex items-center justify-between sm:flex-col sm:items-start gap-1.5 shrink-0">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans">
                    Jumlah
                  </label>
                  <QuantitySelector
                    quantity={quantity}
                    onQuantityChange={setQuantity}
                    min={1}
                    max={10}
                    size="lg"
                  />
                </div>

                {/* Buttons: Tambah ke Keranjang & Like */}
                <div className="flex items-center gap-2.5 flex-1 w-full">
                  <Button
                    onClick={handleAddToCart}
                    size="lg"
                    disabled={!product.isAvailable}
                    className="flex-1 h-12 gap-2 shadow-xs font-medium text-sm sm:text-base rounded-lg"
                  >
                    <RiShoppingBag3Line className="size-5 shrink-0" />
                    <span>{product.isAvailable ? "Tambah ke Keranjang" : "Stok Habis"}</span>
                  </Button>

                  <WishlistButton
                    product={product}
                    size="lg"
                    variant="button"
                    className="size-12 shrink-0 rounded-lg shadow-xs"
                  />
                </div>
              </div>

              {/* Direct WhatsApp Order CTA Button */}
              {product.isAvailable && (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full h-12 gap-2 border-primary/40 text-primary hover:bg-primary-50 hover:text-primary-700 shadow-xs font-medium rounded-lg"
                >
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
                    <RiWhatsappLine className="size-5 shrink-0" />
                    <span>Pesan Langsung via WhatsApp</span>
                  </a>
                </Button>
              )}

              {/* Added to Bag Toast Notification */}
              {addedToast && (
                <div className="flex items-center justify-between rounded-lg bg-primary-50 border border-primary-200 p-3.5 text-xs text-primary-900 animate-in fade-in slide-in-from-top-1 duration-200 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <RiCheckLine className="size-4 text-primary shrink-0" />
                    <span>
                      <strong>{product.name}</strong> ({quantity} pcs) berhasil ditambahkan ke keranjang belanja!
                    </span>
                  </div>
                  <Link to="/cart" className="font-semibold text-primary underline ml-2 shrink-0 hover:text-primary-800">
                    Lihat Keranjang &rarr;
                  </Link>
                </div>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border/60 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <RiShieldCheckLine className="size-4 text-primary shrink-0" />
                <span>100% Kerajinan Asli Bali</span>
              </div>
              <div className="flex items-center gap-2">
                <RiTruckLine className="size-4 text-primary shrink-0" />
                <span>Pengiriman Aman Langsung dari Bali</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 pt-16 border-t border-border/80">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-primary block mb-1 font-sans">
                  REKOMENDASI LAINNYA
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
                  Anda Mungkin Juga Menyukai
                </h2>
              </div>
              <Link
                to="/products"
                className="text-xs font-medium text-primary hover:underline hidden sm:inline-block"
              >
                Lihat Semua Koleksi &rarr;
              </Link>
            </div>

            <ProductGrid products={relatedProducts} columns={4} />
          </section>
        )}
      </PageContainer>

      {/* Sticky Mobile Purchase CTA Bar */}
      <StickyMobileCTA
        price={product.price}
        onAddToCart={handleAddToCart}
        whatsAppOrderUrl={whatsAppUrl}
        isAvailable={product.isAvailable}
      />
    </div>
  );
}

