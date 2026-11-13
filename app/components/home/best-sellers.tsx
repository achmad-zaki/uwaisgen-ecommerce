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
          eyebrow="Popular Creations"
          title="Best Sellers"
          subtitle="Our most beloved pieces, marrying traditional Balinese Endek with genuine leather craftsmanship."
          align="left"
          cta={{ label: "View All Products", href: "/products" }}
        />

        <ProductGrid products={featuredProducts} />

        <div className="mt-10 text-center sm:hidden">
          <Button asChild variant="outline" size="lg" className="w-full">
            <Link to="/products">View All Products &rarr;</Link>
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}

