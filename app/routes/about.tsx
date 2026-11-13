import { Link } from "react-router";
import type { Route } from "./+types/about";
import {
  RiArrowRightLine,
  RiWhatsappLine,
  RiSparklingLine,
  RiFlowerLine,
  RiHandHeartLine,
  RiPlantLine,
  RiCommunityLine,
  RiArrowRightSLine,
} from "@remixicon/react";
import { PageContainer } from "~/components/layout/page-container";
import { SectionHeading } from "~/components/common/section-heading";
import { Button } from "~/components/ui/button";
import { brandStoryData } from "~/data/stories";
import { getGeneralInquiryWhatsAppUrl } from "~/lib/whatsapp";
import { siteConfig } from "~/config/site";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Kisah Kami — ${siteConfig.name}` },
    {
      name: "description",
      content:
        "Pelajari kisah UwaisGen, dedikasi kami pada seni tenun Endek Bali, pemberdayaan pengrajin lokal, dan kerajinan buatan tangan yang abadi.",
    },
  ];
}

export default function AboutPage() {
  const valueIcons = [
    <RiHandHeartLine className="size-6 text-primary" />,
    <RiFlowerLine className="size-6 text-primary" />,
    <RiPlantLine className="size-6 text-primary" />,
    <RiCommunityLine className="size-6 text-primary" />,
  ];

  return (
    <div className="py-8 sm:py-12 bg-background">
      <PageContainer>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground font-sans">
          <Link to="/" className="hover:text-foreground transition-colors">
            Beranda
          </Link>
          <RiArrowRightSLine className="size-3.5 text-muted-foreground/60" />
          <span className="text-foreground font-medium">Tentang UwaisGen</span>
        </nav>

        {/* Hero Section */}
        <div className="py-10 md:py-16 text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-primary font-sans bg-primary-50 px-3.5 py-1 rounded-full border border-primary-200/60 shadow-2xs">
            <RiSparklingLine className="size-3.5" />
            <span>{brandStoryData.hero.eyebrow}</span>
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-foreground leading-[1.12]">
            {brandStoryData.hero.title}
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed pt-2">
            {brandStoryData.hero.subtitle}
          </p>
        </div>

        {/* Editorial Story Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center my-12 md:my-16">
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border shadow-md bg-secondary/60">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=80"
                alt="Pengrajin Bali menenun kain tenun Endek tradisional"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-6 max-w-[280px] rounded-xl border border-border bg-card p-4 sm:p-5 shadow-lg">
              <span className="text-[10px] uppercase tracking-wider text-primary font-semibold font-sans block mb-1">
                WARISAN BUDAYA HIDUP
              </span>
              <p className="font-serif text-sm sm:text-base italic text-foreground leading-snug">
                &ldquo;{brandStoryData.ourStory.quote}&rdquo;
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary font-sans block">
              MISI KAMI
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground leading-snug">
              {brandStoryData.ourStory.heading}
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {brandStoryData.ourStory.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Button asChild size="lg" className="gap-2">
                <Link to="/products">
                  <span>Jelajahi Koleksi</span>
                  <RiArrowRightLine className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <a
                  href={getGeneralInquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <RiWhatsappLine className="size-4 text-primary" />
                  <span>Chat via WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Core Values Grid */}
        <section className="my-16 md:my-24 pt-12 border-t border-border">
          <SectionHeading
            eyebrow="Prinsip Kami"
            title="Nilai-Nilai Utama Kami"
            subtitle="Setiap karya UwaisGen dibentuk oleh prinsip autentisitas, keluhuran budaya, dan tanggung jawab terhadap alam."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {brandStoryData.values.map((val, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border bg-card p-6 text-center space-y-3 shadow-xs hover:border-primary/50 transition-colors"
              >
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary-50">
                  {valueIcons[idx] ?? <RiSparklingLine className="size-6 text-primary" />}
                </div>
                <h3 className="font-serif text-xl font-medium text-foreground">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Artisan Spotlights */}
        <section className="my-16 md:my-24 py-12 px-6 sm:px-10 rounded-2xl bg-secondary/50 border border-border">
          <SectionHeading
            eyebrow="Tangan-Tangan Terampil"
            title="Mengenal Pengrajin Bali Kami"
            subtitle="Kami menghormati para ahli pembuat kulit dan penenun wanita yang dedikasinya selama puluhan tahun menghidupkan setiap karya."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-8">
            {brandStoryData.artisanSpotlight.map((artisan, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-card rounded-xl p-6 border border-border shadow-xs"
              >
                <div className="relative aspect-square w-28 sm:w-32 shrink-0 overflow-hidden rounded-full sm:rounded-xl border border-border">
                  <img
                    src={artisan.image}
                    alt={artisan.name}
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                </div>

                <div className="space-y-2 text-center sm:text-left">
                  <h3 className="font-serif text-xl font-medium text-foreground">
                    {artisan.name}
                  </h3>
                  <span className="block text-xs uppercase tracking-wider text-primary font-semibold font-sans">
                    {artisan.role}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {artisan.experience}
                  </span>
                  <p className="font-serif italic text-xs sm:text-sm text-foreground/90 pt-2 border-t border-border/60">
                    &ldquo;{artisan.quote}&rdquo;
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="my-16 text-center max-w-2xl mx-auto py-12 px-6 rounded-2xl bg-primary-900 text-primary-50 space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-white">
            Bawa Sentuhan Jiwa Bali Kemanapun Anda Melangkah
          </h2>
          <p className="text-sm text-primary-100 max-w-lg mx-auto">
            Jelajahi koleksi tote bag tenun Endek buatan tangan, clutch pesta, dompet kulit sapi asli, dan pouch goni alami kami.
          </p>
          <div className="pt-2 flex justify-center">
            <Button asChild size="lg" className="bg-white text-primary-900 hover:bg-primary-50">
              <Link to="/products">Jelajahi Katalog Kami &rarr;</Link>
            </Button>
          </div>
        </section>
      </PageContainer>
    </div>
  );
}

