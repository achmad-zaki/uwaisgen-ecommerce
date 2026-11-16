import { RiArrowRightLine } from "@remixicon/react";
import { Link } from "react-router";
import { SectionHeading } from "~/components/common/section-heading";
import { PageContainer } from "~/components/layout/page-container";
import { categoriesData } from "~/data/categories";

export function CategoryGrid() {
  return (
    <section className="py-14 md:py-24 bg-background relative">
      <PageContainer>
        <SectionHeading
          eyebrow="Koleksi Pilihan"
          title="Kategori Produk"
          subtitle="Temukan karya buatan tangan yang memadukan keanggunan budaya, fungsionalitas, dan ketahanan harian."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {categoriesData.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-stone-900 aspect-[4/5] sm:aspect-[3/4] transition-colors duration-300 hover:border-primary-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {/* Category Background Image */}
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
              />

              {/* Ambient Top Vignette for Badge Legibility */}
              <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 via-black/25 to-transparent pointer-events-none" />

              {/* Deep Bottom Scrim for High-Contrast Text Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 via-45% to-transparent pointer-events-none transition-opacity duration-300 group-hover:via-black/70" />

              {/* Subtle Brand Accent Tint on Hover */}
              <div className="absolute inset-0 bg-primary-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Subtle Inner Border Ring */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 group-hover:ring-primary-300/40 transition-colors duration-300 pointer-events-none" />

              {/* Top Header: Badge */}
              <div className="relative z-10 flex items-center justify-start p-3 sm:p-4 md:p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 backdrop-blur-md px-2.5 py-1 text-[10px] sm:text-xs font-medium text-white/95 border border-white/20 tracking-wider uppercase font-sans">
                  {category.itemCount} Desain
                </span>
              </div>

              {/* Bottom Content Area */}
              <div className="relative z-10 p-3.5 sm:p-5 md:p-6 flex flex-col justify-end">
                {/* Tagline / Subtitle */}
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-primary-200 line-clamp-1 drop-shadow-xs mb-1 sm:mb-1.5">
                  {category.tagline}
                </p>

                {/* Category Title */}
                <h3 className="font-serif text-lg sm:text-2xl md:text-3xl font-medium tracking-tight text-white leading-tight drop-shadow-md group-hover:text-primary-100 transition-colors duration-300">
                  {category.name}
                </h3>

                {/* Short Description (Clean on mobile, richer on larger screens) */}
                <p className="hidden sm:line-clamp-2 text-xs md:text-sm text-stone-200/90 leading-relaxed mt-2 font-sans drop-shadow-xs">
                  {category.description}
                </p>

                {/* Interactive CTA Link */}
                <div className="mt-2.5 sm:mt-4 pt-2.5 sm:pt-3 border-t border-white/15 group-hover:border-primary-300/30 flex items-center justify-between text-xs sm:text-sm font-medium text-white/90 group-hover:text-white transition-colors duration-300">
                  <span className="tracking-wide">Jelajahi Koleksi</span>
                  <RiArrowRightLine className="size-3.5 sm:size-4 text-primary-300 group-hover:text-white transition-colors duration-300" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Catalog Link */}
        <div className="mt-10 sm:mt-14 text-center">
          <Link
            to="/products"
            className="group/link inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <span>Lihat semua produk dalam katalog lengkap</span>
            <RiArrowRightLine className="size-3.5 sm:size-4 text-primary" />
          </Link>
        </div>
      </PageContainer>
    </section>
  );
}

