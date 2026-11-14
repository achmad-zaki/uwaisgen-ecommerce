import {
  RiArrowRightLine,
  RiDoubleQuotesL,
  RiSparklingLine,
  RiStarFill,
  RiVerifiedBadgeFill,
  RiWhatsappLine,
} from "@remixicon/react";
import { Link } from "react-router";
import { SectionHeading } from "~/components/common/section-heading";
import { PageContainer } from "~/components/layout/page-container";
import { Button } from "~/components/ui/button";
import { testimonialsData } from "~/data/testimonials";
import { getGeneralInquiryWhatsAppUrl } from "~/lib/whatsapp";

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30 relative overflow-hidden" id="testimoni">
      {/* Decorative ambient background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary-100/30 blur-3xl rounded-full pointer-events-none -z-10" />

      <PageContainer>
        <SectionHeading
          eyebrow="Testimoni Pelanggan"
          title="Dipercaya Pecinta Karya Autentik"
          subtitle="Kisah nyata dari mereka yang telah merasakan keindahan, kualitas, dan ketahanan tas etnik khas Bali buatan kami."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-300"
            >
              {/* Top Row: Quote Icon & Star Rating */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-primary-50 text-primary border border-primary/10">
                    <RiDoubleQuotesL className="size-5" />
                  </div>
                  <div className="flex items-center gap-1" aria-label={`Rating ${item.rating} dari 5 bintang`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <RiStarFill
                        key={i}
                        className="size-4 text-amber-500 fill-amber-500"
                      />
                    ))}
                  </div>
                </div>

                {/* Quote Content */}
                <blockquote className="font-serif italic text-base sm:text-lg text-foreground/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="mt-6 pt-5 border-t border-border/70 flex items-center gap-3.5">
                <div className="relative size-12 sm:size-13 rounded-full overflow-hidden border-2 border-primary/20 shrink-0 ring-2 ring-background shadow-xs">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-medium text-foreground text-sm sm:text-base font-sans truncate">
                      {item.name}
                    </h4>
                    <span title="Pelanggan Terverifikasi" className="inline-flex">
                      <RiVerifiedBadgeFill
                        className="size-4 text-primary shrink-0"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground font-sans truncate">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 text-center max-w-3xl mx-auto py-12 px-6 sm:px-10 rounded-2xl bg-primary-900 text-primary-50 space-y-5 shadow-lg">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-primary-200 font-sans">
            <RiSparklingLine className="size-3.5" />
            KARYA DARI BALI UNTUK ANDA
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-white leading-tight">
            Bawa Sentuhan Jiwa Budaya Bali Kemanapun Anda Melangkah
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-primary-100 max-w-xl mx-auto leading-relaxed">
            Dukung pengrajin lokal dan miliki koleksi tas tenun Endek, clutch,
            serta dompet kulit asli berkualitas tinggi buatan tangan hari ini.
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary-900 hover:bg-primary-50 font-medium"
            >
              <Link to="/products">
                <span>Jelajahi Katalog Produk</span>
                <RiArrowRightLine className="size-4 ml-1.5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-transparent border-primary-300 text-white hover:bg-white/10"
            >
              <a
                href={getGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <RiWhatsappLine className="size-4 mr-1.5 text-primary-200" />
                <span>Konsultasi WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
