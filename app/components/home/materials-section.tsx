import { Link } from "react-router";
import { RiArrowRightLine, RiCheckLine } from "@remixicon/react";
import { PageContainer } from "~/components/layout/page-container";
import { SectionHeading } from "~/components/common/section-heading";
import { materialsData } from "~/data/materials";

export function MaterialsSection() {
  const materialsList = Object.values(materialsData);

  return (
    <section className="py-16 md:py-24 bg-secondary/40">
      <PageContainer>
        <SectionHeading
          eyebrow="Material Pilihan"
          title="Material & Keahlian Tangan"
          subtitle="Tiga elemen alami yang menyatu dalam setiap karya: tenun ikat Endek sakral, serat goni alami, dan kulit sapi asli."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {materialsList.map((material) => (
            <div
              key={material.id}
              className="flex flex-col rounded-xl border border-border bg-card overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-300"
            >
              {/* Material Image */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-secondary/60">
                <img
                  src={material.image}
                  alt={material.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Material Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-primary font-sans block mb-1">
                    {material.tagline}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-foreground tracking-tight">
                    {material.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {material.description}
                  </p>
                </div>

                {/* Key Points */}
                <ul className="space-y-2 pt-2 border-t border-border/60 text-xs text-foreground/80">
                  {material.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <RiCheckLine className="size-4 text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/our-craft"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-600 transition-colors"
          >
            <span>Pelajari Lebih Lanjut Tentang Proses & Warisan Kami</span>
            <RiArrowRightLine className="size-4" />
          </Link>
        </div>
      </PageContainer>
    </section>
  );
}

