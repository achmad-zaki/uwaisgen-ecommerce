import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiArrowRightSLine,
  RiSparklingLine,
  RiWhatsappLine,
} from "@remixicon/react";
import * as React from "react";
import { Link } from "react-router";
import { PageContainer } from "~/components/layout/page-container";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "~/components/ui/dialog";
import { siteConfig } from "~/config/site";
import { galleryItems } from "~/data/galleries";
import {
  getGalleryInquiryWhatsAppUrl,
  getGeneralInquiryWhatsAppUrl,
} from "~/lib/whatsapp";
import type { GalleryItem } from "~/types/gallery";

export function meta() {
  return [
    { title: `Testimoni — ${siteConfig.name}` },
    {
      name: "description",
      content:
        "Kisah nyata, ulasan kepuasan pelanggan setia, dan dokumentasi momen istimewa bersama produk tas dan dompet etnik khas Bali buatan UwaisGen.",
    },
  ];
}

export default function TestimonyPage() {
  const [activeItem, setActiveItem] = React.useState<GalleryItem | null>(null);

  // Current active index inside gallery list for Prev/Next navigation in modal
  const activeIndex = React.useMemo(() => {
    if (!activeItem) return -1;
    return galleryItems.findIndex((item) => item.id === activeItem.id);
  }, [activeItem]);

  const handlePrev = React.useCallback(() => {
    if (activeIndex > 0) {
      setActiveItem(galleryItems[activeIndex - 1]);
    } else {
      setActiveItem(galleryItems[galleryItems.length - 1]);
    }
  }, [activeIndex]);

  const handleNext = React.useCallback(() => {
    if (activeIndex < galleryItems.length - 1) {
      setActiveItem(galleryItems[activeIndex + 1]);
    } else {
      setActiveItem(galleryItems[0]);
    }
  }, [activeIndex]);

  // Keyboard navigation for lightbox
  React.useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!activeItem) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem, handlePrev, handleNext]);

  return (
    <div className="py-8 sm:py-12 bg-background min-h-screen">
      <PageContainer>
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground font-sans"
        >
          <Link to="/" className="hover:text-foreground transition-colors">
            Beranda
          </Link>
          <RiArrowRightSLine className="size-3.5 text-muted-foreground/60" />
          <span className="text-foreground font-medium">Testimoni</span>
        </nav>

        {/* Header */}
        <header className="py-6 md:py-10 text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary block font-sans">
            KEPUASAN & DOKUMENTASI PELANGGAN
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-foreground">
            Testimoni
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            Potret kebersamaan pelanggan setia, dokumentasi pameran kriya, dan momen istimewa bersama karya autentik UwaisGen Bali.
          </p>
        </header>

        {/* Gallery Grid (Images Only, No Hover Scale) */}
        <section aria-label="Daftar Foto Dokumentasi" className="my-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveItem(item);
                  }
                }}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="my-16 text-center max-w-3xl mx-auto py-12 px-6 sm:px-10 rounded-2xl bg-primary-900 text-primary-50 space-y-5 shadow-lg">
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
        </section>

        {/* Lightbox Dialog Modal */}
        <Dialog open={!!activeItem} onOpenChange={(open) => !open && setActiveItem(null)}>
          <DialogContent className="max-w-3xl p-3 sm:p-5 bg-card border-border shadow-2xl">
            <DialogTitle className="sr-only">Pratinjau Foto Testimoni & Dokumentasi</DialogTitle>
            {activeItem && (
              <div className="relative flex flex-col items-center justify-center">
                <div className="relative max-h-[80vh] w-full flex items-center justify-center overflow-hidden rounded-xl bg-black/90">
                  <img
                    src={activeItem.image}
                    alt={activeItem.alt}
                    className="max-h-[75vh] w-auto max-w-full object-contain mx-auto"
                  />

                  {/* Prev Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label="Foto sebelumnya"
                  >
                    <RiArrowLeftLine className="size-5" />
                  </button>

                  {/* Next Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label="Foto berikutnya"
                  >
                    <RiArrowRightLine className="size-5" />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between w-full px-2 text-xs text-muted-foreground font-mono">
                  <span>{activeIndex + 1} / {galleryItems.length}</span>
                  <Button asChild variant="ghost" size="sm" className="h-8 gap-1.5 text-xs text-foreground hover:text-primary">
                    <a
                      href={getGalleryInquiryWhatsAppUrl(activeItem.alt)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <RiWhatsappLine className="size-3.5 text-primary" />
                      <span>Chat via WhatsApp</span>
                    </a>
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </PageContainer>
    </div>
  );
}
