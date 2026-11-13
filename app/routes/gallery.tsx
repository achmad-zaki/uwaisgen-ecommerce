import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiArrowRightSLine,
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
import { galleryCategories, galleryItems } from "~/data/galleries";
import { getGeneralInquiryWhatsAppUrl } from "~/lib/whatsapp";
import type { GalleryCategory, GalleryItem } from "~/types/gallery";

export function meta() {
  return [
    { title: `Galeri — ${siteConfig.name}` },
    {
      name: "description",
      content: "Galeri foto dan dokumentasi produk serta kegiatan UwaisGen Bali.",
    },
  ];
}

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = React.useState<GalleryCategory>("all");
  const [activeItem, setActiveItem] = React.useState<GalleryItem | null>(null);

  // Filter items
  const filteredItems = React.useMemo(() => {
    if (selectedCategory === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Current active index inside filtered list for Prev/Next navigation in modal
  const activeIndex = React.useMemo(() => {
    if (!activeItem) return -1;
    return filteredItems.findIndex((item) => item.id === activeItem.id);
  }, [activeItem, filteredItems]);

  const handlePrev = React.useCallback(() => {
    if (activeIndex > 0) {
      setActiveItem(filteredItems[activeIndex - 1]);
    } else {
      setActiveItem(filteredItems[filteredItems.length - 1]);
    }
  }, [activeIndex, filteredItems]);

  const handleNext = React.useCallback(() => {
    if (activeIndex < filteredItems.length - 1) {
      setActiveItem(filteredItems[activeIndex + 1]);
    } else {
      setActiveItem(filteredItems[0]);
    }
  }, [activeIndex, filteredItems]);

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
          <span className="text-foreground font-medium">Galeri</span>
        </nav>

        {/* Header */}
        <header className="py-6 md:py-10 text-center max-w-2xl mx-auto space-y-2">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-foreground">
            Galeri
          </h1>
        </header>

        {/* Category Filter Tabs */}
        <section aria-label="Filter Galeri" className="mb-8">
          <div className="flex flex-wrap items-center justify-center gap-2 border-b border-border pb-5">
            {galleryCategories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const count =
                cat.id === "all"
                  ? galleryItems.length
                  : galleryItems.filter((i) => i.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "bg-secondary/70 text-foreground/80 hover:bg-secondary hover:text-foreground border border-border/60"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`inline-flex items-center justify-center size-5 rounded-full text-[10px] font-semibold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-background text-muted-foreground border border-border"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Gallery Grid (Images Only, No Hover Scale) */}
        <section aria-label="Daftar Foto Galeri" className="my-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => (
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

        {/* CTA Section */}
        <section aria-label="Aksi Galeri" className="my-14 md:my-20 text-center max-w-xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="gap-2">
              <Link to="/products">
                <span>Jelajahi Koleksi Produk</span>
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
                <span>Konsultasi via WhatsApp</span>
              </a>
            </Button>
          </div>
        </section>

        {/* Lightbox Dialog Modal */}
        <Dialog open={!!activeItem} onOpenChange={(open) => !open && setActiveItem(null)}>
          <DialogContent className="max-w-3xl p-3 sm:p-5 bg-card border-border shadow-2xl">
            <DialogTitle className="sr-only">Pratinjau Foto Galeri</DialogTitle>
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
                  <span>{activeIndex + 1} / {filteredItems.length}</span>
                  <Button asChild variant="ghost" size="sm" className="h-8 gap-1.5 text-xs text-foreground hover:text-primary">
                    <a
                      href={getGeneralInquiryWhatsAppUrl()}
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
