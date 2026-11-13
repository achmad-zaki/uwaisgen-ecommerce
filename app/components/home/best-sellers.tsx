import { Link } from "react-router";
import { PageContainer } from "~/components/layout/page-container";
import { SectionHeading } from "~/components/common/section-heading";
import { ProductGrid } from "~/components/product/product-grid";
import { Button } from "~/components/ui/button";
import { getFeaturedProducts } from "~/data/products";

export function BestSellers() {
  const featuredProducts = getFeaturedProducts(4);

  return (
    <section className="py-12 md:py-20 bg-secondary/30">
      <PageContainer>
        <SectionHeading
          eyebrow="Karya Terpopuler"
          title="Produk Terlaris"
          subtitle="Koleksi paling dicintai, memadukan tenun ikat Endek Bali autentik dengan kerajinan kulit sapi asli."
          align="left"
          cta={{ label: "Lihat Semua Produk", href: "/products" }}
        />

        <ProductGrid products={featuredProducts} />

        <div className="mt-10 text-center sm:hidden">
          <Button asChild variant="outline" size="lg" className="w-full">
            <Link to="/products">Lihat Semua Produk &rarr;</Link>
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}

