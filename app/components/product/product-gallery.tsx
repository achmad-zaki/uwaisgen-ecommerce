import * as React from "react";
import { cn } from "~/lib/utils";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  className?: string;
}

export function ProductGallery({
  images,
  productName,
  className,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  const activeImage = images[selectedIndex] ?? images[0] ?? "";

  return (
    <div className={cn("flex flex-col space-y-3 sm:space-y-4", className)}>
      {/* Main 4:5 Image Display */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border bg-secondary/40 shadow-xs">
        <img
          src={activeImage}
          alt={`${productName} view ${selectedIndex + 1}`}
          className="h-full w-full object-cover object-center transition-all duration-300"
        />
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-1 scrollbar-none">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View image ${idx + 1}`}
              className={cn(
                "relative aspect-[4/5] w-16 sm:w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selectedIndex === idx
                  ? "border-primary ring-1 ring-primary/40 shadow-xs scale-102"
                  : "border-border/80 opacity-70 hover:opacity-100"
              )}
            >
              <img
                src={img}
                alt=""
                className="h-full w-full object-cover object-center"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

