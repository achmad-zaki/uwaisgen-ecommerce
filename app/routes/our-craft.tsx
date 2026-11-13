import { Link } from "react-router";
import type { Route } from "./+types/our-craft";
import {
  RiArrowRightLine,
  RiCheckLine,
  RiHammerLine,
  RiSparklingLine,
  RiArrowRightSLine,
} from "@remixicon/react";
import { PageContainer } from "~/components/layout/page-container";
import { SectionHeading } from "~/components/common/section-heading";
import { Button } from "~/components/ui/button";
import { materialsData } from "~/data/materials";
import { brandStoryData } from "~/data/stories";
import { siteConfig } from "~/config/site";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Keahlian & Material Kami — ${siteConfig.name}` },
    {
      name: "description",
      content:
        "Pelajari keahlian tradisional di balik UwaisGen: tenun ikat Endek Bali yang sakral, serat goni alami, dan kulit sapi asli yang dipoles manual.",
    },
  ];
}

export default function OurCraftPage() {
  const materialsList = Object.values(materialsData);

  return (
    <div className="py-8 sm:py-12 bg-background">
      <PageContainer>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground font-sans">
          <Link to="/" className="hover:text-foreground transition-colors">
            Beranda
          </Link>
          <RiArrowRightSLine className="size-3.5 text-muted-foreground/60" />
          <span className="text-foreground font-medium">Keahlian Kami</span>
        </nav>

        {/* Hero Section */}
        <div className="py-10 md:py-16 text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-primary font-sans bg-primary-50 px-3.5 py-1 rounded-full border border-primary-200/60 shadow-2xs">
            <RiHammerLine className="size-3.5" />
            <span>SENI KERAJINAN TANGAN BALI</span>
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-foreground leading-[1.12]">
            Seni Kerajinan Tangan Bali
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed pt-2">
            Setiap karya UwaisGen terlahir dari perpaduan harmonis tiga material utama: tenun ikat Endek sakral, serat goni alami, dan kulit sapi asli yang dirakit perlahan dengan tangan.
          </p>
        </div>

        {/* Detailed Materials Breakdown */}
        <section className="my-12 md:my-20 space-y-16">
          {materialsList.map((mat, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div
                key={mat.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Material Image with 4:3 / 4:5 ratio */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border shadow-md bg-secondary/60">
                    <img
                      src={mat.image}
                      alt={mat.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>

                {/* Material Narrative */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary font-sans block">
                    {mat.tagline}
                  </span>

                  <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                    {mat.name}
                  </h2>

                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {mat.description}
                  </p>

                  <ul className="space-y-2.5 pt-2 border-t border-border/70 text-xs sm:text-sm text-foreground/90">
                    {mat.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <RiCheckLine className="size-4 text-primary shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Button asChild variant="outline" size="default" className="gap-2">
                      <Link to={`/products?material=${mat.id}`}>
                        <span>Lihat Koleksi {mat.name}</span>
                        <RiArrowRightLine className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* 5-Step Production Journey */}
        <section className="my-16 md:my-24 py-16 px-6 sm:px-10 rounded-2xl bg-secondary/40 border border-border">
          <SectionHeading
            eyebrow="Karya Penuh Kesabaran"
            title="Proses Pembuatan"
            subtitle="Mulai dari penataan untaian benang pada alat tenun kayu hingga tahap pemolesan tepi kulit, telusuri 5 langkah cermat proses kami."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mt-10">
            {brandStoryData.processSteps.map((step) => (
              <div
                key={step.step}
                className="flex flex-col bg-card rounded-xl p-5 border border-border shadow-2xs relative"
              >
                <span className="font-serif text-3xl font-bold text-primary/40 block mb-2">
                  {step.step}
                </span>
                <h3 className="font-serif text-lg font-medium text-foreground mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mt-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sustainability & Community Highlight */}
        <section className="my-16 text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold block font-sans">
            WARISAN BERKELANJUTAN
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
            Menghormati Tradisi, Memuliakan Pengrajin
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Dengan memiliki karya UwaisGen, Anda turut menjadi penjaga kelestarian budaya hidup Bali. Dukungan Anda langsung membantu keberlangsungan kelompok tenun tradisional dan memberdayakan keluarga pengrajin lokal di Klungkung dan Sukawati.
          </p>
          <div className="pt-4 flex justify-center">
            <Button asChild size="lg" className="gap-2">
              <Link to="/products">
                <span>Jelajahi Koleksi</span>
                <RiArrowRightLine className="size-4" />
              </Link>
            </Button>
          </div>
        </section>
      </PageContainer>
    </div>
  );
}

