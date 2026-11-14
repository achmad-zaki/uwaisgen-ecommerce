import { Link } from "react-router";
import { RiArrowRightLine, RiWhatsappLine } from "@remixicon/react";
import { PageContainer } from "~/components/layout/page-container";
import { Button } from "~/components/ui/button";
import { galleryItems } from "~/data/galleries";
import { getGeneralInquiryWhatsAppUrl } from "~/lib/whatsapp";

export function GalleryPreviewSection() {
  const previewItems = galleryItems.slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-background overflow-hidden" id="galeri-preview">
      <PageContainer>
        <div className="flex items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
              Galeri
            </h2>
          </div>

          <Button asChild variant="outline" size="sm" className="gap-1.5">
            <Link to="/testimony">
              <span>Lihat Semua</span>
              <RiArrowRightLine className="size-4" />
            </Link>
          </Button>
        </div>

        {/* Photo Cards Grid (Images Only, No Hover Scale) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {previewItems.map((item) => (
            <Link
              key={item.id}
              to="/testimony"
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={item.alt}
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-secondary/30">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="gap-2">
            <Link to="/testimony">
              <span>Lihat Dokumentasi & Testimoni</span>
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
      </PageContainer>
    </section>
  );
}
