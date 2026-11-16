import { RiArrowRightLine } from "@remixicon/react";
import { Link } from "react-router";
import { SectionHeading } from "~/components/common/section-heading";
import { PageContainer } from "~/components/layout/page-container";
import { ProductCard } from "~/components/product/product-card";
import { Button } from "~/components/ui/button";
import { getFeaturedProducts } from "~/data/products";

export function CollectionSection() {
  const featuredProducts = getFeaturedProducts(4);

  return (
    <section className="py-16 md:py-24 bg-secondary/30 relative">
      <PageContainer>
        <SectionHeading
          eyebrow="Koleksi Pilihan"
          title="Koleksi Kerajinan Tangan"
          subtitle="Pilihan tas wanita, aksesoris lanyard, dan dompet buatan tangan yang memadukan keindahan tenun ikat Endek Bali, serat goni alami, dan sentuhan kulit asli."
          align="center"
        />

        {/* 4-Item Responsive Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Button to Collection Page */}
        <div className="mt-10 md:mt-12 text-center">
          <Button asChild size="lg" className="rounded-full px-8 py-6 font-medium shadow-sm hover:shadow-md transition-all gap-2">
            <Link to="/products">
              <span>Lihat Semua Koleksi</span>
              <RiArrowRightLine className="size-4" />
            </Link>
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}
