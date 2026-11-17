import { RiArrowRightLine, RiSparklingLine, RiWhatsappLine } from "@remixicon/react";
import { Link } from "react-router";
import heroImg from "~/assets/hero.webp";
import { PageContainer } from "~/components/layout/page-container";
import { Button } from "~/components/ui/button";
import { getGeneralInquiryWhatsAppUrl } from "~/lib/whatsapp";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/50 via-background to-background pt-8 pb-16 md:pt-14 md:pb-24">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary border border-primary-200/60 font-sans shadow-2xs">
              <RiSparklingLine className="size-3.5" />
              <span>KOLEKSI WARISAN BALI</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-foreground leading-[1.12]">
              Dibuat dari Warisan Tradisi, <br className="hidden sm:inline" />
              <span className="italic font-normal text-primary">Didesain untuk Masa Kini.</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
              UwaisGen merayakan keaslian karya pengrajin Bali lewat tas dan dompet handmade yang memadukan tenun ikat Endek tradisional, serat goni alami, dan kulit sapi asli.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <Button asChild size="lg" className="w-full sm:w-auto min-w-[180px] gap-2">
                <Link to="/products">
                  <span>Jelajahi Koleksi</span>
                  <RiArrowRightLine className="size-4" />
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto min-w-[160px] gap-2">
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

            {/* Trust Highlights */}
            <div className="pt-6 border-t border-border/80 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-semibold text-primary">100%</span>
                <span className="text-xs text-muted-foreground">Handmade di Bali</span>
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-semibold text-primary">Endek</span>
                <span className="text-xs text-muted-foreground">Tenun Ikat Tradisional</span>
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-semibold text-primary">Asli</span>
                <span className="text-xs text-muted-foreground">Kulit Sapi Pilihan</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary 4:5 Hero Image */}
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border shadow-lg bg-secondary/80">
                <img
                  src={heroImg}
                  alt="Koleksi Tas dan Kerajinan Tenun Ikat Bali UwaisGen"
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

