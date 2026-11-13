import { Link } from "react-router";
import { PageContainer } from "~/components/layout/page-container";
import { SectionHeading } from "~/components/common/section-heading";
import { categoriesData } from "~/data/categories";

export function CategoryGrid() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <PageContainer>
        <SectionHeading
          eyebrow="Collections"
          title="Shop by Category"
          subtitle="Discover handcrafted accessories designed for versatility, cultural elegance, and everyday longevity."
          align="center"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {categoriesData.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-md"
            >
              {/* Category Image with 4:5 ratio */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-secondary/60">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Overlaid Title & Item Count */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 text-white">
                  <span className="text-[10px] uppercase tracking-widest text-primary-100 font-medium">
                    {category.itemCount} Designs
                  </span>
                  <h3 className="font-serif text-lg sm:text-2xl font-medium tracking-tight leading-snug">
                    {category.name}
                  </h3>
                </div>
              </div>

              {/* Subtitle / Description */}
              <div className="p-3 sm:p-4 text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed bg-card">
                {category.tagline}
              </div>
            </Link>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

